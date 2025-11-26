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



// ----------------------------------------------------
// DOM ELEMENTS
// ----------------------------------------------------
const navLinks = document.querySelectorAll(".nav a");
const sidebarLinks = document.querySelectorAll(".sidebar li");
const pages = document.querySelectorAll(".page");


// ----------------------------------------------------
// PAGE SWITCHING + PAGE RENDERERS
// ----------------------------------------------------
function showPage(pageId) {

  // Hide all pages
  pages.forEach((page) => page.classList.remove("active"));

  // Show selected page
  const page = document.getElementById(pageId);
  if (page) page.classList.add("active");

  // Highlight nav
  navLinks.forEach((link) => link.classList.remove("active"));
  navLinks.forEach((link) => {
    if (link.dataset.page === pageId) link.classList.add("active");
  });

  // Highlight sidebar
  sidebarLinks.forEach((item) => item.classList.remove("active"));
  sidebarLinks.forEach((item) => {
    if (item.dataset.page === pageId) item.classList.add("active");
  });

  // ---- Render Logic ----
  switch (pageId) {
    case "dashboard":
      renderDashboard();
      break;

    case "epics":
      renderEpics();
      break;

    case "scenarios":
      renderScenarios();
      break;

    case "execution":
      renderTestExecution();
      break;

    case "analytics":
      renderResultsPage("analyticsContainer");
      break;

    case "insights": // NEW INSIGHTS PAGE
      renderInsightsPage("insightsContainer");
      break;

    case "reports":
      renderReportsPage("reportsContainer");
      break;


    default:
      console.warn("Unknown page:", pageId);
  }
}


// ----------------------------------------------------
// EPICS — FILE UPLOAD HANDLER
// ----------------------------------------------------
function initEpicsUpload() {
  const uploadBtn = document.getElementById("uploadEpicsBtn");
  const fileInput = document.getElementById("epicFileInput");

  if (!uploadBtn || !fileInput) return;

  uploadBtn.addEventListener("click", () => {
    fileInput.click();
  });

  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (file) {
      alert("Uploaded: " + file.name);
    }
  });
}


// ----------------------------------------------------
// PAGE RENDER WRAPPERS
// ----------------------------------------------------
function renderDashboard() {
  renderDashboardPage("dashboardContainer");
}

function renderEpics() {
  renderEpicsPage("epicsContainer");
  initEpicsUpload();
}

function renderScenarios() {
  renderScenariosPage("scenariosContainer");
}

function renderTestExecution() {
  renderTestExecutionPage("executionContainer");
}


// ----------------------------------------------------
// NAVBAR + SIDEBAR CLICK HANDLERS
// ----------------------------------------------------
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    showPage(link.dataset.page);
  });
});

sidebarLinks.forEach((item) => {
  item.addEventListener("click", () => {
    showPage(item.dataset.page);
  });
});


// ----------------------------------------------------
// THEME TOGGLE
// ----------------------------------------------------
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  document.body.classList.toggle("light-mode");
});


// ----------------------------------------------------
// INITIAL PAGE LOAD
// ----------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  showPage("dashboard"); // default page
});
