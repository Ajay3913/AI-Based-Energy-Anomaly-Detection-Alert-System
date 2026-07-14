import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import EnergyChart from './components/EnergyChart';
import AlertsPanel from './components/AlertsPanel';
import SubscriptionPage from './components/SubscriptionPage';
import SettingsModal from './components/SettingsModal';
import { generateEnergyData, generateAlerts } from './utils/dataGenerator';
import './App.css';

function App() {
  const [data, setData] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [selectedData, setSelectedData] = useState(null);
  const [toast, setToast] = useState(null); // { type: 'success'|'error'|'warning'|'info', title: string, message: string }
  const [showSubscription, setShowSubscription] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('alertSettings');
      let parsed = saved ? JSON.parse(saved) : null;
      if (parsed && (parsed.alertEmail === 'ajaysuresh12062006@gmail.com' || !parsed.alertEmail)) {
        parsed.alertEmail = 'yours@gmail.com';
        localStorage.setItem('alertSettings', JSON.stringify(parsed));
      }
      return parsed ? parsed : {
        alertEmail: 'yours@gmail.com',
        alertsEnabled: true,
        deliveryMode: 'simulated'
      };
    } catch {
      return {
        alertEmail: 'yours@gmail.com',
        alertsEnabled: true,
        deliveryMode: 'simulated'
      };
    }
  });

  const settingsRef = useRef(settings);
  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  const triggerToast = (type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => setToast(null), 5000);
  };

  const saveSettings = (newSettings) => {
    setSettings(newSettings);
    try {
      localStorage.setItem('alertSettings', JSON.stringify(newSettings));
      triggerToast('success', 'Settings Saved', 'Your notification settings have been updated.');
    } catch (e) {
      console.error('Failed to save settings to localStorage', e);
    }
  };

  const sendEmailAlert = async (anomalyType, anomalyDetails, customSettings = null) => {
    const activeSettings = customSettings || settingsRef.current;

    if (!activeSettings.alertsEnabled) {
      console.log("Alert ignored - notifications are disabled");
      return { success: true, message: "Alert ignored - notifications disabled." };
    }

    if (!activeSettings.alertEmail) {
      return { success: false, message: "Email alerts are enabled, but no recipient email is configured." };
    }

    const payload = {
      name: "green building rit",
      message: `${anomalyType}: ${anomalyDetails}`,
      _subject: `Energy Anomaly Warning: ${anomalyType}`
    };

    if (activeSettings.deliveryMode === 'simulated') {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            success: true,
            message: `[Simulated] Alert sent successfully to ${activeSettings.alertEmail}`
          });
        }, 1000);
      });
    } else {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      try {
        const response = await fetch(`https://formsubmit.co/ajax/${activeSettings.alertEmail}`, {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload),
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        let data = {};
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          try {
            data = await response.json();
          } catch (jsonErr) {
            throw new Error("Received invalid JSON response from server.");
          }
        } else {
          const text = await response.text();
          // Strip HTML tags and shorten the error message for the Toast UI
          const cleanText = text.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().substring(0, 120);
          throw new Error(cleanText || `Server returned status ${response.status}`);
        }

        if (response.ok && (data.success === 'true' || data.success === true || response.status === 200)) {
          return {
            success: true,
            message: `Alert delivered to ${activeSettings.alertEmail} via FormSubmit.`
          };
        } else {
          throw new Error(data.message || `FormSubmit error (status ${response.status})`);
        }
      } catch (error) {
        clearTimeout(timeoutId);
        console.error("FormSubmit email send failed:", error);
        if (error.name === 'AbortError') {
          throw new Error('Connection timed out. FormSubmit service could not be reached.');
        }
        throw new Error(`Email delivery failed: ${error.message || error}`);
      }
    }
  };

  const handleSendTestAlert = async (testSettings) => {
    return await sendEmailAlert("Test Alert", "This is a test notification from PowerSense AI settings panel.", testSettings);
  };

  useEffect(() => {
    // Generate initial dummy data
    const initialData = generateEnergyData();
    setData(initialData);
    setAlerts(generateAlerts(initialData));

    // Simulate real-time updates every 5 seconds
    const interval = setInterval(() => {
      const now = new Date();
      const baseLoad = 45 + Math.random() * 15;

      let usage = baseLoad;
      let isAnomaly = false;
      let isWarning = false;
      let explanation = '';

      const rand = Math.random();
      // Randomly simulate a spike or warning
      if (rand > 0.95) {
        usage = 130 + Math.random() * 40;
        isAnomaly = true;
        explanation = 'Random power surge detected in Sector 4 routing node. Investigation recommended.';

        // Trigger Voice Alert (Alexa style)
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const speech = new SpeechSynthesisUtterance('Critical Alert. Power anomaly detected in Sector 4.');
          speech.rate = 1.0;
          speech.pitch = 1.2;
          window.speechSynthesis.speak(speech);
        }
      } else if (rand > 0.85) {
        usage = 100 + Math.random() * 20;
        isWarning = true;
        explanation = 'Elevated consumption detected. Monitoring closely for potential anomalies.';

        // Hazard warning siren sound effect (laptop local)
        try {
          if (!window.audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            window.audioCtx = new AudioContext();
          }
          const ctx = window.audioCtx;
          if (ctx.state === 'suspended') ctx.resume();

          const now = ctx.currentTime;
          // 3 loud sharp warning beeps
          const playHazardBeep = (time) => {
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(750, time);

            gainNode.gain.setValueAtTime(0, time);
            gainNode.gain.linearRampToValueAtTime(0.2, time + 0.05);
            gainNode.gain.setValueAtTime(0.2, time + 0.4);
            gainNode.gain.linearRampToValueAtTime(0, time + 0.5);

            osc.connect(gainNode);
            gainNode.connect(ctx.destination);
            osc.start(time);
            osc.stop(time + 0.5);
          };

          playHazardBeep(now);
          playHazardBeep(now + 0.7);
          playHazardBeep(now + 1.4);
        } catch (e) {
          console.error("Audio API error", e);
        }
      }

      // Handle email alerts if warning or anomaly occurs
      if (isAnomaly || isWarning) {
        const typeStr = isAnomaly ? "Critical Anomaly" : "Elevated Load Warning";
        sendEmailAlert(typeStr, explanation)
          .then(res => {
            if (res.success) {
              triggerToast(
                settingsRef.current.deliveryMode === 'simulated' ? 'info' : 'success',
                settingsRef.current.deliveryMode === 'simulated' ? 'Email Alert (Simulated)' : 'Email Alert Delivered',
                res.message
              );
            } else {
              triggerToast('warning', 'Email Alert Warning', res.message);
            }
          })
          .catch(error => {
            triggerToast('error', 'Email Delivery Failed', error.message);
          });
      }

      const newPoint = {
        time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        timestamp: now,
        usage: Math.round(usage * 10) / 10,
        isAnomaly,
        isWarning,
        explanation
      };

      setData(prevData => {
        const newData = [...prevData.slice(1), newPoint];
        setAlerts(generateAlerts(newData));
        return newData;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handlePointClick = (pointData) => {
    setSelectedData(pointData);
  };

  if (showSubscription) {
    return <SubscriptionPage onBack={() => setShowSubscription(false)} />;
  }

  return (
    <div className="app-container">
      <Header
        onUpgradeClick={() => setShowSubscription(true)}
        onSettingsClick={() => setShowSettings(true)}
      />

      <main className="dashboard-grid">
        <StatsCards data={data} />
        <EnergyChart data={data} onPointClick={handlePointClick} />
        <AlertsPanel alerts={alerts} selectedData={selectedData} data={data} />
      </main>

      <footer style={{
        marginTop: '32px',
        textAlign: 'center',
        padding: '24px',
        color: 'var(--text-secondary)',
        fontSize: '14px',
        borderTop: '1px solid rgba(255,255,255,0.05)'
      }}>
        <p>Code Comrades © 2026. AI Anomaly Detection Engine V2.4</p>
      </footer>

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        currentSettings={settings}
        onSaveSettings={saveSettings}
        onSendTestAlert={handleSendTestAlert}
      />

      {toast && (
        <div style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          backgroundColor: '#1e293b',
          color: '#f8fafc',
          padding: '16px 20px',
          borderRadius: '8px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          borderLeft: `4px solid ${toast.type === 'error'
              ? 'var(--alert-red)'
              : toast.type === 'warning'
                ? 'var(--warning-yellow)'
                : toast.type === 'info'
                  ? 'var(--accent-cyan)'
                  : 'var(--success-green)'
            }`,
          zIndex: 9999,
          animation: 'slide-in 0.3s ease-out',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          minWidth: '280px',
          maxWidth: '400px'
        }}>
          <strong style={{ fontSize: '14px', color: '#fff' }}>{toast.title}</strong>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export default App;
