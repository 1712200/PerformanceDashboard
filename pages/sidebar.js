// -------------------------------------
// SIDEBAR COMPONENT (HTML + CSS + JS)
// -------------------------------------

export function renderSidebar(isDarkMode = false) {
  const sidebar = document.querySelector(".sidebar");
  if (!sidebar) {
    console.error("❌ No .sidebar element found in DOM");
    return;
  }

  // -------------------------------------
  // INJECT CSS (Automatically added once)
  // -------------------------------------
  if (!document.getElementById("sidebar-styles")) {
    const css = `
      .sidebar {
        position: fixed;
        top: 60px;
        left: 0;
        width: 200px;
        height: calc(100% - 60px);
        background: #ffffffe5;
        color: #050505ff;
        padding-top: 1rem;
        transition: width 0.3s ease, left 0.3s;
        overflow-y: auto;
        z-index: 100;
      }

      .sidebar.collapsed {
        width: 60px;
      }

      .collapse-btn {
        position: absolute;
        top: 10px;
        right: -18px;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: none;
        cursor: pointer;
        background: #444;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: 0.3s;
      }

      .icon-small {
        width: 18px;
        height: 18px;
        stroke: white;
        fill: none;
        stroke-width: 2;
      }

      .menu {
        margin-top: 20px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .menu-item {
        width: 100%;
        background: none;
        color: black;
        border: none;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        text-align: left;
        cursor: pointer;
        transition: background 0.3s;
        font-size: 14px;
      }

      .menu-item:hover {
        background: #9c9a9aff;
      }

      .menu-item.active {
        background: #e0e6e6ff;
      }

      .menu-icon svg {
        width: 20px;
        height: 20px;
        stroke: black;
        fill: none;
        stroke-width: 2;
      }

      .sidebar.collapsed .menu-text {
        display: none;
      }

      .sidebar.collapsed .menu-item {
        justify-content: center;
      }
    `;

    const styleTag = document.createElement("style");
    styleTag.id = "sidebar-styles";
    styleTag.textContent = css;
    document.head.appendChild(styleTag);
  }

  // -------------------------------------
  // SVG ICONS
  // -------------------------------------
  const Icons = {
    chevronLeft: `<svg class="icon-small" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>`,
    chevronRight: `<svg class="icon-small" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>`,
    dashboard: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="11" width="7" height="10"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    epics: `<svg viewBox="0 0 24 24"><path d="M4 5h8"/><path d="M4 12h8"/><path d="M4 19h8"/></svg>`,
    scenarios: `<svg viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/></svg>`,
    execution: `<svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
    results: `<svg viewBox="0 0 24 24"><path d="M3 17v-6"/><path d="M9 17V7"/><path d="M15 17V3"/></svg>`,
    insights: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 2v3"/><path d="M12 19v3"/></svg>`,
    reports: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="14" height="16"/><path d="M8 4v5h10"/></svg>`
  };

  // -------------------------------------
  // BUILD SIDEBAR HTML
  // -------------------------------------
  sidebar.innerHTML = `
    <button id="collapseBtn" class="collapse-btn">${Icons.chevronLeft}</button>

    <nav class="menu"></nav>
  `;

  const menu = sidebar.querySelector(".menu");

  const items = [
    { id: "dashboard", icon: Icons.dashboard, label: "Dashboard" },
    { id: "epics", icon: Icons.epics, label: "Test" },
    { id: "scenarios", icon: Icons.scenarios, label: "Test Cases" },
    { id: "execution", icon: Icons.execution, label: "Test Execution" },
    { id: "results", icon: Icons.results, label: "Results" },
    { id: "insights", icon: Icons.insights, label: "Insights" },
    { id: "reports", icon: Icons.reports, label: "Reports" }
  ];

  items.forEach(item => {
    const btn = document.createElement("button");
    btn.className = "menu-item";
    btn.dataset.page = item.id;

    btn.innerHTML = `
      <span class="menu-icon">${item.icon}</span>
      <span class="menu-text">${item.label}</span>
    `;

    menu.appendChild(btn);
  });

  // -------------------------------------
  // COLLAPSE LOGIC
  // -------------------------------------
  const toggleBtn = document.getElementById("collapseBtn");

  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");

    toggleBtn.innerHTML = sidebar.classList.contains("collapsed")
      ? Icons.chevronRight
      : Icons.chevronLeft;
  });

  // -------------------------------------
  // PAGE SWITCH LOGIC
  // -------------------------------------
  sidebar.querySelectorAll(".menu-item").forEach(btn => {
    btn.addEventListener("click", () => {
      sidebar.querySelectorAll(".menu-item").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      if (typeof showPage === "function") showPage(btn.dataset.page);
    });
  });
}
