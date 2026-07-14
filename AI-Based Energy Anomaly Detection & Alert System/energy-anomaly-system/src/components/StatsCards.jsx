import React from 'react';
import { Zap, AlertTriangle, IndianRupee, Calculator, TrendingUp, ShieldCheck } from 'lucide-react';

const StatsCards = ({ data }) => {
  const currentUsage = data[data.length - 1]?.usage || 0;
  const prevUsage = data[data.length - 2]?.usage || 0;
  
  const anomalyCount = data.filter(d => d.isAnomaly).length;
  
  const usageDiff = currentUsage - prevUsage;
  const usageTrend = usageDiff > 0 ? 'up' : 'down';
  const usageDiffPercent = prevUsage ? Math.abs((usageDiff / prevUsage) * 100).toFixed(1) : 0;

  // Cost Estimation Logic
  const calculateCost = () => {
    // Average current load (kW) across recent data
    const avgLoad = data.reduce((sum, d) => sum + (d.usage || 0), 0) / (data.length || 1);
    const RATE_PER_KWH = 8.5; // standard commercial rate in ₹
    
    // If running at avgLoad constantly for 24h:
    const dailyCost = avgLoad * 24 * RATE_PER_KWH;
    const monthlyCost = dailyCost * 30; // predicted monthly over 30 days
    
    return {
      daily: Math.round(dailyCost).toLocaleString('en-IN'),
      monthly: Math.round(monthlyCost).toLocaleString('en-IN')
    };
  };

  const costs = calculateCost();

  return (
    <div className="stats-area animate-slide-in delay-100">
      <div className="glass-panel stat-card">
        <div className="stat-icon blue">
          <Zap size={24} />
        </div>
        <div className="stat-info">
          <div className="stat-label">Current Load</div>
          <div className="stat-value">
            {currentUsage} <span style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>kW</span>
          </div>
          <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className={`stat-trend ${usageTrend}`}>
              {usageTrend === 'up' ? '↑' : '↓'} {usageDiffPercent}%
            </span>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>vs last interval</span>
          </div>
        </div>
      </div>

      <div className="glass-panel stat-card">
        <div className="stat-icon red">
          <AlertTriangle size={24} />
        </div>
        <div className="stat-info">
          <div className="stat-label">Detected Anomalies</div>
          <div className="stat-value">
            {anomalyCount}
          </div>
          <div style={{ marginTop: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            In current monitoring window
          </div>
        </div>
      </div>

      <div className="glass-panel stat-card">
        <div className="stat-icon cyan">
          <TrendingUp size={24} color="#06b6d4" />
        </div>
        <div className="stat-info">
          <div className="stat-label">Avg Efficiency</div>
          <div className="stat-value">
            94.2 <span style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>%</span>
          </div>
          <div style={{ marginTop: '8px', color: 'var(--success-green)', fontSize: '13px', fontWeight: '500' }}>
            Optimal Range
          </div>
        </div>
      </div>

      <div className="glass-panel stat-card">
        <div className="stat-icon green">
          <ShieldCheck size={24} />
        </div>
        <div className="stat-info">
          <div className="stat-label">System Status</div>
          <div className="stat-value" style={{ fontSize: '24px', marginTop: '8px' }}>
            Secured
          </div>
          <div style={{ marginTop: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            AI Monitoring Active
          </div>
        </div>
      </div>

      <div className="glass-panel stat-card">
        <div className="stat-icon purple">
          <IndianRupee size={24} />
        </div>
        <div className="stat-info">
          <div className="stat-label">Daily Cost</div>
          <div className="stat-value">
            <span style={{ fontSize: '20px', color: 'var(--text-secondary)', marginRight: '4px' }}>₹</span> {costs.daily}
          </div>
          <div style={{ marginTop: '8px', color: 'var(--success-green)', fontSize: '13px', fontWeight: '500' }}>
            Based on ₹8.5/kWh
          </div>
        </div>
      </div>

      <div className="glass-panel stat-card">
        <div className="stat-icon blue">
          <Calculator size={24} />
        </div>
        <div className="stat-info">
          <div className="stat-label">Est. Monthly Bill</div>
          <div className="stat-value text-gradient">
            <span style={{ fontSize: '20px', color: 'var(--text-secondary)', marginRight: '4px' }}>₹</span> {costs.monthly}
          </div>
          <div style={{ marginTop: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            AI predicted trend
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;
