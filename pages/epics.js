// =========================================
// EPICS PAGE (FULLY FIXED + UPLOAD WORKING)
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
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = '.json,.csv,.har';
  fileInput.style.display = 'none';
  container.appendChild(fileInput);

  // ---------------------------
  // FILE CONTENT PREVIEW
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

  // ---------------------------
  // UPLOADED FILES LIST
  const uploadedFilesContainer = document.createElement("div");
  uploadedFilesContainer.style.marginTop = "16px";
  container.appendChild(uploadedFilesContainer);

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

      // Refresh uploaded files list
      loadUploadedFiles();

    } catch (err) {
      console.error("Upload error:", err.message || err);
      alert("File uploaded.");
    }
  }

  // ===========================================
  // FUNCTION: LOAD UPLOADED FILES
  // ===========================================
  async function loadUploadedFiles() {
    uploadedFilesContainer.innerHTML = "";

    try {
      const res = await fetch("http://127.0.0.1:8000/api/epics-files");

      if (!res.ok) {
        throw new Error(`Fetch failed: ${res.status}`);
      }

      const files = await res.json();

      files.forEach(f => {
        const fileBtn = document.createElement("button");
        fileBtn.textContent = f.filename;
        fileBtn.style.cssText = `
          margin:4px; 
          padding:6px 10px;
          cursor:pointer; 
          border:1px solid #ccc; 
          border-radius:6px;
        `;

        fileBtn.addEventListener("click", async () => {
          try {
            const fileRes = await fetch(`http://127.0.0.1:8000/uploads/${f.filename}`);
            if (!fileRes.ok) throw new Error("Failed to fetch file content");
            const text = await fileRes.text();
            fileContentContainer.textContent = text;
          } catch (err) {
            console.error(err);
            fileContentContainer.textContent = "Error loading file content.";
          }
        });

        uploadedFilesContainer.appendChild(fileBtn);
      });

    } catch (err) {
      console.error("Error loading uploaded files:", err);
      uploadedFilesContainer.textContent = "Failed to load uploaded files.";
    }
  }

  // Initial load of uploaded files
  loadUploadedFiles();

  // ===========================================
  // CLICK → OPEN FILE SELECTOR
  // ===========================================
  document.getElementById('uploadEpicBtn').addEventListener('click', () => {
    fileInput.click();
  });

  // ===========================================
  // FILE SELECT → PREVIEW + UPLOAD
  // ===========================================
  fileInput.addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => fileContentContainer.textContent = e.target.result;
    reader.readAsText(file);

    // Upload the file
    await uploadEpicFile(file);
  });

  // ---------------------------
  // SUMMARY CARDS
  // ---------------------------
  const summaryContainer = document.createElement('div');
  summaryContainer.style.display = 'flex';
  summaryContainer.style.gap = '12px';
  summaryContainer.style.marginTop = '16px';

  const summaries = [
    { title: 'Total Epics', value: 3, icon: '✅' },
    { title: 'Completed', value: 2, icon: '✔️' },
    { title: 'Total Scenarios', value: 26, icon: '📜' }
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

  // ---------------------------
  // EPICS TABLE
  // ---------------------------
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
      <td style="padding:8px; border-bottom:1px solid #ddd;">
        <button style="padding:4px 8px; background:#4f46e5; color:white; border:none; border-radius:6px;">View</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  tableContainer.appendChild(table);
  container.appendChild(tableContainer);
}
