import React, { useState } from 'react';
import { AlertCircle, AlertTriangle, ArrowRight, Lightbulb, Zap, TrendingUp, Moon, Activity } from 'lucide-react';

const AlertsPanel = ({ alerts, selectedData, data = [] }) => {
  const [activeTab, setActiveTab] = useState('insights'); // Start with insights by default

  // Dynamically calculate the Smart Insights
  const generateInsights = () => {
    if (!data.length) return [];
    
    const insights = [];
    
    // 1. Peak usage
    const maxData = [...data].sort((a, b) => b.usage - a.usage)[0];
    if (maxData) {
      insights.push({
        id: 'peak',
        icon: <Zap size={20} color="#f59e0b" />,
        title: 'Peak Load Detected',
        text: `Peak usage reached ${maxData.usage} kW at ${maxData.time}. Consider shifting heavy operations to off-peak hours.`
      });
    }
    
    // 2. Unusual spike at night
    const nightAnomaly = data.find(d => {
      const hour = d.timestamp.getHours();
      return (hour >= 22 || hour <= 5) && (d.isAnomaly || d.usage > 100);
    });
    
    if (nightAnomaly) {
      insights.push({
        id: 'night-spike',
        icon: <Moon size={20} color="#8b5cf6" />,
        title: 'After-Hours Anomaly',
        text: `Unusual spike of ${nightAnomaly.usage} kW detected at night (${nightAnomaly.time}). Unnecessary equipment left running.`
      });
    } else {
      insights.push({
        id: 'night-spike-safe',
        icon: <Moon size={20} color="#10b981" />,
        title: 'Night Grid Optimal',
        text: `Nighttime consumption remained extremely efficient with no unexpected power drain.`
      });
    }
    
    // 3. Usage increase/decrease compared to start (yesterday's baseline projection)
    const firstUsage = data[0].usage;
    const currentUsage = data[data.length - 1].usage;
    const diffPercent = (((currentUsage - firstUsage) / firstUsage) * 100).toFixed(1);
    
    if (diffPercent > 10) {
      insights.push({
        id: 'increase',
        icon: <TrendingUp size={20} color="#ef4444" />,
        title: 'Trend Warning',
        text: `Usage increased by ${diffPercent}% compared to yesterday's baseline. Cost overruns likely.`
      });
    } else if (diffPercent < -5) {
      insights.push({
        id: 'decrease',
        icon: <TrendingUp size={20} color="#10b981" style={{transform: 'scaleY(-1)'}} />,
        title: 'Efficiency Target Met',
        text: `Excellent! Usage decreased by ${Math.abs(diffPercent)}% compared to yesterday's baseline.`
      });
    } else {
      insights.push({
        id: 'stable',
        icon: <Activity size={20} color="#3b82f6" />,
        title: 'Stable Baseline',
        text: `Energy consumption trend is stable relative to yesterday's load signature.`
      });
    }

    return insights;
  };

  const insights = generateInsights();

  return (
    <div className="glass-panel alerts-area animate-slide-in delay-300">
      <div className="panel-header" style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', gap: '24px' }}>
          <h2 
            className={`panel-title ${activeTab === 'insights' ? 'text-gradient' : ''}`}
            style={{ cursor: 'pointer', opacity: activeTab === 'insights' ? 1 : 0.4, transition: '0.2s' }}
            onClick={() => setActiveTab('insights')}
          >
            <Lightbulb size={20} />
            AI Insights
          </h2>
          <h2 
            className={`panel-title ${activeTab === 'alerts' ? 'text-gradient' : ''}`}
            style={{ cursor: 'pointer', opacity: activeTab === 'alerts' ? 1 : 0.4, transition: '0.2s' }}
            onClick={() => setActiveTab('alerts')}
          >
            <AlertTriangle size={20} />
            Alerts
          </h2>
        </div>
        
        {activeTab === 'alerts' && (
          <span style={{ 
            background: 'rgba(239, 68, 68, 0.2)', 
            color: '#ef4444', 
            padding: '2px 8px', 
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            {alerts.length} Detected
          </span>
        )}
      </div>

      <div className="alerts-list">
        {activeTab === 'alerts' ? (
          alerts.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '20px' }}>
              No recent anomalies detected. System operating normally.
            </div>
          ) : (
            alerts.map((alert) => (
              <div key={alert.id} className={`alert-item ${alert.severity}`}>
                <div className="alert-icon-wrapper">
                  {alert.severity === 'critical' ? (
                    <AlertCircle size={20} color="#ef4444" className="pulse-alert" />
                  ) : (
                    <AlertTriangle size={20} color="#f59e0b" />
                  )}
                </div>
                <div className="alert-content">
                  <div className="alert-meta">
                    <span className="alert-time">{alert.time}</span>
                  </div>
                  <h4>{alert.title}</h4>
                  <p>{alert.message}</p>
                  <div className="alert-action flex items-center gap-2">
                    <span>View Details</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            ))
          )
        ) : (
          insights.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '20px' }}>
              Gathering data for AI Insights...
            </div>
          ) : (
            insights.map((insight) => (
              <div key={insight.id} className="alert-item" style={{ borderLeft: '4px solid #a855f7' }}>
                <div className="alert-icon-wrapper">
                  {insight.icon}
                </div>
                <div className="alert-content">
                  <h4 style={{ color: 'var(--text-primary)' }}>{insight.title}</h4>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>{insight.text}</p>
                </div>
              </div>
            ))
          )
        )}
      </div>

      {selectedData && (selectedData.isAnomaly || selectedData.isWarning) && (
        <div className="anomaly-explanation animate-slide-in">
          <h4>
            <AlertCircle size={16} />
            AI Root Cause Analysis
          </h4>
          <p>
            <strong>Time:</strong> {selectedData.time}<br />
            <strong>Spike:</strong> {selectedData.usage} kW<br /><br />
            {selectedData.explanation} <br /><br />
            <em>Recommendation: {selectedData.isWarning ? 'Monitor closely.' : 'Dispatch maintenance team to investigate equipment. Override immediate power line if temperature rises above 80°C.'}</em>
          </p>
        </div>
      )}
    </div>
  );
};

export default AlertsPanel;
