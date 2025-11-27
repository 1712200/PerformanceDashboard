// header.js

export function renderHeader(currentPage, setCurrentPage, isDarkMode, toggleDarkMode) {
  const container = document.getElementById("headerContainer");
  if (!container) return;

  // Clear previous content
  container.innerHTML = "";

  // Create header
  const header = document.createElement("header");
  header.id = "appHeader";
  header.style.position = "fixed";
  header.style.top = "0";
  header.style.left = "0";
  header.style.right = "0";
  header.style.height = "64px";
  header.style.backgroundColor = isDarkMode ? "#1E1E1E" : "#ffffff";
  header.style.color = isDarkMode ? "#ffffff" : "#050505";
  header.style.display = "flex";
  header.style.alignItems = "center";
  header.style.justifyContent = "space-between";
  header.style.padding = "0 20px";
  header.style.zIndex = "9999";
  header.style.borderBottom = isDarkMode ? "1px solid #333" : "1px solid #ccc";

  // --- Logo ---
  const logoWrapper = document.createElement("div");
  logoWrapper.style.display = "flex";
  logoWrapper.style.alignItems = "center";
  logoWrapper.style.gap = "8px";

  const logoBox = document.createElement("div");
  logoBox.textContent = "PT";
  logoBox.style.width = "40px";
  logoBox.style.height = "40px";
  logoBox.style.borderRadius = "8px";
  logoBox.style.display = "flex";
  logoBox.style.justifyContent = "center";
  logoBox.style.alignItems = "center";
  logoBox.style.backgroundColor = "#2F80ED";
  logoBox.style.color = "#fff";
  logoBox.style.fontWeight = "bold";

  const logoText = document.createElement("span");
  logoText.textContent = "Performance Testing";
  logoText.style.color = isDarkMode ? "#fff" : "#050505";
  logoText.style.fontWeight = "bold";

  logoWrapper.appendChild(logoBox);
  logoWrapper.appendChild(logoText);
  header.appendChild(logoWrapper);

  // --- Navigation ---
  const navItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "epics", label: "Test" },
    { id: "scenarios", label: "Test Cases" },
    { id: "execution", label: "Test Execution" },
    { id: "results", label: "Results" },
    { id: "insights", label: "Insights" },
    { id: "reports", label: "Reports" },
  ];

  const nav = document.createElement("nav");
  nav.style.display = "flex";
  nav.style.gap = "12px";

  navItems.forEach((item) => {
    const btn = document.createElement("button");
    btn.textContent = item.label;
    btn.style.padding = "6px 12px";
    btn.style.border = "none";
    btn.style.borderRadius = "6px";
    btn.style.cursor = "pointer";
    btn.style.transition = "all 0.3s";
    btn.style.backgroundColor = currentPage === item.id ? "#2F80ED" : "transparent";
    btn.style.color = currentPage === item.id ? "#ffffff" : isDarkMode ? "#ccc" : "#050505";

    btn.addEventListener("click", () => {
      setCurrentPage(item.id);
    });

    btn.addEventListener("mouseover", () => {
      if (currentPage !== item.id) btn.style.backgroundColor = isDarkMode ? "#333" : "#f0f0f0";
    });
    btn.addEventListener("mouseout", () => {
      if (currentPage !== item.id) btn.style.backgroundColor = "transparent";
    });

    nav.appendChild(btn);
  });

  header.appendChild(nav);

  // --- Profile & Dark Mode ---
  const profileDiv = document.createElement("div");
  profileDiv.style.display = "flex";
  profileDiv.style.alignItems = "center";
  profileDiv.style.gap = "10px";

  const themeBtn = document.createElement("button");
  themeBtn.textContent = isDarkMode ? "☀️" : "🌙";
  themeBtn.style.cursor = "pointer";
  themeBtn.style.fontSize = "16px";
  themeBtn.addEventListener("click", toggleDarkMode);

  const settingsBtn = document.createElement("button");
  settingsBtn.textContent = "⚙️";
  settingsBtn.style.cursor = "pointer";
  settingsBtn.style.fontSize = "16px";

  const userBtn = document.createElement("button");
  userBtn.textContent = "👤";
  userBtn.style.cursor = "pointer";
  userBtn.style.fontSize = "16px";

  profileDiv.appendChild(themeBtn);
  profileDiv.appendChild(settingsBtn);
  profileDiv.appendChild(userBtn);

  header.appendChild(profileDiv);

  container.appendChild(header);

  // Push main content below header
  const main = document.querySelector("main");
  if (main) main.style.marginTop = "64px";
}
