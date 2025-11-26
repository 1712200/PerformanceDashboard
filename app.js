// ----------------------------------------------------
// IMPORT PAGE MODULES
// ----------------------------------------------------
import { renderDashboardPage } from "./pages/dashboard.js";
import { renderEpicsPage } from "./pages/epics.js";
import { renderScenariosPage } from "./pages/scenarios.js";
import { renderTestExecutionPage } from "./pages/TestExecutionPage.js";
import { renderResultsPage } from "./pages/results.js";
import { renderInsightsPage } from "./pages/insights.js";
import { renderReportsPage } from "./pages/reports.js";

import { renderSidebar } from "./pages/sidebar.js";
import { renderHeader } from "./pages/headers.js"; // plain JS header

// ----------------------------------------------------
// APP STATE
// ----------------------------------------------------
let currentPage = "dashboard";
let isDarkMode = false;
let sidebarCollapsed = false;

// ----------------------------------------------------
// DOM HELPERS
// ----------------------------------------------------
function getSidebarLinks() {
  return document.querySelectorAll(".sidebar .menu-item");
}

// ----------------------------------------------------
// STATE UPDATERS
// ----------------------------------------------------
function setCurrentPage(page) {
  currentPage = page;
  renderHeader(currentPage, setCurrentPage, isDarkMode, toggleDarkMode);
  renderSidebar(currentPage, setCurrentPage, sidebarCollapsed, setSidebarCollapsed, isDarkMode);
  initSidebarClickHandlers();
  showPage(page);
}

function toggleDarkMode() {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle("dark-mode", isDarkMode);
  document.body.classList.toggle("light-mode", !isDarkMode);

  // Re-render header and sidebar
  renderHeader(currentPage, setCurrentPage, isDarkMode, toggleDarkMode);
  renderSidebar(currentPage, setCurrentPage, sidebarCollapsed, setSidebarCollapsed, isDarkMode);
  initSidebarClickHandlers();
}

function setSidebarCollapsed(value) {
  sidebarCollapsed = value;
  const main = document.querySelector("main");
  if (!main) return;
  main.style.marginLeft = sidebarCollapsed ? "64px" : "256px";
}

// ----------------------------------------------------
// PAGE RENDER
// ----------------------------------------------------
function renderPage() {
  switch (currentPage) {
    case "dashboard":
      renderDashboardPage("dashboardContainer");
      break;
    case "epics":
      renderEpicsPage("epicsContainer");
      initEpicsUpload();
      break;
    case "scenarios":
      renderScenariosPage("scenariosContainer");
      break;
    case "execution":
      renderTestExecutionPage("executionContainer");
      break;
    
    case "results":
      renderResultsPage("resultsContainer");
      break;
    case "insights":
      renderInsightsPage("insightsContainer");
      break;
    case "reports":
      renderReportsPage("reportsContainer");
      break;
    default:
      renderDashboardPage("dashboardContainer");
  }
}

// ----------------------------------------------------
// SHOW PAGE + HIGHLIGHT ACTIVE
// ----------------------------------------------------
function showPage(pageId) {
  currentPage = pageId;

  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  const page = document.getElementById(pageId);
  if (page) page.classList.add("active");

  // Highlight sidebar
  getSidebarLinks().forEach((item) => {
    item.classList.toggle("active", item.dataset.page === pageId);
  });

  renderPage();
}

// ----------------------------------------------------
// EPICS UPLOAD HANDLER
// ----------------------------------------------------
function initEpicsUpload() {
  const uploadBtn = document.getElementById("uploadEpicsBtn");
  const fileInput = document.getElementById("epicFileInput");
  if (!uploadBtn || !fileInput) return;

  uploadBtn.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    if (fileInput.files.length > 0) {
      alert("Uploaded: " + fileInput.files[0].name);
    }
  });
}

// ----------------------------------------------------
// SIDEBAR CLICK HANDLERS
// ----------------------------------------------------
function initSidebarClickHandlers() {
  getSidebarLinks().forEach((item) => {
    item.addEventListener("click", () => setCurrentPage(item.dataset.page));
  });
}

// ----------------------------------------------------
// INITIAL APP LOAD
// ----------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  // Create a div to hold the header
  if (!document.getElementById("headerContainer")) {
    const headerDiv = document.createElement("div");
    headerDiv.id = "headerContainer";
    document.body.prepend(headerDiv);
  }

  renderHeader(currentPage, setCurrentPage, isDarkMode, toggleDarkMode);
  renderSidebar(currentPage, setCurrentPage, sidebarCollapsed, setSidebarCollapsed, isDarkMode);
  initSidebarClickHandlers();
  showPage(currentPage);
});
