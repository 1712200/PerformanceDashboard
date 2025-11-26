// pages/scenarios.js
// Vanilla-JS implementation of ScenariosPage (converted from your React version)

function renderScenariosPage(containerId) {
  const container = document.getElementById(containerId);
  if (!container) {
    console.warn('renderScenariosPage: container not found:', containerId);
    return;
  }
  container.innerHTML = '';

  // ---------- STATE (closure) ----------
  let scenarios = []; // will hold scenario objects
  let epics = []; // { id, name }
  let selectedFilters = { epic: 'all', status: 'all' };
  let searchTerm = '';
  let editingScenario = null;

  // ---------- MOCK / FALLBACK DATA ----------
  const mockEpics = [
    { id: 'E001', name: 'User Authentication Flow' },
    { id: 'E002', name: 'E-Commerce Checkout' },
    { id: 'E003', name: 'Search & Filter APIs' },
  ];

  const mockScenarios = [
    {
      id: 'S001',
      name: 'User Login',
      description: 'Test user authentication with valid credentials',
      epicId: 'E001',
      epicName: 'User Authentication Flow',
      method: 'POST',
      endpoint: '/api/auth/login',
      status: 'active',
      priority: 'high',
      expectedResponse: 200,
      createdAt: '2025-11-15',
      updatedAt: '2025-11-20'
    },
    {
      id: 'S002',
      name: 'Password Reset',
      description: 'Request password reset token',
      epicId: 'E001',
      epicName: 'User Authentication Flow',
      method: 'POST',
      endpoint: '/api/auth/reset-password',
      status: 'active',
      priority: 'medium',
      expectedResponse: 200,
      createdAt: '2025-11-16',
      updatedAt: '2025-11-18'
    },
    {
      id: 'S003',
      name: 'Add to Cart',
      description: 'Add product to shopping cart',
      epicId: 'E002',
      epicName: 'E-Commerce Checkout',
      method: 'POST',
      endpoint: '/api/cart/add',
      status: 'active',
      priority: 'high',
      expectedResponse: 201,
      createdAt: '2025-11-18',
      updatedAt: '2025-11-22'
    },
    {
      id: 'S004',
      name: 'Process Payment',
      description: 'Complete checkout and process payment',
      epicId: 'E002',
      epicName: 'E-Commerce Checkout',
      method: 'POST',
      endpoint: '/api/payment/process',
      status: 'draft',
      priority: 'high',
      expectedResponse: 200,
      createdAt: '2025-11-19',
      updatedAt: '2025-11-21'
    },
    {
      id: 'S005',
      name: 'Search Products',
      description: 'Search for products by keyword',
      epicId: 'E003',
      epicName: 'Search & Filter APIs',
      method: 'GET',
      endpoint: '/api/products/search',
      status: 'active',
      priority: 'medium',
      expectedResponse: 200,
      createdAt: '2025-11-12',
      updatedAt: '2025-11-23'
    }
  ];

  // ---------- UTILS ----------
  function uid(prefix = 'id') {
    return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function formatDate(d) {
    if (!d) return '';
    const dt = new Date(d);
    if (isNaN(dt)) return d;
    return dt.toISOString().split('T')[0];
  }

  function createEl(tag, props = {}, children = []) {
    const el = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
      if (k === 'className') el.className = v;
      else if (k === 'innerHTML') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else el.setAttribute(k, v);
    });
    (children || []).forEach(c => {
      if (typeof c === 'string') el.appendChild(document.createTextNode(c));
      else el.appendChild(c);
    });
    return el;
  }

  function clearChildren(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  // ---------- LAYOUT ELEMENTS ----------
  // Header
  const header = createEl('div', { className: 'sc-header', style: 'display:flex; justify-content:space-between; align-items:center; gap:12px;' });
  const headerLeft = createEl('div', { innerHTML: `<h1 style="margin:0;font-size:1.5rem">Test Scenarios</h1><p style="margin:4px 0 0;color:#666">Create and manage test scenarios for your performance tests</p>` });
  const headerRight = createEl('div', {});

  const newBtn = createEl('button', { className: 'btn-new', text: 'New Scenario' });
  newBtn.style.cssText = 'background:#2F80ED;color:white;padding:8px 12px;border-radius:8px;border:none;cursor:pointer;';
  headerRight.appendChild(newBtn);
  header.appendChild(headerLeft);
  header.appendChild(headerRight);
  container.appendChild(header);

  // Stats cards container
  const statsGrid = createEl('div', { className: 'sc-stats' });
  statsGrid.style.cssText = 'display:grid; grid-template-columns:repeat(4,1fr); gap:12px; margin-top:14px;';

  const statCards = {
    total: createEl('div', { className: 'card' }),
    active: createEl('div', { className: 'card' }),
    draft: createEl('div', { className: 'card' }),
    highPriority: createEl('div', { className: 'card' }),
  };

  Object.values(statCards).forEach(c => {
    c.style.cssText = 'background:#fff;padding:12px;border-radius:10px;box-shadow:0 4px 10px rgba(0,0,0,0.04);';
    statsGrid.appendChild(c);
  });

  container.appendChild(statsGrid);

  // Filters / search area
  const filterCard = createEl('div', { className: 'card filter-card' });
  filterCard.style.cssText = 'background:#fff;padding:12px;border-radius:10px; margin-top:14px;';

  const filterRow = createEl('div', { style: 'display:flex; gap:12px; align-items:center; flex-wrap:wrap;' });

  const searchInput = createEl('input', { type: 'search', placeholder: 'Search scenarios...' });
  searchInput.style.cssText = 'padding:8px 12px;border-radius:8px;border:1px solid #e5e7eb;flex:1;min-width:180px;';

  const epicSelect = createEl('select');
  epicSelect.style.cssText = 'padding:8px;border-radius:8px;border:1px solid #e5e7eb;';
  const statusSelect = createEl('select');
  statusSelect.style.cssText = 'padding:8px;border-radius:8px;border:1px solid #e5e7eb;';

  const refreshBtn = createEl('button', { text: 'Refresh' });
  refreshBtn.style.cssText = 'padding:8px 10px;border-radius:8px;border:1px solid #e5e7eb;background:transparent;cursor:pointer;';

  filterRow.appendChild(searchInput);
  filterRow.appendChild(epicSelect);
  filterRow.appendChild(statusSelect);
  filterRow.appendChild(refreshBtn);
  filterCard.appendChild(filterRow);
  container.appendChild(filterCard);

  // Table card
  const tableCard = createEl('div', { className: 'card table-card' });
  tableCard.style.cssText = 'background:#fff;padding:12px;border-radius:10px;margin-top:14px;';

  const tableTitleRow = createEl('div', { style: 'display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;' });
  const tableTitle = createEl('div', { innerHTML: `<strong>All Scenarios</strong> <span id="countBadge" style="color:#666;margin-left:6px"></span>` });
  tableTitleRow.appendChild(tableTitle);
  tableCard.appendChild(tableTitleRow);

  const tableWrapper = createEl('div', { style: 'overflow:auto' });
  const tableEl = createEl('table');
  tableEl.style.cssText = 'width:100%;border-collapse:collapse;font-size:0.95rem;';

  tableEl.innerHTML = `
    <thead style="background:#f7fafc;">
      <tr>
        <th style="text-align:left;padding:10px;border-bottom:1px solid #eee;min-width:80px">ID</th>
        <th style="text-align:left;padding:10px;border-bottom:1px solid #eee;min-width:200px">Name & Description</th>
        <th style="text-align:left;padding:10px;border-bottom:1px solid #eee;min-width:160px">Epic</th>
        <th style="text-align:left;padding:10px;border-bottom:1px solid #eee;min-width:80px">Method</th>
        <th style="text-align:left;padding:10px;border-bottom:1px solid #eee;min-width:180px">Endpoint</th>
        <th style="text-align:left;padding:10px;border-bottom:1px solid #eee;min-width:100px">Status</th>
        <th style="text-align:left;padding:10px;border-bottom:1px solid #eee;min-width:100px">Priority</th>
        <th style="text-align:left;padding:10px;border-bottom:1px solid #eee;min-width:80px">Expected</th>
        <th style="text-align:center;padding:10px;border-bottom:1px solid #eee;min-width:120px">Actions</th>
      </tr>
    </thead>
    <tbody id="scenariosTbody"></tbody>
  `;

  tableWrapper.appendChild(tableEl);
  tableCard.appendChild(tableWrapper);
  container.appendChild(tableCard);

  // Modal container (for create/edit)
  const modalRoot = createEl('div', { id: 'scenarioModalRoot' });
  container.appendChild(modalRoot);

  // ---------- RENDER HELPERS ----------

  function renderStats() {
    const total = scenarios.length;
    const active = scenarios.filter(s => s.status === 'active').length;
    const draft = scenarios.filter(s => s.status === 'draft').length;
    const highPriority = scenarios.filter(s => s.priority === 'high').length;

    statCards.total.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center">
      <div><div style="color:#666">Total Scenarios</div><div style="font-size:1.2rem">${total}</div></div>
      <div style="font-size:1.6rem">📄</div>
    </div>`;

    statCards.active.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center">
      <div><div style="color:#666">Active</div><div style="font-size:1.2rem">${active}</div></div>
      <div style="font-size:1.6rem">✅</div>
    </div>`;

    statCards.draft.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center">
      <div><div style="color:#666">Draft</div><div style="font-size:1.2rem">${draft}</div></div>
      <div style="font-size:1.6rem">🕒</div>
    </div>`;

    statCards.highPriority.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center">
      <div><div style="color:#666">High Priority</div><div style="font-size:1.2rem">${highPriority}</div></div>
      <div style="font-size:1.6rem">❗</div>
    </div>`;
  }

  function populateEpicSelect() {
    clearChildren(epicSelect);
    const allOption = createEl('option', { value: 'all', innerHTML: 'All Epics' });
    epicSelect.appendChild(allOption);
    epics.forEach(e => {
      const opt = createEl('option', { value: e.id, innerHTML: e.name });
      epicSelect.appendChild(opt);
    });
    epicSelect.value = selectedFilters.epic;
  }

  function populateStatusSelect() {
    clearChildren(statusSelect);
    const opts = [
      { v: 'all', t: 'All Status' },
      { v: 'active', t: 'Active' },
      { v: 'draft', t: 'Draft' },
      { v: 'archived', t: 'Archived' }
    ];
    opts.forEach(o => {
      const opt = createEl('option', { value: o.v, innerHTML: o.t });
      statusSelect.appendChild(opt);
    });
    statusSelect.value = selectedFilters.status;
  }

  function getMethodBadge(method) {
    const bg = (method === 'GET') ? '#2F80ED' :
               (method === 'POST') ? '#27AE60' :
               (method === 'PUT') ? '#F2C94C' :
               (method === 'DELETE') ? '#E53E3E' : '#7C3AED';
    return `<span style="display:inline-block;padding:4px 8px;border-radius:6px;color:white;background:${bg};font-weight:600;font-size:0.8rem">${method}</span>`;
  }

  function getStatusBadge(status) {
    const map = {
      active: { bg: '#27AE60', txt: 'Active' },
      draft: { bg: '#a0a0a0', txt: 'Draft' },
      archived: { bg: '#6b7280', txt: 'Archived' },
    };
    const s = map[status] || { bg: '#6b7280', txt: String(status).toUpperCase() };
    return `<span style="display:inline-block;padding:4px 8px;border-radius:8px;color:white;background:${s.bg};font-weight:600;font-size:0.8rem">${s.txt}</span>`;
  }

  function getPriorityBadge(priority) {
    const map = {
      high: { bg: '#E53E3E', txt: 'HIGH' },
      medium: { bg: '#F2C94C', txt: 'MEDIUM', color: '#111' },
      low: { bg: '#9CA3AF', txt: 'LOW' }
    };
    const p = map[priority] || map.low;
    const color = p.color ? `color:${p.color};` : '';
    return `<span style="display:inline-block;padding:4px 8px;border-radius:8px;${color}background:${p.bg};font-weight:600;font-size:0.8rem">${p.txt}</span>`;
  }

  function renderTable() {
    const tbody = tableEl.querySelector('#scenariosTbody');
    clearChildren(tbody);

    // filter + search
    const filtered = scenarios.filter(s => {
      const matchesSearch = (!searchTerm) ||
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.endpoint.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesEpic = (selectedFilters.epic === 'all') || (s.epicId === selectedFilters.epic);
      const matchesStatus = (selectedFilters.status === 'all') || (s.status === selectedFilters.status);
      return matchesSearch && matchesEpic && matchesStatus;
    });

    // update count
    const countBadge = tableCard.querySelector('#countBadge');
    if (countBadge) countBadge.textContent = `(${filtered.length})`;

    if (filtered.length === 0) {
      const tr = createEl('tr');
      tr.innerHTML = `<td colspan="9" style="padding:20px;text-align:center;color:#777">No scenarios found.</td>`;
      tbody.appendChild(tr);
      return;
    }

    filtered.forEach(s => {
      const tr = createEl('tr');
      tr.style.cssText = 'border-bottom:1px solid #f1f5f9;';

      tr.innerHTML = `
        <td style="padding:10px;vertical-align:top">${s.id}</td>
        <td style="padding:10px;vertical-align:top;max-width:320px">
          <div style="font-weight:600;margin-bottom:6px">${escapeHtml(s.name)}</div>
          <div style="color:#666;font-size:0.9rem">${escapeHtml(s.description)}</div>
        </td>
        <td style="padding:10px;vertical-align:top;color:#444">${escapeHtml(s.epicName || '')}</td>
        <td style="padding:10px;vertical-align:top">${getMethodBadge(s.method)}</td>
        <td style="padding:10px;vertical-align:top;font-family:monospace;color:#555">${escapeHtml(s.endpoint)}</td>
        <td style="padding:10px;vertical-align:top">${getStatusBadge(s.status)}</td>
        <td style="padding:10px;vertical-align:top">${getPriorityBadge(s.priority)}</td>
        <td style="padding:10px;vertical-align:top">${s.expectedResponse}</td>
        <td style="padding:10px;vertical-align:top;text-align:center">
          <div style="display:flex;gap:8px;justify-content:center">
            <button data-action="edit" data-id="${s.id}" style="padding:6px;border-radius:8px;border:1px solid #e5e7eb;background:transparent;cursor:pointer">Edit</button>
            <button data-action="delete" data-id="${s.id}" style="padding:6px;border-radius:8px;border:1px solid #f5c6cb;background:transparent;color:#b91c1c;cursor:pointer">Delete</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  // ---------- EVENTS / ACTIONS ----------
  function bindTableActions() {
    tableEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const id = btn.getAttribute('data-id');
      const action = btn.getAttribute('data-action');
      if (action === 'edit') {
        const sc = scenarios.find(s => s.id === id);
        if (sc) openEditModal(sc);
      } else if (action === 'delete') {
        handleDelete(id);
      }
    });
  }

  function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this scenario?')) return;
    scenarios = scenarios.filter(s => s.id !== id);
    renderAll();
  }

  // ---------- MODAL (create/edit) ----------
  function openCreateModal() {
    editingScenario = null;
    openModal(buildModalContent());
  }

  function openEditModal(scenario) {
    editingScenario = scenario;
    openModal(buildModalContent(scenario));
  }

  function openModal(contentEl) {
    clearChildren(modalRoot);
    const backdrop = createEl('div', { className: 'modal-backdrop' });
    backdrop.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;z-index:9999;padding:12px;';
    const dialog = createEl('div');
    dialog.style.cssText = 'background:white;width:100%;max-width:780px;border-radius:10px;padding:16px;max-height:90vh;overflow:auto;';

    dialog.appendChild(contentEl);
    backdrop.appendChild(dialog);
    modalRoot.appendChild(backdrop);

    // close when clicking outside dialog
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) closeModal();
    });
  }

  function closeModal() {
    clearChildren(modalRoot);
    editingScenario = null;
  }

  function buildModalContent(scenario = null) {
    // scenario = null => create
    const isEdit = !!scenario;
    const title = isEdit ? 'Edit Scenario' : 'Create New Scenario';
    const form = createEl('div', {});

    form.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="margin:0">${title}</h3>
        <button id="modalCloseBtn" style="background:transparent;border:none;font-size:18px;cursor:pointer">✕</button>
      </div>
    `;

    const fields = createEl('div', {});

    // name
    const nameRow = createEl('div', { style: 'margin-bottom:10px' });
    const nameLabel = createEl('label', { innerHTML: 'Scenario Name *' });
    const nameInput = createEl('input', { type: 'text' });
    nameInput.style.cssText = 'width:100%;padding:8px;border:1px solid #e5e7eb;border-radius:8px;';
    nameRow.appendChild(nameLabel);
    nameRow.appendChild(nameInput);
    fields.appendChild(nameRow);

    // description
    const descRow = createEl('div', { style: 'margin-bottom:10px' });
    const descLabel = createEl('label', { innerHTML: 'Description' });
    const descInput = createEl('textarea');
    descInput.style.cssText = 'width:100%;padding:8px;border:1px solid #e5e7eb;border-radius:8px;min-height:80px;';
    descRow.appendChild(descLabel);
    descRow.appendChild(descInput);
    fields.appendChild(descRow);

    // epic + method row
    const row1 = createEl('div', { style: 'display:flex;gap:10px;margin-bottom:10px;flex-wrap:wrap' });
    const epicCol = createEl('div', { style: 'flex:1;min-width:180px' });
    const epicLabel = createEl('label', { innerHTML: 'Epic *' });
    const epicSel = createEl('select');
    epicSel.style.cssText = 'width:100%;padding:8px;border:1px solid #e5e7eb;border-radius:8px;';
    epicCol.appendChild(epicLabel);
    epicCol.appendChild(epicSel);

    const methodCol = createEl('div', { style: 'width:140px' });
    const methodLabel = createEl('label', { innerHTML: 'Method *' });
    const methodSel = createEl('select');
    methodSel.style.cssText = 'width:100%;padding:8px;border:1px solid #e5e7eb;border-radius:8px;';
    methodCol.appendChild(methodLabel);
    methodCol.appendChild(methodSel);

    row1.appendChild(epicCol);
    row1.appendChild(methodCol);
    fields.appendChild(row1);

    // endpoint
    const endpointRow = createEl('div', { style: 'margin-bottom:10px' });
    const endpointLabel = createEl('label', { innerHTML: 'API Endpoint *' });
    const endpointInput = createEl('input', { type: 'text' });
    endpointInput.style.cssText = 'width:100%;padding:8px;border:1px solid #e5e7eb;border-radius:8px;';
    endpointRow.appendChild(endpointLabel);
    endpointRow.appendChild(endpointInput);
    fields.appendChild(endpointRow);

    // status + priority + expected
    const row2 = createEl('div', { style: 'display:flex;gap:10px;margin-bottom:10px;flex-wrap:wrap' });
    const statusCol = createEl('div', { style: 'min-width:140px' });
    const statusLabel = createEl('label', { innerHTML: 'Status' });
    const statusSel = createEl('select');
    statusSel.style.cssText = 'width:100%;padding:8px;border:1px solid #e5e7eb;border-radius:8px;';
    statusCol.appendChild(statusLabel);
    statusCol.appendChild(statusSel);

    const priorityCol = createEl('div', { style: 'min-width:140px' });
    const priorityLabel = createEl('label', { innerHTML: 'Priority' });
    const prioritySel = createEl('select');
    prioritySel.style.cssText = 'width:100%;padding:8px;border:1px solid #e5e7eb;border-radius:8px;';
    priorityCol.appendChild(priorityLabel);
    priorityCol.appendChild(prioritySel);

    const expectedCol = createEl('div', { style: 'min-width:120px;flex:1' });
    const expectedLabel = createEl('label', { innerHTML: 'Expected Status' });
    const expectedInput = createEl('input', { type: 'number' });
    expectedInput.style.cssText = 'width:100%;padding:8px;border:1px solid #e5e7eb;border-radius:8px;';
    expectedCol.appendChild(expectedLabel);
    expectedCol.appendChild(expectedInput);

    row2.appendChild(statusCol);
    row2.appendChild(priorityCol);
    row2.appendChild(expectedCol);
    fields.appendChild(row2);

    // footer buttons
    const footerRow = createEl('div', { style: 'display:flex;justify-content:flex-end;gap:8px;margin-top:8px' });
    const cancelBtn = createEl('button', { text: 'Cancel' });
    cancelBtn.style.cssText = 'padding:8px 12px;border-radius:8px;border:1px solid #e5e7eb;background:transparent;cursor:pointer;';
    const saveBtn = createEl('button', { text: isEdit ? 'Update' : 'Create' });
    saveBtn.style.cssText = 'padding:8px 12px;border-radius:8px;border:none;background:#2F80ED;color:white;cursor:pointer;';
    footerRow.appendChild(cancelBtn);
    footerRow.appendChild(saveBtn);

    form.appendChild(fields);
    form.appendChild(footerRow);

    // populate selects
    // epicSel
    clearChildren(epicSel);
    const allOpt = createEl('option', { value: '', innerHTML: 'Select epic' });
    epicSel.appendChild(allOpt);
    epics.forEach(ep => {
      epicSel.appendChild(createEl('option', { value: ep.id, innerHTML: ep.name }));
    });

    // methodSel options
    ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'].forEach(m => {
      methodSel.appendChild(createEl('option', { value: m, innerHTML: m }));
    });

    ['draft', 'active', 'archived'].forEach(st => {
      statusSel.appendChild(createEl('option', { value: st, innerHTML: st }));
    });

    ['low', 'medium', 'high'].forEach(p => {
      prioritySel.appendChild(createEl('option', { value: p, innerHTML: p }));
    });

    // if editing, populate
    if (isEdit && scenario) {
      nameInput.value = scenario.name || '';
      descInput.value = scenario.description || '';
      epicSel.value = scenario.epicId || '';
      methodSel.value = scenario.method || 'GET';
      endpointInput.value = scenario.endpoint || '';
      statusSel.value = scenario.status || 'draft';
      prioritySel.value = scenario.priority || 'medium';
      expectedInput.value = scenario.expectedResponse || 200;
    } else {
      // defaults
      nameInput.value = '';
      descInput.value = '';
      epicSel.value = '';
      methodSel.value = 'GET';
      endpointInput.value = '';
      statusSel.value = 'draft';
      prioritySel.value = 'medium';
      expectedInput.value = 200;
    }

    // handlers
    cancelBtn.addEventListener('click', () => closeModal());
    saveBtn.addEventListener('click', () => {
      const payload = {
        name: nameInput.value.trim(),
        description: descInput.value.trim(),
        epicId: epicSel.value,
        epicName: (epics.find(e => e.id === epicSel.value) || {}).name || '',
        method: methodSel.value,
        endpoint: endpointInput.value.trim(),
        status: statusSel.value,
        priority: prioritySel.value,
        expectedResponse: parseInt(expectedInput.value) || 200,
      };

      // validation
      if (!payload.name || !payload.epicId || !payload.endpoint) {
        alert('Please provide name, epic and endpoint.');
        return;
      }

      if (isEdit && scenario) {
        // update in-memory (replace with API call if available)
        scenarios = scenarios.map(s => s.id === scenario.id ? { ...s, ...payload, updatedAt: formatDate(new Date()) } : s);
      } else {
        const newScenario = {
          id: `S${String(scenarios.length + 1).padStart(3, '0')}`,
          ...payload,
          createdAt: formatDate(new Date()),
          updatedAt: formatDate(new Date()),
        };
        scenarios.push(newScenario);
      }

      renderAll();
      closeModal();
    });

    document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);

    return form;
  }

  // ---------- POPULATE / INITIALIZE DATA ----------
  function loadInitialData() {
    // Try to fetch data from API endpoints if you have one.
    // For now we fallback to mock data.

    // Example placeholder where you would call API:
    // apiClient.get(API_ENDPOINTS.SCENARIOS.LIST).then(...)

    epics = mockEpics.slice();
    scenarios = mockScenarios.slice();

    selectedFilters.epic = 'all';
    selectedFilters.status = 'all';
    searchTerm = '';

    populateEpicSelect();
    populateStatusSelect();
    renderAll();
  }

  // ---------- RENDER ALL ----------
  function renderAll() {
    renderStats();
    populateEpicSelect();
    populateStatusSelect();
    renderTable();
  }

  // ---------- BIND UI EVENTS ----------
  newBtn.addEventListener('click', openCreateModal);
  refreshBtn.addEventListener('click', () => {
    loadInitialData();
    alert('Refreshed data (mock).');
  });

  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value.trim();
    renderTable();
  });

  epicSelect.addEventListener('change', (e) => {
    selectedFilters.epic = e.target.value;
    renderTable();
  });

  statusSelect.addEventListener('change', (e) => {
    selectedFilters.status = e.target.value;
    renderTable();
  });

  bindTableActions();

  // initial load
  loadInitialData();

  // ---------- helpers ----------
  function escapeHtml(str) {
    if (!str && str !== 0) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // expose nothing — we only render into container
}

export { renderScenariosPage };
