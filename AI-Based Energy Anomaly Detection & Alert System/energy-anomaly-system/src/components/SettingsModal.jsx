import React, { useState, useEffect } from 'react';
import { X, Mail, Settings, AlertCircle, CheckCircle2, Send, ShieldAlert } from 'lucide-react';

const SettingsModal = ({ isOpen, onClose, currentSettings, onSaveSettings, onSendTestAlert }) => {
  const [email, setEmail] = useState('');
  const [enabled, setEnabled] = useState(true);
  const [mode, setMode] = useState('simulated'); // 'simulated' | 'real'
  const [isSendingTest, setIsSendingTest] = useState(false);
  const [testResult, setTestResult] = useState(null); // { success: boolean, message: string }

  useEffect(() => {
    if (currentSettings) {
      setEmail(currentSettings.alertEmail || '');
      setEnabled(currentSettings.alertsEnabled ?? true);
      setMode(currentSettings.deliveryMode || 'simulated');
    }
    setTestResult(null);
  }, [currentSettings, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveSettings({
      alertEmail: email.trim(),
      alertsEnabled: enabled,
      deliveryMode: mode
    });
    onClose();
  };

  const handleTestAlert = async () => {
    if (!email.trim() && mode === 'real') {
      setTestResult({
        success: false,
        message: 'Please enter a valid email address first.'
      });
      return;
    }

    setIsSendingTest(true);
    setTestResult(null);

    try {
      const result = await onSendTestAlert({
        alertEmail: email.trim(),
        alertsEnabled: enabled,
        deliveryMode: mode
      });
      setTestResult(result);
    } catch (err) {
      setTestResult({
        success: false,
        message: err.message || 'An unexpected error occurred during test.'
      });
    } finally {
      setIsSendingTest(false);
    }
  };

  return (
    <div className="modal-overlay" style={{ animation: 'fadeIn 0.2s ease-out' }}>
      <div 
        className="glass-panel modal-content animate-slide-in" 
        style={{ 
          maxWidth: '550px', 
          padding: '36px',
          border: '1px solid rgba(94, 114, 235, 0.35)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)'
        }}
      >
        <button className="close-btn" onClick={onClose} aria-label="Close settings">
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            padding: '10px',
            borderRadius: '10px',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Settings size={22} />
          </div>
          <div>
            <h2 className="text-gradient" style={{ fontSize: '24px', fontWeight: '700' }}>
              Notification Settings
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '2px' }}>
              Configure how you receive energy anomaly warning alerts.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Email Alert Enable Toggle */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'rgba(255, 255, 255, 0.02)',
            padding: '16px',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.05)'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontWeight: '600', fontSize: '15px' }}>Enable Email Alerts</span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>
                Receive immediate email warnings when critical anomalies trigger.
              </span>
            </div>
            <label className="switch" style={{ position: 'relative', display: 'inline-block', width: '48px', height: '24px' }}>
              <input 
                type="checkbox" 
                checked={enabled} 
                onChange={(e) => setEnabled(e.target.checked)}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span className={`slider ${enabled ? 'active' : ''}`} style={{
                position: 'absolute',
                cursor: 'pointer',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: enabled ? 'var(--success-green)' : '#475569',
                transition: '0.3s',
                borderRadius: '24px'
              }}>
                <span style={{
                  position: 'absolute',
                  content: '""',
                  height: '18px', width: '18px',
                  left: enabled ? '26px' : '4px',
                  bottom: '3px',
                  backgroundColor: 'white',
                  transition: '0.3s',
                  borderRadius: '50%',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }} />
              </span>
            </label>
          </div>

          {enabled && (
            <div className="animate-slide-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Delivery Mode Selector */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)' }}>
                  Delivery Mode
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <button
                    type="button"
                    onClick={() => setMode('simulated')}
                    className={`btn ${mode === 'simulated' ? 'btn-primary' : 'btn-outline'}`}
                    style={{
                      padding: '12px',
                      fontSize: '14px',
                      borderRadius: '8px',
                      border: mode === 'simulated' ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                      background: mode === 'simulated' ? 'linear-gradient(135deg, var(--accent-blue) 0%, var(--accent-purple) 100%)' : 'transparent',
                      color: mode === 'simulated' ? '#fff' : 'var(--text-primary)',
                      cursor: 'pointer'
                    }}
                  >
                    Simulated (Mock)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('real')}
                    className={`btn ${mode === 'real' ? 'btn-primary' : 'btn-outline'}`}
                    style={{
                      padding: '12px',
                      fontSize: '14px',
                      borderRadius: '8px',
                      border: mode === 'real' ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                      background: mode === 'real' ? 'linear-gradient(135deg, var(--accent-blue) 0%, var(--accent-purple) 100%)' : 'transparent',
                      color: mode === 'real' ? '#fff' : 'var(--text-primary)',
                      cursor: 'pointer'
                    }}
                  >
                    Real (FormSubmit)
                  </button>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '4px', lineHeight: '1.4' }}>
                  {mode === 'simulated' 
                    ? "✓ Simulates sending alerts immediately in the frontend dashboard. Perfect for local testing and demonstration."
                    : "✓ Sends a real email to the specified inbox using FormSubmit API. Requires internet connection and a one-time email activation."
                  }
                </p>
              </div>

              {/* Email Input */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)' }}>
                  Alert Recipient Email
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    className="settings-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email (e.g. alert@facility.com)"
                  />
                  <Mail size={16} style={{
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-secondary)'
                  }} />
                </div>
              </div>

              {mode === 'real' && email.trim() && (
                <div style={{
                  background: 'rgba(59, 130, 246, 0.05)',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  padding: '12px 14px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px'
                }}>
                  <ShieldAlert size={18} style={{ color: 'var(--accent-cyan)', marginTop: '2px', flexShrink: 0 }} />
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Important activation instruction:</strong><br />
                    The first time a real email is sent to this address, FormSubmit will mail you an activation link. You <strong style={{ color: 'var(--success-green)' }}>must click that link</strong> to verify ownership and begin receiving real anomaly alerts.
                  </div>
                </div>
              )}

              {/* Action: Send Test Email */}
              <button
                type="button"
                onClick={handleTestAlert}
                disabled={isSendingTest || (!email.trim() && mode === 'real')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  color: 'var(--text-primary)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  cursor: (isSendingTest || (!email.trim() && mode === 'real')) ? 'not-allowed' : 'pointer',
                  fontSize: '13px',
                  fontWeight: '500',
                  opacity: (isSendingTest || (!email.trim() && mode === 'real')) ? 0.5 : 1
                }}
              >
                {isSendingTest ? (
                  <span>Sending test...</span>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Test Alert Email</span>
                  </>
                )}
              </button>

              {/* Test Results Display */}
              {testResult && (
                <div style={{
                  background: testResult.success ? 'rgba(16, 185, 129, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                  border: `1px solid ${testResult.success ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
                  padding: '12px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px'
                }}>
                  {testResult.success ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--success-green)', marginTop: '2px', flexShrink: 0 }} />
                  ) : (
                    <AlertCircle size={16} style={{ color: 'var(--alert-red)', marginTop: '2px', flexShrink: 0 }} />
                  )}
                  <span style={{
                    fontSize: '12px',
                    color: testResult.success ? 'var(--text-primary)' : 'var(--alert-red)',
                    lineHeight: '1.4'
                  }}>
                    {testResult.message}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer actions */}
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px',
          marginTop: '32px',
          paddingTop: '20px',
          borderTop: '1px solid rgba(255,255,255,0.05)'
        }}>
          <button 
            type="button" 
            onClick={onClose} 
            className="btn btn-outline"
            style={{ padding: '10px 20px', fontSize: '14px', cursor: 'pointer' }}
          >
            Cancel
          </button>
          <button 
            type="button" 
            onClick={handleSave} 
            className="btn btn-primary"
            style={{ padding: '10px 24px', fontSize: '14px', cursor: 'pointer' }}
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
