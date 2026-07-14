import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot } from 'recharts';
import { Activity } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const isAnomaly = data.isAnomaly;
    const isWarning = data.isWarning;
    const isPrediction = data.isPrediction;

    let borderColor = 'rgba(255, 255, 255, 0.1)';
    let textColor = '#6ee7b7';

    if (isAnomaly) {
      borderColor = 'rgba(239, 68, 68, 0.4)';
      textColor = '#ef4444';
    } else if (isWarning) {
      borderColor = 'rgba(234, 179, 8, 0.4)';
      textColor = '#eab308';
    } else if (isPrediction) {
      borderColor = 'rgba(168, 85, 247, 0.4)';
      textColor = '#a855f7';
    }

    const displayUsage = isPrediction ? data.predictedUsage : data.usage;

    return (
      <div className="custom-tooltip" style={{ borderColor }}>
        <p className="label">{label}</p>
        <p className="desc" style={{ color: textColor }}>
          <Activity size={16} />
          <span className="mono">{displayUsage} kW</span>
        </p>
        {isAnomaly && (
          <div style={{ marginTop: '8px', color: '#ef4444', fontSize: '12px', fontWeight: 'bold' }}>
            ⚠ ANOMALY DETECTED
          </div>
        )}
        {isWarning && !isAnomaly && (
          <div style={{ marginTop: '8px', color: '#eab308', fontSize: '12px', fontWeight: 'bold' }}>
            ⚠ WARNING DETECTED
          </div>
        )}
        {isPrediction && (
          <div style={{ marginTop: '8px', color: '#a855f7', fontSize: '12px', fontWeight: 'bold' }}>
            ✦ AI FORECAST
          </div>
        )}
      </div>
    );
  }
  return null;
};

// --- Linear Regression Model ---
const calculatePredictions = (historicalData, futureSteps = 3) => {
  if (!historicalData || historicalData.length < 5) return [];

  // Use last 10 points to capture the recent trend
  const recent = historicalData.slice(-10);
  const n = recent.length;

  let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
  recent.forEach((d, i) => {
    sumX += i;
    sumY += d.usage;
    sumXY += i * d.usage;
    sumXX += i * i;
  });

  const param = (n * sumXX - sumX * sumX);
  if (param === 0) return [];

  const slope = (n * sumXY - sumX * sumY) / param;
  const intercept = (sumY - slope * sumX) / n;

  const predictions = [];
  const lastTimeObj = recent[n - 1].timestamp;

  for (let i = 1; i <= futureSteps; i++) {
    const projectedIndex = n - 1 + i;
    let predUsage = slope * projectedIndex + intercept;

    // Add a slight natural variance and floor
    predUsage += (Math.random() * 4 - 2);
    if (predUsage < 10) predUsage = 10;
    if (predUsage > 200) predUsage = 200;

    // Create future timestamp simulating 'next few hours'
    const futureDate = new Date(lastTimeObj.getTime() + i * 60 * 60 * 1000);

    predictions.push({
      time: futureDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: futureDate,
      predictedUsage: Math.round(predUsage * 10) / 10,
      isPrediction: true
    });
  }
  return predictions;
};


const EnergyChart = ({ data, onPointClick }) => {

  let chartData = [...data];
  if (chartData.length > 0) {
    const predictions = calculatePredictions(chartData, 4); // Predict next 4 hours
    if (predictions.length > 0) {
      // Set the start point of prediction line to the last actual point
      const lastPoint = chartData[chartData.length - 1];
      chartData[chartData.length - 1] = {
        ...lastPoint,
        predictedUsage: lastPoint.usage
      };
      predictions.forEach(p => chartData.push(p));
    }
  }

  return (
    <div className="glass-panel main-chart-area animate-slide-in delay-200">
      <div className="panel-header">
        <h2 className="panel-title">
          <Activity size={20} className="text-accent" />
          Energy Consumption & AI Forecast
        </h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#3b82f6' }}></span> Regular
          </div>
          <div className="flex items-center gap-2" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#a855f7', boxShadow: '0 0 10px rgba(168,85,247,0.8)' }}></span> AI Forecast
          </div>
          <div className="flex items-center gap-2" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308', boxShadow: '0 0 10px rgba(234,179,8,0.8)' }}></span> Warning
          </div>
          <div className="flex items-center gap-2" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444', boxShadow: '0 0 10px rgba(239,68,68,0.8)' }}></span> Anomaly
          </div>
        </div>
      </div>

      <div style={{ width: '100%', height: 'calc(100% - 50px)' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
            onClick={(e) => {
              if (e && e.activePayload) {
                onPointClick(e.activePayload[0].payload);
              }
            }}
          >
            <defs>
              <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorPredict" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.4)" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} dy={10} />
            <YAxis stroke="rgba(255,255,255,0.4)" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} dx={-10} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="usage"
              stroke="#3b82f6"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorUsage)"
              activeDot={{ r: 6, fill: '#6ee7b7', stroke: '#fff', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="predictedUsage"
              stroke="#a855f7"
              strokeWidth={3}
              strokeDasharray="5 5"
              fillOpacity={1}
              fill="url(#colorPredict)"
              activeDot={{ r: 6, fill: '#d8b4fe', stroke: '#fff', strokeWidth: 2 }}
            />
            {chartData.map((entry, index) => {
              if (entry.isAnomaly || entry.isWarning) {
                const isAnomaly = entry.isAnomaly;
                return (
                  <ReferenceDot
                    key={`alert-${index}`}
                    x={entry.time}
                    y={entry.usage}
                    r={8}
                    fill={isAnomaly ? "#ef4444" : "#eab308"}
                    stroke={isAnomaly ? "rgba(239, 68, 68, 0.4)" : "rgba(234, 179, 8, 0.4)"}
                    strokeWidth={6}
                    className="pulse-alert"
                  />
                );
              }
              return null;
            })}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EnergyChart;
