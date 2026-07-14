import React, { useState, useEffect } from 'react';
import { Activity, MapPin, Clock, Zap, Sun, Moon, Crown, Settings } from 'lucide-react';

const Header = ({ onUpgradeClick, onSettingsClick }) => {
  const [time, setTime] = useState(new Date());
  const [location, setLocation] = useState('Detecting location...');
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => setLocation(`Green Building RIT`),
        () => setLocation('Green Building RIT')
      );
    } else {
      setLocation('Green Building RIT');
    }
    return () => clearInterval(timer);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  };

  return (
    <header className="top-header animate-slide-in">
      <div className="logo-section">
        <div className="logo-icon">
          <Zap size={28} />
        </div>
        <div className="title-section">
          <h1 className="text-gradient">PowerSense AI</h1>
          <p>AI-Based Energy Anomaly Detection & Alert System</p>
        </div>
      </div>

      <div className="header-meta">
        <button
          onClick={onUpgradeClick}
          className="meta-item btn-primary"
          style={{ cursor: 'pointer', outline: 'none', border: 'none', padding: '10px 20px', gap: '8px' }}
        >
          <Crown size={16} />
          <span>Upgrade to Pro</span>
        </button>

        <button
          onClick={onSettingsClick}
          className="meta-item btn-outline"
          style={{ cursor: 'pointer', outline: 'none', background: 'transparent', gap: '8px' }}
          title="Notification Settings"
        >
          <Settings size={18} className="icon" />
          <span>Settings</span>
        </button>

        <button
          onClick={toggleTheme}
          className="meta-item btn-outline"
          style={{ cursor: 'pointer', outline: 'none', background: 'transparent' }}
          title={isDarkMode ? "Switch to Day Mode" : "Switch to Night Mode"}
        >
          {isDarkMode ? <Sun size={18} className="icon" style={{ color: '#f59e0b' }} /> : <Moon size={18} className="icon" style={{ color: '#8b5cf6' }} />}
          <span>{isDarkMode ? 'Day Mode' : 'Night Mode'}</span>
        </button>

        <div className="meta-item">
          <MapPin size={18} className="icon" />
          <span>{location}</span>
        </div>
        <div className="meta-item">
          <Clock size={18} className="icon" />
          <span className="mono">{time.toLocaleTimeString()}</span>
        </div>
        <div className="meta-item" style={{ borderColor: 'rgba(16, 185, 129, 0.3)' }}>
          <Activity size={18} style={{ color: '#10b981' }} />
          <span style={{ color: '#10b981' }}>System Online</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
