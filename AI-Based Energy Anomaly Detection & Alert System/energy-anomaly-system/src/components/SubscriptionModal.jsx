import React from 'react';
import { CheckCircle2, X, Crown } from 'lucide-react';

const SubscriptionModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="glass-panel modal-content animate-slide-in">
        <button className="close-btn" onClick={onClose}><X size={20} /></button>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 className="text-gradient" style={{ fontSize: '32px', marginBottom: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <Crown size={28} />
            Unlock PowerSense Pro
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Get advanced anomaly detection, AI forecasting & priority alerts.</p>
        </div>

        <div className="plans-grid">
          {/* 1 Month Plan */}
          <div className="plan-card">
            <div className="plan-name">Monthly Pass</div>
            <div className="plan-price">
              <span className="currency">₹</span>299<span className="period">/mo</span>
            </div>
            <ul className="plan-features">
              <li><CheckCircle2 size={16} color="var(--success-green)" /> Real-time Anomaly Detection</li>
              <li><CheckCircle2 size={16} color="var(--success-green)" /> Basic Cost Estimation</li>
              <li><CheckCircle2 size={16} color="var(--success-green)" /> 24-hr Data Retention</li>
            </ul>
            <button className="btn btn-outline w-full" onClick={() => alert("Redirecting to secure payment gateway for Monthly Plan...")}>
              Select Monthly
            </button>
          </div>

          {/* 12 Months Plan */}
          <div className="plan-card featured">
            <div className="badge">BEST VALUE</div>
            <div className="plan-name">Annual Premium</div>
            <div className="plan-price" style={{ color: 'var(--text-primary)' }}>
              <span className="currency">₹</span>1500<span className="period">/yr</span>
            </div>
            <div style={{ color: 'var(--success-green)', fontSize: '14px', marginBottom: '16px', fontWeight: '500' }}>
              Save 58% over monthly
            </div>
            <ul className="plan-features">
              <li><CheckCircle2 size={16} color="var(--accent-purple)" /> Advanced LSTM AI Forecast</li>
              <li><CheckCircle2 size={16} color="var(--accent-purple)" /> Unlimited Data Retention</li>
              <li><CheckCircle2 size={16} color="var(--accent-purple)" /> Priority SMS & Call Alerts</li>
              <li><CheckCircle2 size={16} color="var(--accent-purple)" /> Multi-building Monitoring</li>
            </ul>
            <button className="btn btn-primary w-full" onClick={() => alert("Redirecting to secure payment gateway for Annual Plan...")}>
              Go Annual
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;
