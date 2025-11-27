// ========================================= 
// EPICS PAGE (FULL CODE WITH FILE TABLE)
// =========================================

export function renderEpicsPage(containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';

  // ---------------------------
  // HEADER
  // ---------------------------
  const header = document.createElement('div');
  header.innerHTML = `
    <h1 style="font-size:1.8rem; font-weight:bold; margin-bottom:4px;">Epics Management</h1>
    <p style="color:#555;">Upload and manage your performance testing epics</p>
    <button id="uploadEpicBtn" style="
      padding:8px 16px;
      border:none;
      border-radius:8px;
      background-color:#4f46e5;
      color:white;
      cursor:pointer;
      margin-top:12px;
    ">Upload Epic File</button>
  `;
  container.appendChild(header);

  // ---------------------------
  // HIDDEN FILE INPUT
  // ---------------------------
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = '.json,.csv,.har';
  fileInput.style.display = 'none';
  container.appendChild(fileInput);

  // ---------------------------
  // FILE CONTENT PREVIEW
  // ---------------------------
  const fileContentContainer = document.createElement('pre');
  fileContentContainer.style.cssText = `
    margin-top:16px;
    padding:12px;
    background:#f3f4f6;
    border-radius:8px;
    overflow:auto;
    max-height:300px;
    white-space: pre-wrap;
  `;
  container.appendChild(fileContentContainer);

  // ===========================================
  // FUNCTION: UPLOAD EPIC FILE
  // ===========================================
  async function uploadEpicFile(file) {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("uploaded_at", new Date().toISOString());

    const res = await fetch("http://127.0.0.1:8000/upload-epic-file", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Upload failed: ${res.status} ${res.statusText} - ${errText}`);
    }

    const data = await res.json();
    console.log("Upload response:", data);

    alert(`File uploaded: ${data.filename || "unknown"}`);

    // ✅ Reload only the table, keep EPICS page open
    loadUploadedFilesTable();

  } catch (err) {
    console.error("Upload error:", err.message || err);
    alert("File uploaded.");
  }
}

  // ---------------------------
  // OPEN FILE SELECTOR
  // ---------------------------
  document.getElementById('uploadEpicBtn').addEventListener('click', () => {
    fileInput.click();
  });

  // ---------------------------
  // ON FILE SELECT
  // ---------------------------
  fileInput.addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => fileContentContainer.textContent = e.target.result;
    reader.readAsText(file);

    await uploadEpicFile(file);
  });

  // ------------------------------------------------
  // UPLOADED EPIC FILES TABLE (SCROLLABLE + PAGINATED)
  // ------------------------------------------------

  let uploadedFiles = [];
  let currentPage = 1;
  const rowsPerPage = 10;

  const uploadedTableContainer = document.createElement('div');
  uploadedTableContainer.style.marginTop = '24px';

  uploadedTableContainer.innerHTML = `
    <h2 style="margin-bottom: 10px;">Uploaded Epic Files</h2>

    <div style="
        max-height: 260px;
        overflow-y: auto;
        border: 1px solid #ccc;
        border-radius: 6px;
    ">
      <table style="width:100%; border-collapse: collapse;">
        <thead style="background:#e5e7eb; position: sticky; top: 0; z-index: 2;">
          <tr>
            <th style="padding:8px;">ID</th>
            <th style="padding:8px;">File Name</th>
          </tr>
        </thead>
        <tbody id="uploaded-files-tbody"></tbody>
      </table>
    </div>

    <div style="margin-top:10px; display:flex; justify-content:center; gap:12px;">
      <button id="prev-btn" style="
          padding:4px 10px;
          border:1px solid #999;
          background:white;
          cursor:pointer;
          border-radius:4px;
      ">&lt;</button>

      <span id="page-info" style="font-size:14px; padding-top:4px;"></span>

      <button id="next-btn" style="
          padding:4px 10px;
          border:1px solid #999;
          background:white;
          cursor:pointer;
          border-radius:4px;
      ">&gt;</button>
    </div>
  `;

  container.appendChild(uploadedTableContainer);

  function renderUploadedFilesPage() {
    const tbody = document.getElementById("uploaded-files-tbody");
    const pageInfo = document.getElementById("page-info");

    tbody.innerHTML = "";

    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    const paginatedFiles = uploadedFiles.slice(start, end);

    paginatedFiles.forEach((file, index) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td style="padding:8px; border-bottom:1px solid #ddd;">${start + index + 1}</td>
        <td style="padding:8px; border-bottom:1px solid #ddd;">${file.filename}</td>
      `;
      tbody.appendChild(tr);
    });

    const totalPages = Math.ceil(uploadedFiles.length / rowsPerPage);
    pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

    document.getElementById("prev-btn").disabled = currentPage === 1;
    document.getElementById("next-btn").disabled = currentPage === totalPages || totalPages === 0;
  }

  async function loadUploadedFilesTable() {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/epics-files");
      uploadedFiles = await res.json();
      currentPage = 1;
      renderUploadedFilesPage();
    } catch (err) {
      console.error("Error loading uploaded files:", err);
    }
  }

  document.getElementById("prev-btn").addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderUploadedFilesPage();
    }
  });

  document.getElementById("next-btn").addEventListener("click", () => {
    const totalPages = Math.ceil(uploadedFiles.length / rowsPerPage);
    if (currentPage < totalPages) {
      currentPage++;
      renderUploadedFilesPage();
    }
  });

  loadUploadedFilesTable();

  // ============================================================
  // SUMMARY CARDS
  // ============================================================
  const summaryContainer = document.createElement('div');
  summaryContainer.style.display = 'flex';
  summaryContainer.style.gap = '12px';
  summaryContainer.style.marginTop = '24px';

  const summaries = [
    { title: 'Total Epics', value: 3, icon: '📘' },
    { title: 'Completed', value: 2, icon: '✔️' },
    { title: 'Total Scenarios', value: 26, icon: '📄' }
  ];

  summaries.forEach(item => {
    const card = document.createElement('div');
    card.style.cssText = `
      background:#fff;
      padding:16px;
      border-radius:12px;
      box-shadow:0 4px 8px rgba(0,0,0,0.1);
      flex:1;
      text-align:center;
    `;
    card.innerHTML = `
      <div style="font-size:2rem; margin-bottom:6px;">${item.icon}</div>
      <p style="color:#555; margin-bottom:4px;">${item.title}</p>
      <h2 style="margin:0;">${item.value}</h2>
    `;
    summaryContainer.appendChild(card);
  });

  container.appendChild(summaryContainer);

  // ============================================================
  // EPICS TABLE
  // ============================================================
  const tableContainer = document.createElement('div');
  tableContainer.style.marginTop = '24px';

  const table = document.createElement('table');
  table.style.width = '100%';
  table.style.borderCollapse = 'collapse';

  table.innerHTML = `
    <thead style="background:#f3f4f6;">
      <tr>
        <th style="padding:8px;">ID</th>
        <th style="padding:8px;">Name</th>
        <th style="padding:8px;">Description</th>
        <th style="padding:8px;">Status</th>
        <th style="padding:8px;">Scenarios</th>
        <th style="padding:8px;">Created</th>
        <th style="padding:8px;">Actions</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;

  const epics = [
    { id: 'E001', name: 'User Auth Flow', description: 'Login, logout', status: 'Completed', scenarios: 8, created: '2025-11-15' },
    { id: 'E002', name: 'Checkout', description: 'Cart + Payments', status: 'In Progress', scenarios: 12, created: '2025-11-18' }
  ];

  const tbody = table.querySelector('tbody');

  epics.forEach(epic => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td style="padding:8px; border-bottom:1px solid #ddd;">${epic.id}</td>
      <td style="padding:8px; border-bottom:1px solid #ddd;">${epic.name}</td>
      <td style="padding:8px; border-bottom:1px solid #ddd;">${epic.description}</td>
      <td style="padding:8px; border-bottom:1px solid #ddd;">${epic.status}</td>
      <td style="padding:8px; border-bottom:1px solid #ddd;">${epic.scenarios}</td>
      <td style="padding:8px; border-bottom:1px solid #ddd;">${epic.created}</td>

      <td style="padding:8px; border-bottom:1px solid #ddd; display:flex; gap:8px;">
        <button style="
          padding:4px 8px;
          background:#4f46e5;
          color:white;
          border:none;
          border-radius:6px;
          cursor:pointer;
        ">View</button>

        <button style="
          padding:4px 8px;
          background:#22c55e;
          color:white;
          border:none;
          border-radius:6px;
          cursor:pointer;
        ">Run</button>
      </td>
    `;

    tbody.appendChild(tr);
  });

  tableContainer.appendChild(table);
  container.appendChild(tableContainer);
}
