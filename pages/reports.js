// reports.js

export function renderReportsPage(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const reports = [
    { id: 'R001', name: 'Login API Load Test - Full Report', type: 'html', testRun: 'Test Run #1234', date: '2025-11-20', size: '2.4 MB', status: 'ready' },
    { id: 'R002', name: 'Login API Load Test - Raw Data', type: 'json', testRun: 'Test Run #1234', date: '2025-11-20', size: '1.8 MB', status: 'ready' },
    { id: 'R003', name: 'Checkout Flow Stress Test Report', type: 'html', testRun: 'Test Run #1233', date: '2025-11-19', size: '3.1 MB', status: 'ready' },
    { id: 'R004', name: 'Search API Performance - Executive Summary', type: 'pdf', testRun: 'Test Run #1232', date: '2025-11-18', size: '1.2 MB', status: 'ready' },
    { id: 'R005', name: 'Payment Gateway Load Test', type: 'html', testRun: 'Test Run #1235', date: '2025-11-20', size: '0 MB', status: 'generating' },
  ];

  const getTypeColor = (type) => {
    switch(type) {
      case 'html': return 'background:#2F80ED;color:white;';
      case 'json': return 'background:#27AE60;color:white;';
      case 'pdf':  return 'background:#EB5757;color:white;';
    }
  };

  const getStatusBadge = (status) => {
    if(status === 'ready') return '<span style="background:#27AE60;color:white;padding:2px 6px;border-radius:4px;font-size:0.75rem;">Ready</span>';
    else return '<span style="background:#F2C94C;color:#333;padding:2px 6px;border-radius:4px;font-size:0.75rem;">Generating</span>';
  };

  const handleDownload = (report) => alert(`Downloading ${report.name} (${report.type.toUpperCase()})`);
  const handleGenerateReport = () => alert('Generating new report...');

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
      <div>
        <h1 style="margin:0 0 5px 0;color:#333;">Reports</h1>
        <p style="margin:0;color:#666;">Download and manage your test reports</p>
      </div>
      <button id="generateReportBtn" style="background:#2F80ED;color:white;padding:8px 12px;border:none;border-radius:4px;cursor:pointer;">
        Generate New Report
      </button>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px;margin-bottom:20px;">
      <div style="border:1px solid #ccc;border-radius:8px;padding:16px;">
        <p style="margin:0;color:#666;">Total Reports</p>
        <p style="margin:5px 0 0 0;color:#333;font-weight:bold;">${reports.length}</p>
      </div>
      <div style="border:1px solid #ccc;border-radius:8px;padding:16px;">
        <p style="margin:0;color:#666;">HTML Reports</p>
        <p style="margin:5px 0 0 0;color:#333;font-weight:bold;">${reports.filter(r => r.type==='html').length}</p>
      </div>
      <div style="border:1px solid #ccc;border-radius:8px;padding:16px;">
        <p style="margin:0;color:#666;">JSON Reports</p>
        <p style="margin:5px 0 0 0;color:#333;font-weight:bold;">${reports.filter(r => r.type==='json').length}</p>
      </div>
      <div style="border:1px solid #ccc;border-radius:8px;padding:16px;">
        <p style="margin:0;color:#666;">This Month</p>
        <p style="margin:5px 0 0 0;color:#333;font-weight:bold;">${reports.length}</p>
      </div>
    </div>

    <div id="reportsList" style="display:grid;gap:16px;"></div>
  `;
    
  

  document.getElementById('generateReportBtn').addEventListener('click', handleGenerateReport);

  const reportsList = document.getElementById('reportsList');

  reports.forEach(report => {
    const div = document.createElement('div');
    div.style.cssText = "border:1px solid #ccc;border-radius:8px;padding:16px;display:flex;justify-content:space-between;align-items:center;transition:box-shadow 0.2s;";
    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;flex:1;">
        <div style="width:40px;height:40px;background:#eee;border-radius:8px;display:flex;align-items:center;justify-content:center;">
          📄
        </div>
        <div style="flex:1;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
            <span style="font-weight:bold;color:#333;">${report.name}</span>
            <span style="${getTypeColor(report.type)}padding:2px 6px;border-radius:4px;font-size:0.75rem;">${report.type.toUpperCase()}</span>
            ${getStatusBadge(report.status)}
          </div>
          <div style="font-size:0.85rem;color:#666;display:flex;gap:8px;flex-wrap:wrap;">
            <span>${report.testRun}</span><span>•</span>
            <span>${report.date}</span><span>•</span>
            <span>${report.size}</span>
          </div>
        </div>
      </div>
      <button ${report.status==='generating'?'disabled':''} style="background:#27AE60;color:white;padding:6px 10px;border:none;border-radius:4px;cursor:pointer;">
        Download
      </button>
    `;

    div.querySelector('button').addEventListener('click', () => handleDownload(report));
    reportsList.appendChild(div);
  });
}
