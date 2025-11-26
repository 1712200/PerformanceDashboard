// ./pages/results.js

export function renderResultsPage(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Dummy data
  const responseTimeData = [
    { time: '0m', avg: 180, p90: 250, p95: 320 },
    { time: '2m', avg: 185, p90: 260, p95: 330 },
    { time: '4m', avg: 195, p90: 275, p95: 350 },
    { time: '6m', avg: 210, p90: 290, p95: 380 },
    { time: '8m', avg: 225, p90: 310, p95: 410 },
    { time: '10m', avg: 240, p90: 330, p95: 440 },
    { time: '12m', avg: 230, p90: 320, p95: 420 },
    { time: '14m', avg: 220, p90: 305, p95: 400 },
  ];

  const throughputData = [
    { time: '0m', requests: 450, errors: 2 },
    { time: '2m', requests: 520, errors: 3 },
    { time: '4m', requests: 680, errors: 5 },
    { time: '6m', requests: 820, errors: 8 },
    { time: '8m', requests: 950, errors: 12 },
    { time: '10m', requests: 1020, errors: 15 },
    { time: '12m', requests: 980, errors: 10 },
    { time: '14m', requests: 890, errors: 7 },
  ];

  const metricsData = [
    { endpoint: '/api/auth/login', avgResponse: 245, p90: 310, p95: 380, errorRate: 0.5, throughput: 850 },
    { endpoint: '/api/cart/add', avgResponse: 180, p90: 230, p95: 280, errorRate: 0.3, throughput: 1200 },
    { endpoint: '/api/checkout/payment', avgResponse: 1200, p90: 1650, p95: 1900, errorRate: 0.1, throughput: 320 },
    { endpoint: '/api/search/products', avgResponse: 320, p90: 420, p95: 500, errorRate: 1.2, throughput: 920 },
    { endpoint: '/api/user/profile', avgResponse: 150, p90: 200, p95: 240, errorRate: 0.2, throughput: 650 },
  ];

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
      <div>
        <h1 style="margin:0;color:#111;">Results & Analytics</h1>
        <p style="margin:0;color:#555;">Performance metrics and test results analysis</p>
      </div>
      <button id="sendToAI" style="background:#2F80ED;color:#fff;border:none;padding:8px 12px;border-radius:4px;cursor:pointer;">
        🧠 Send to AI for Recommendations
      </button>
    </div>

    <!-- Summary Cards -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:15px;margin-bottom:20px;">
      ${[
        { title: 'Avg Response Time', value: '245ms', trend: '12% better', trendColor: '#27AE60' },
        { title: 'P95 Response', value: '420ms', trend: '8% better', trendColor: '#27AE60' },
        { title: 'Error Rate', value: '0.5%', trend: '0.2% higher', trendColor: '#EB5757' },
        { title: 'Throughput', value: '988 req/s', trend: '15% better', trendColor: '#27AE60' }
      ].map(card => `
        <div style="border:1px solid #ddd;padding:15px;border-radius:6px;background:#fff;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <p style="margin:0;color:#777;">${card.title}</p>
              <p style="margin:0;font-weight:bold;">${card.value}</p>
              <p style="margin:0;color:${card.trendColor};font-size:12px;">${card.trend}</p>
            </div>
            <div style="font-size:24px;">⚡</div>
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Charts placeholders -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px;margin-bottom:20px;">
      <div style="border:1px solid #ddd;padding:15px;border-radius:6px;">
        <h3>Response Time Analysis</h3>
        <div style="height:200px;background:#f5f5f5;display:flex;align-items:center;justify-content:center;">[Line Chart]</div>
      </div>
      <div style="border:1px solid #ddd;padding:15px;border-radius:6px;">
        <h3>Throughput & Errors</h3>
        <div style="height:200px;background:#f5f5f5;display:flex;align-items:center;justify-content:center;">[Bar Chart]</div>
      </div>
    </div>

    <!-- Metrics Table -->
    <div style="border:1px solid #ddd;border-radius:6px;overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;">
        <thead style="background:#f0f0f0;">
          <tr>
            <th style="padding:8px;border:1px solid #ddd;">Endpoint</th>
            <th style="padding:8px;border:1px solid #ddd;">Avg Response (ms)</th>
            <th style="padding:8px;border:1px solid #ddd;">P90 (ms)</th>
            <th style="padding:8px;border:1px solid #ddd;">P95 (ms)</th>
            <th style="padding:8px;border:1px solid #ddd;">Error Rate (%)</th>
            <th style="padding:8px;border:1px solid #ddd;">Throughput (req/s)</th>
          </tr>
        </thead>
        <tbody>
          ${metricsData.map(m => `
            <tr>
              <td style="padding:8px;border:1px solid #ddd;font-family:monospace;">${m.endpoint}</td>
              <td style="padding:8px;border:1px solid #ddd;color:${m.avgResponse>500?'#EB5757':'#27AE60'}">${m.avgResponse}</td>
              <td style="padding:8px;border:1px solid #ddd;color:${m.p90>1000?'#EB5757':'#111'}">${m.p90}</td>
              <td style="padding:8px;border:1px solid #ddd;color:${m.p95>1500?'#EB5757':'#111'}">${m.p95}</td>
              <td style="padding:8px;border:1px solid #ddd;color:${m.errorRate>1?'#EB5757':'#27AE60'}">${m.errorRate}%</td>
              <td style="padding:8px;border:1px solid #ddd;">${m.throughput}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  // Event listener for AI button
  const aiBtn = document.getElementById("sendToAI");
  if (aiBtn) aiBtn.addEventListener("click", () => {
    alert("Sending metrics to AI for analysis and recommendations...");
  });
}
