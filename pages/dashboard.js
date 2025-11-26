// dashboard.js

function renderDashboardPage(containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  container.style.padding = "20px";

  // -----------------------------
  // TOP STATS DATA
  // -----------------------------
  const stats = [
    { title: "Total Epics", value: "24", color: "#2F80ED", icon: "📘" },
    { title: "Scenarios Generated", value: "156", color: "#27AE60", icon: "📄" },
    { title: "Tests Executed", value: "1,234", color: "#F2C94C", icon: "▶️" },
    { title: "Insights Available", value: "47", color: "#EB5757", icon: "💡" },
  ];

  // -----------------------------
  // STATS CARDS
  // -----------------------------
  const statsGrid = document.createElement("div");
  statsGrid.style.display = "grid";
  statsGrid.style.gridTemplateColumns = "repeat(auto-fit, minmax(240px, 1fr))";
  statsGrid.style.gap = "16px";

  stats.forEach(stat => {
    const card = document.createElement("div");
    card.style.cssText = `
      background:white;
      border-radius:12px;
      padding:16px;
      box-shadow:0 3px 8px rgba(0,0,0,0.1);
      cursor:pointer;
      transition:0.2s;
    `;
    card.addEventListener("mouseenter", () => {
      card.style.boxShadow = "0 6px 14px rgba(0,0,0,0.18)";
    });
    card.addEventListener("mouseleave", () => {
      card.style.boxShadow = "0 3px 8px rgba(0,0,0,0.1)";
    });

    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <p style="color:#555; font-size:1rem;">${stat.title}</p>
        <div style="
          background:${stat.color};
          padding:8px;
          border-radius:8px;
          color:white;
          font-size:1.2rem;
        ">${stat.icon}</div>
      </div>
      <h2 style="margin-top:12px; font-size:1.6rem; color:#222;">${stat.value}</h2>
    `;
    statsGrid.appendChild(card);
  });

  container.appendChild(statsGrid);

  // -----------------------------
  // WORKFLOW PROGRESS
  // -----------------------------
  const workflowSteps = [
    "Epics",
    "Scenarios",
    "Scripts",
    "Execution",
    "Analysis",
    "Insights",
    "Reports",
  ];

  const workflowCard = document.createElement("div");
  workflowCard.style.cssText = `
    background:white;
    margin-top:24px;
    padding:20px;
    border-radius:12px;
    box-shadow:0 3px 8px rgba(0,0,0,0.1);
  `;

  const wfTitle = document.createElement("h2");
  wfTitle.innerText = "Workflow Progress";
  wfTitle.style.marginBottom = "16px";
  workflowCard.appendChild(wfTitle);

  const wfRow = document.createElement("div");
  wfRow.style.display = "flex";
  wfRow.style.flexWrap = "wrap";
  wfRow.style.alignItems = "center";
  wfRow.style.justifyContent = "space-between";

  workflowSteps.forEach((step, index) => {
    const stepBox = document.createElement("div");
    stepBox.style.textAlign = "center";

    const circle = document.createElement("div");
    circle.innerText = index + 1;
    circle.style.cssText = `
      width:48px;
      height:48px;
      border-radius:50%;
      display:flex;
      align-items:center;
      justify-content:center;
      margin:auto;
      font-size:1.2rem;
      color:white;
      background:${index <= 4 ? "#2F80ED" : "#ccc"};
    `;

    const text = document.createElement("p");
    text.innerText = step;
    text.style.marginTop = "6px";
    text.style.color = index <= 4 ? "#2F80ED" : "#777";

    stepBox.appendChild(circle);
    stepBox.appendChild(text);
    wfRow.appendChild(stepBox);

    // Arrow
    if (index < workflowSteps.length - 1) {
      const arrow = document.createElement("span");
      arrow.innerHTML = "➡️";
      arrow.style.margin = "0 10px";
      wfRow.appendChild(arrow);
    }
  });

  workflowCard.appendChild(wfRow);

  // Progress Bar
  const progressBar = document.createElement("div");
  progressBar.style.cssText = `
    margin-top:24px;
    width:100%;
    height:10px;
    background:#ddd;
    border-radius:10px;
    overflow:hidden;
  `;

  const progressFill = document.createElement("div");
  progressFill.style.cssText = `
    height:100%;
    width:65%;
    background:#2F80ED;
    transition:0.5s;
  `;

  progressBar.appendChild(progressFill);
  workflowCard.appendChild(progressBar);
  container.appendChild(workflowCard);

  // -----------------------------
  // RECENT TEST RUNS + LATEST INSIGHTS
  // -----------------------------
  const bottomGrid = document.createElement("div");
  bottomGrid.style.display = "grid";
  bottomGrid.style.gridTemplateColumns = "repeat(auto-fit, minmax(320px, 1fr))";
  bottomGrid.style.gap = "16px";
  bottomGrid.style.marginTop = "24px";

  // Recent Test Runs
  const recentCard = document.createElement("div");
  recentCard.style.cssText = `
    background:white;
    padding:20px;
    border-radius:12px;
    box-shadow:0 3px 8px rgba(0,0,0,0.1);
  `;
  recentCard.innerHTML = `
    <h2 style="margin-bottom:16px;">Recent Test Runs</h2>
  `;

  const recentTests = [
    { name: "Login API Load Test", status: "Passed", time: "2 hours ago" },
    { name: "Checkout Flow Stress Test", status: "Failed", time: "5 hours ago" },
    { name: "Search API Performance", status: "Passed", time: "1 day ago" },
    { name: "Payment Gateway Load", status: "Passed", time: "2 days ago" },
  ];

  recentTests.forEach(t => {
    const row = document.createElement("div");
    row.style.cssText = `
      background:#f7f7f7;
      padding:12px;
      border-radius:8px;
      margin-bottom:10px;
      display:flex;
      justify-content:space-between;
    `;

    row.innerHTML = `
      <div>
        <p style="font-weight:bold; color:#222;">${t.name}</p>
        <p style="color:#777;">${t.time}</p>
      </div>
      <span style="
        padding:4px 10px;
        border-radius:12px;
        color:white;
        background:${t.status === "Passed" ? "#27AE60" : "#EB5757"};
        height:fit-content;
      ">${t.status}</span>
    `;

    recentCard.appendChild(row);
  });

  bottomGrid.appendChild(recentCard);

  // Latest Insights
  const insightsCard = document.createElement("div");
  insightsCard.style.cssText = recentCard.style.cssText;
  insightsCard.innerHTML = `<h2 style="margin-bottom:16px;">Latest Insights</h2>`;

  const insights = [
    { title: "Database Query Optimization", tag: "DB Optimization", severity: "high" },
    { title: "Enable Response Caching", tag: "Caching", severity: "medium" },
    { title: "API Rate Limiting Needed", tag: "API Tuning", severity: "high" },
    { title: "Connection Pool Size", tag: "DB Optimization", severity: "low" },
  ];

  insights.forEach(ins => {
    const row = document.createElement("div");
    row.style.cssText = `
      background:#f7f7f7;
      padding:12px;
      border-radius:8px;
      margin-bottom:10px;
      display:flex;
      gap:12px;
    `;
    const color =
      ins.severity === "high"
        ? "#EB5757"
        : ins.severity === "medium"
        ? "#F2C94C"
        : "#27AE60";

    row.innerHTML = `
      <div style="font-size:1.4rem; color:${color};">💡</div>
      <div>
        <p style="font-weight:bold; color:#222;">${ins.title}</p>
        <p style="color:#777;">${ins.tag}</p>
      </div>
    `;

    insightsCard.appendChild(row);
  });

  bottomGrid.appendChild(insightsCard);

  container.appendChild(bottomGrid);
}

export { renderDashboardPage };
