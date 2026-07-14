import React from 'react';
import { CheckCircle2, ArrowLeft, Crown } from 'lucide-react';

const SubscriptionPage = ({ onBack }) => {
  return (
    <div className="app-container animate-slide-in">
      <header className="top-header" style={{ borderBottom: 'none' }}>
        <button 
          onClick={onBack} 
          className="meta-item btn-outline" 
          style={{ cursor: 'pointer', background: 'transparent', outline: 'none' }}
        >
          <ArrowLeft size={18} />
          <span>Back to Dashboard</span>
        </button>
      </header>

      <div style={{ textAlign: 'center', marginBottom: '40px', marginTop: '20px' }}>
        <h2 className="text-gradient" style={{ fontSize: '40px', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
          <Crown size={36} />
          Unlock PowerSense Pro
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>
          Get advanced anomaly detection, AI forecasting & priority alerts for your facility.
        </p>
      </div>

      <div className="plans-grid" style={{ maxWidth: '900px', margin: '0 auto', gap: '40px' }}>
        {/* 1 Month Plan */}
        <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: '24px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '16px' }}>Monthly Pass</div>
          <div style={{ fontSize: '48px', fontWeight: '700', marginBottom: '32px', display: 'flex', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '24px', marginTop: '8px', marginRight: '4px' }}>₹</span>299
            <span style={{ fontSize: '16px', color: 'var(--text-secondary)', alignSelf: 'flex-end', marginBottom: '12px', marginLeft: '4px' }}>/mo</span>
          </div>
          <ul style={{ listStyle: 'none', marginBottom: '40px', flex: 1, padding: 0 }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontSize: '16px' }}>
              <CheckCircle2 size={20} color="var(--success-green)" /> Real-time Anomaly Detection
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontSize: '16px' }}>
              <CheckCircle2 size={20} color="var(--success-green)" /> Basic Cost Estimation
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontSize: '16px' }}>
              <CheckCircle2 size={20} color="var(--success-green)" /> 24-hr Data Retention
            </li>
          </ul>
          <button className="btn btn-outline" style={{ padding: '16px' }} onClick={() => alert("Redirecting to secure payment gateway for Monthly Plan...")}>
            Select Monthly
          </button>
        </div>

        {/* 12 Months Plan */}
        <div className="glass-panel" style={{ 
          padding: '40px', 
          display: 'flex', 
          flexDirection: 'column',
          background: 'rgba(59, 130, 246, 0.05)',
          border: '1px solid rgba(59, 130, 246, 0.4)',
          boxShadow: '0 8px 30px rgba(59, 130, 246, 0.15)',
          transform: 'scale(1.05)',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: '-16px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            color: 'white',
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '13px',
            fontWeight: '700',
            letterSpacing: '0.1em'
          }}>
            BEST VALUE
          </div>
          <div style={{ fontSize: '24px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '16px' }}>Annual Premium</div>
          <div style={{ fontSize: '48px', fontWeight: '700', marginBottom: '8px', display: 'flex', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '24px', marginTop: '8px', marginRight: '4px' }}>₹</span>1500
            <span style={{ fontSize: '16px', color: 'var(--text-secondary)', alignSelf: 'flex-end', marginBottom: '12px', marginLeft: '4px' }}>/yr</span>
          </div>
          <div style={{ color: 'var(--success-green)', fontSize: '15px', marginBottom: '24px', fontWeight: '500' }}>
            Save 58% comparing to monthly
          </div>
          <ul style={{ listStyle: 'none', marginBottom: '40px', flex: 1, padding: 0 }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontSize: '16px' }}>
              <CheckCircle2 size={20} color="var(--accent-purple)" /> Advanced LSTM AI Forecast
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontSize: '16px' }}>
              <CheckCircle2 size={20} color="var(--accent-purple)" /> Unlimited Data Retention
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontSize: '16px' }}>
              <CheckCircle2 size={20} color="var(--accent-purple)" /> Priority SMS & Call Alerts
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontSize: '16px' }}>
              <CheckCircle2 size={20} color="var(--accent-purple)" /> Multi-building Monitoring
            </li>
          </ul>
          <button className="btn btn-primary" style={{ padding: '16px', fontSize: '16px' }} onClick={() => alert("Redirecting to secure payment gateway for Annual Plan...")}>
            Go Annual
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage;
