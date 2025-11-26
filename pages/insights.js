// ./pages/insights.js

export function renderInsightsPage(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const insights = [
    {
      id: 'I001',
      title: 'Implement Response Caching',
      description: 'Search API endpoints show repetitive queries with identical responses',
      category: 'caching',
      priority: 'high',
      impact: 'P95 response time for /api/search/products is 500ms',
      recommendation: 'Implement Redis caching for search results with 5-minute TTL. Cache frequently searched terms.',
      estimatedImprovement: '60% reduction in response time',
    },
    {
      id: 'I002',
      title: 'Database Query Optimization',
      description: 'Multiple N+1 query patterns detected in user profile endpoint',
      category: 'database',
      priority: 'high',
      impact: 'Database connections spike to 95% utilization during peak load',
      recommendation: 'Implement eager loading for related entities. Add composite indexes on (user_id, created_at).',
      estimatedImprovement: '45% faster query execution',
    },
    {
      id: 'I003',
      title: 'API Rate Limiting Required',
      description: 'No rate limiting detected on public endpoints',
      category: 'api',
      priority: 'high',
      impact: 'System vulnerable to DoS attacks and resource exhaustion',
      recommendation: 'Implement token bucket algorithm with 100 req/min per IP for public endpoints.',
      estimatedImprovement: 'Improved stability & security',
    },
    {
      id: 'I004',
      title: 'Connection Pool Size Optimization',
      description: 'Database connection pool exhaustion during load test',
      category: 'database',
      priority: 'medium',
      impact: 'Connection timeouts increase error rate to 1.2%',
      recommendation: 'Increase connection pool from 20 to 50. Monitor and adjust based on concurrent users.',
      estimatedImprovement: '80% reduction in timeouts',
    },
    {
      id: 'I005',
      title: 'Enable GZIP Compression',
      description: 'Response payloads are not compressed',
      category: 'api',
      priority: 'medium',
      impact: 'Large JSON responses (>100KB) affecting mobile clients',
      recommendation: 'Enable GZIP compression at reverse proxy level for responses >1KB.',
      estimatedImprovement: '70% bandwidth reduction',
    },
    {
      id: 'I006',
      title: 'CDN for Static Assets',
      description: 'Static assets served from origin server',
      category: 'infrastructure',
      priority: 'medium',
      impact: 'Image and CSS files add 200ms to page load time',
      recommendation: 'Migrate static assets to CloudFront CDN with edge caching.',
      estimatedImprovement: '50% faster asset delivery',
    },
    {
      id: 'I007',
      title: 'Async Processing for Heavy Tasks',
      description: 'Payment processing blocks API response',
      category: 'api',
      priority: 'low',
      impact: 'P95 response time for payment endpoint is 1900ms',
      recommendation: 'Move payment gateway calls to async queue (RabbitMQ/SQS). Return 202 Accepted immediately.',
      estimatedImprovement: '85% faster API response',
    },
    {
      id: 'I008',
      title: 'Database Read Replicas',
      description: 'Read-heavy queries impacting write performance',
      category: 'database',
      priority: 'low',
      impact: 'Primary database CPU at 75% during load test',
      recommendation: 'Setup read replicas for reporting and search queries. Route read traffic appropriately.',
      estimatedImprovement: '40% reduction in primary DB load',
    },
  ];

  // Helper functions for colors/icons
  const categoryColor = {
    caching: 'background:#F2C94C;color:#111;',
    database: 'background:#2F80ED;color:#fff;',
    api: 'background:#27AE60;color:#fff;',
    infrastructure: 'background:#9B51E0;color:#fff;',
  };

  const priorityBorder = {
    high: 'border-left:4px solid #EB5757;',
    medium: 'border-left:4px solid #F2C94C;',
    low: 'border-left:4px solid #27AE60;',
  };

  const priorityIcon = {
    high: '⚠️',
    medium: '⏱️',
    low: '✅',
  };

  const categoryIcon = {
    caching: '⚡',
    database: '🗄️',
    api: '⚙️',
    infrastructure: '🏗️',
  };

  const categoryStats = {
    caching: insights.filter(i => i.category === 'caching').length,
    database: insights.filter(i => i.category === 'database').length,
    api: insights.filter(i => i.category === 'api').length,
    infrastructure: insights.filter(i => i.category === 'infrastructure').length,
  };

  // Render HTML
  container.innerHTML = `
    <div style="margin-bottom:20px;">
      <h1 style="margin:0;color:#111;">AI-Powered Insights</h1>
      <p style="margin:0;color:#555;">Automated performance recommendations based on test results</p>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:15px;margin-bottom:20px;">
      <div style="border:1px solid #ddd;padding:15px;border-radius:6px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <p style="margin:0;color:#777;">Total Insights</p>
          <p style="margin:0;font-weight:bold;">${insights.length}</p>
        </div>
        <div style="font-size:24px;">💡</div>
      </div>
      <div style="border:1px solid #ddd;padding:15px;border-radius:6px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <p style="margin:0;color:#777;">High Priority</p>
          <p style="margin:0;font-weight:bold;">${insights.filter(i => i.priority==='high').length}</p>
        </div>
        <div style="font-size:24px;">⚠️</div>
      </div>
      <div style="border:1px solid #ddd;padding:15px;border-radius:6px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <p style="margin:0;color:#777;">DB Optimizations</p>
          <p style="margin:0;font-weight:bold;">${categoryStats.database}</p>
        </div>
        <div style="font-size:24px;">🗄️</div>
      </div>
      <div style="border:1px solid #ddd;padding:15px;border-radius:6px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <p style="margin:0;color:#777;">API Tuning</p>
          <p style="margin:0;font-weight:bold;">${categoryStats.api}</p>
        </div>
        <div style="font-size:24px;">⚙️</div>
      </div>
    </div>

    <div style="margin-bottom:20px;">
      ${insights.map(i => `
        <div style="border:1px solid #ddd;border-radius:6px;padding:15px;margin-bottom:15px;${priorityBorder[i.priority]}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="padding:5px;border-radius:4px;${categoryColor[i.category]}">${categoryIcon[i.category]}</div>
              <div>
                <strong>${i.title}</strong> ${priorityIcon[i.priority]}
                <p style="margin:0;color:#555;">${i.description}</p>
              </div>
            </div>
            <div style="padding:2px 6px;border-radius:4px;${categoryColor[i.category]}">${i.category.charAt(0).toUpperCase()+i.category.slice(1)}</div>
          </div>
          <div style="margin-bottom:5px;"><strong>Impact:</strong> ${i.impact}</div>
          <div style="margin-bottom:5px;"><strong>Recommendation:</strong> ${i.recommendation}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="color:#27AE60;">⬆️ ${i.estimatedImprovement}</span>
            <div>
              <button style="padding:4px 8px;margin-right:5px;border:1px solid #ddd;border-radius:4px;cursor:pointer;">View Details</button>
              <button style="padding:4px 8px;background:#27AE60;color:#fff;border:none;border-radius:4px;cursor:pointer;">Implement</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
