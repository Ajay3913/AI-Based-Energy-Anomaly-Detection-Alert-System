export const generateEnergyData = () => {
  const data = [];
  const now = new Date();
  
  // Create last 24 items (representing last 24 hours or minutes)
  for (let i = 24; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    
    // Normal base load with some random variance
    const baseLoad = 45 + Math.random() * 15; // 45-60 kW
    
    // Day/Night cycle
    const hour = time.getHours();
    let multi = 1;
    if (hour >= 9 && hour <= 18) multi = 1.6; // Business hours
    else if (hour < 6) multi = 0.6; // Night time
    
    let usage = baseLoad * multi;
    let isAnomaly = false;
    let isWarning = false;
    let explanation = '';
    
    // Inject anomalies randomly, or at specific points just for demonstration
    if (i === 18) {
      usage = 145; // Sharp spike
      isAnomaly = true;
      explanation = 'HVAC system malfunction detected on floor 3. Sudden compressor restart loops.';
    } else if (i === 10) {
      usage = 105; // Warning condition
      isWarning = true;
      explanation = 'Elevated load on auxiliary power systems. Nearing threshold.';
    } else if (i === 4) {
      usage = 120; // Another spike
      isAnomaly = true;
      explanation = 'Simultaneous activation of heavy machinery in Sector 7 detected off-schedule.';
    }
    
    data.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: time,
      usage: Math.round(usage * 10) / 10,
      isAnomaly,
      isWarning,
      explanation
    });
  }
  
  return data;
};

export const generateAlerts = (data) => {
  return data
    .filter(d => d.isAnomaly || d.isWarning)
    .map((d, index) => ({
      id: `alert-${index}`,
      title: d.isAnomaly ? 'Power Surge Detected' : 'Elevated Load Warning',
      message: `${d.isAnomaly ? 'Abnormal' : 'High'} energy consumption (${d.usage} kW) detected. ${d.explanation}`,
      time: d.time,
      severity: d.isAnomaly ? 'critical' : 'warning',
      timestamp: d.timestamp
    }))
    .reverse();
};
