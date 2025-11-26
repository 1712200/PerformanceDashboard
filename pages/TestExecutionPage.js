// pages/TestExecutionPage.js
// Plain JS (no React). Exported function: renderTestExecutionPage(containerId)

export function renderTestExecutionPage(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Inject CSS once
  if (!document.getElementById("test-exec-styles")) {
    const style = document.createElement("style");
    style.id = "test-exec-styles";
    style.textContent = `
/* Basic reset for this page area */
.te-wrapper { max-width:1100px; margin:18px auto; font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial; color:#0f172a; }
.te-hero h1 { font-size:1.5rem; margin:0 0 6px; }
.te-hero p { margin:0 0 12px; color:#6b7280; }

/* Card */
.te-card { background:#fff; border:1px solid #e6e9ee; border-radius:10px; box-shadow:0 6px 18px rgba(15,23,42,0.04); padding:16px; margin-bottom:16px; }
.te-card + .te-card { margin-top:8px; }

/* header inside card */
.te-card-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:8px; }
.te-card-title { display:flex; align-items:center; gap:8px; font-weight:600; color:#0f172a; }

/* Inputs & buttons */
.te-row { display:flex; gap:12px; align-items:flex-end; }
.te-col { flex:1; display:flex; flex-direction:column; }
.te-label { margin-bottom:6px; color:#6b7280; font-size:0.9rem; }
.te-input { padding:10px 12px; border:1px solid #d1d5db; border-radius:8px; outline:none; background:#fbfdff; }
.te-input:disabled { opacity:0.6; background:#f8fafc; }

.te-btn { padding:8px 12px; border-radius:8px; border:none; cursor:pointer; display:inline-flex; align-items:center; gap:8px; font-weight:600; }
.te-btn:disabled { opacity:0.5; cursor:not-allowed; }

/* color variants */
.te-btn-green { background:#27ae60; color:#fff; }
.te-btn-red { background:#eb5757; color:#fff; }
.te-btn-blue { background:#2f80ed; color:#fff; }
.te-btn-gray { background:#f3f4f6; color:#111827; }

/* small badges */
.te-badge { padding:6px 10px; border-radius:999px; font-weight:600; font-size:0.85rem; }

/* summary box */
.te-summary { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; padding:12px; background:#f8fafc; border-radius:8px; }

/* metrics grid */
.te-metrics { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; }
.te-metric { background:#fff; border:1px solid #e6e9ee; padding:12px; border-radius:8px; text-align:center; }

/* logs area */
.te-logs { background:#0b1220; color:#d1fae5; font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, "Roboto Mono", "Courier New", monospace; padding:12px; border-radius:8px; height:340px; overflow:auto; border:1px solid #0b1220; }

/* progress */
.te-progress { height:10px; background:#e6e9ee; border-radius:999px; overflow:hidden; }
.te-progress-fill { height:100%; background:#2f80ed; width:0%; transition:width 300ms ease; }

/* responsive */
@media (max-width:900px){
  .te-summary { grid-template-columns:1fr; }
  .te-row { flex-direction:column; align-items:stretch; }
  .te-metrics { grid-template-columns:repeat(2,1fr); }
}
`;
    document.head.appendChild(style);
  }

  // Clear container
  container.innerHTML = "";

  // State
  let state = {
    isRunning: false,
    isRecording: false,
    recordingUrl: "",
    userCount: "100",
    rampUp: "60",
    duration: "300",
    jmeterBatPath: "C:\\apache-jmeter\\bin\\jmeter.bat",
    jmxPath: "tests/my-test.jmx",
    logs: [{ timestamp: "00:00:00", level: "info", message: "System ready for test execution" }],
    progress: 0,
    metrics: { activeUsers: 0, avgResponse: 0, throughput: 0, errorRate: 0 },
    isGenerating: false,
    ws: null
  };

  // Helpers
  function timestampNow() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}:${String(now.getSeconds()).padStart(2,"0")}`;
  }

  function addLog(level, message) {
    const entry = { timestamp: timestampNow(), level, message };
    state.logs.push(entry);
    if (state.logs.length > 200) state.logs.shift();
    renderLogs();
  }

  // Build DOM
  const wrapper = document.createElement("div");
  wrapper.className = "te-wrapper";

  // Hero
  const hero = document.createElement("div");
  hero.className = "te-hero";
  hero.innerHTML = `
    <div style="margin-bottom:12px;">
      <h1>Test Execution</h1>
      <p>Execute JMeter scripts and monitor real-time performance</p>
    </div>
  `;
  wrapper.appendChild(hero);

  // Recording Card
  const recCard = document.createElement("div");
  recCard.className = "te-card";
  recCard.innerHTML = `
    <div class="te-card-header">
      <div class="te-card-title">🔴 Recording Configuration</div>
      <div></div>
    </div>
    <div class="te-card-body">
      <div class="te-row" style="align-items:flex-end;">
        <div class="te-col">
          <div class="te-label">Enter the URL of website to record</div>
          <input class="te-input" id="te-recording-url" type="url" placeholder="https://example.com" />
        </div>
        <div style="display:flex;gap:8px;">
          <button id="te-start-record" class="te-btn te-btn-green">Start Recording</button>
          <button id="te-stop-record" class="te-btn te-btn-red" disabled>Stop Recording</button>
        </div>
      </div>
      <div id="te-recording-indicator" style="margin-top:10px;display:none;">
        <div style="display:flex;gap:8px;align-items:center;">
          <div style="width:10px;height:10px;background:#27ae60;border-radius:50%;animation:tePulse 1s infinite;"></div>
          <div style="color:#27ae60;font-weight:600;">Recording in progress...</div>
        </div>
      </div>
    </div>
  `;
  wrapper.appendChild(recCard);

  // Test Parameters card
  const paramsCard = document.createElement("div");
  paramsCard.className = "te-card";
  paramsCard.innerHTML = `
    <div class="te-card-header">
      <div class="te-card-title">⚙️ Test Parameters</div>
      <div></div>
    </div>
    <div class="te-card-body">
      <div class="te-row">
        <div class="te-col">
          <div class="te-label">Enter user count</div>
          <input class="te-input" id="te-user-count" type="number" />
        </div>
        <div class="te-col">
          <div class="te-label">Enter ramp up (in seconds)</div>
          <input class="te-input" id="te-ramp-up" type="number" />
        </div>
        <div class="te-col">
          <div class="te-label">Enter duration of test (in seconds)</div>
          <input class="te-input" id="te-duration" type="number" />
        </div>
      </div>

      <div class="te-summary" style="margin-top:12px;">
        <div style="text-align:center;">
          <div style="color:#6b7280;">Users</div>
          <div id="te-summary-users" style="font-size:1.25rem;font-weight:700;">100</div>
        </div>
        <div style="text-align:center;">
          <div style="color:#6b7280;">Ramp-up Time</div>
          <div id="te-summary-ramp" style="font-size:1.25rem;font-weight:700;">60s</div>
        </div>
        <div style="text-align:center;">
          <div style="color:#6b7280;">Test Duration</div>
          <div id="te-summary-duration" style="font-size:1.25rem;font-weight:700;">300s</div>
        </div>
      </div>

      <div style="margin-top:12px;">
        <button id="te-gen-jmx" class="te-btn te-btn-green">Generate JMX Test Plan</button>
      </div>
    </div>
  `;
  wrapper.appendChild(paramsCard);

  // JMeter Config card
  const jmeterCard = document.createElement("div");
  jmeterCard.className = "te-card";
  jmeterCard.innerHTML = `
    <div class="te-card-header">
      <div class="te-card-title">📁 JMeter Configuration</div>
      <div></div>
    </div>
    <div class="te-card-body">
      <div style="margin-bottom:8px;">
        <div class="te-label">Enter your jmeter.bat location on your machine</div>
        <input class="te-input" id="te-jmeter-path" type="text" />
      </div>
      <div style="margin-bottom:8px;">
        <div class="te-label">Enter relative path of final jmx created</div>
        <input class="te-input" id="te-jmx-path" type="text" />
      </div>
      <div style="display:flex;gap:8px;">
        <button id="te-run-jmeter" class="te-btn te-btn-blue">Run JMeter</button>
        <button id="te-stop-jmeter" class="te-btn te-btn-red" disabled>Stop Test</button>
      </div>

      <div id="te-progress-wrap" style="margin-top:12px;display:none;">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <div style="color:#6b7280;">Progress</div>
          <div id="te-progress-percent" style="font-weight:700;">0%</div>
        </div>
        <div class="te-progress"><div id="te-progress-fill" class="te-progress-fill"></div></div>
      </div>
    </div>
  `;
  wrapper.appendChild(jmeterCard);

  // Metrics (hidden until running)
  const metricsWrap = document.createElement("div");
  metricsWrap.style.marginTop = "8px";
  metricsWrap.innerHTML = `
    <div id="te-metrics-grid" class="te-metrics" style="display:none;margin-bottom:12px;">
      <div class="te-metric">
        <div style="color:#6b7280;">Active Users</div>
        <div id="te-metric-users" style="font-size:1.2rem;font-weight:700;">0</div>
      </div>
      <div class="te-metric">
        <div style="color:#6b7280;">Avg Response (ms)</div>
        <div id="te-metric-avg" style="font-size:1.2rem;font-weight:700;">0</div>
      </div>
      <div class="te-metric">
        <div style="color:#6b7280;">Throughput (req/s)</div>
        <div id="te-metric-throughput" style="font-size:1.2rem;font-weight:700;">0</div>
      </div>
      <div class="te-metric">
        <div style="color:#6b7280;">Error Rate (%)</div>
        <div id="te-metric-error" style="font-size:1.2rem;font-weight:700;">0.00</div>
      </div>
    </div>
  `;
  wrapper.appendChild(metricsWrap);

  // Logs card
  const logsCard = document.createElement("div");
  logsCard.className = "te-card";
  logsCard.innerHTML = `
    <div class="te-card-header">
      <div class="te-card-title">🖥️ Real-time Execution Logs</div>
      <div><span id="te-status-badge" class="te-badge te-btn-gray">Idle</span></div>
    </div>
    <div class="te-card-body">
      <div id="te-logs" class="te-logs"></div>
    </div>
  `;
  wrapper.appendChild(logsCard);

  // Attach wrapper to container
  container.appendChild(wrapper);

  // Query important elements
  const elRecordingUrl = container.querySelector("#te-recording-url");
  const elStartRecord = container.querySelector("#te-start-record");
  const elStopRecord = container.querySelector("#te-stop-record");
  const elRecordingIndicator = container.querySelector("#te-recording-indicator");

  const elUserCount = container.querySelector("#te-user-count");
  const elRampUp = container.querySelector("#te-ramp-up");
  const elDuration = container.querySelector("#te-duration");
  const elSummaryUsers = container.querySelector("#te-summary-users");
  const elSummaryRamp = container.querySelector("#te-summary-ramp");
  const elSummaryDuration = container.querySelector("#te-summary-duration");
  const elGenJmx = container.querySelector("#te-gen-jmx");

  const elJmeterPath = container.querySelector("#te-jmeter-path");
  const elJmxPath = container.querySelector("#te-jmx-path");
  const elRunJmeter = container.querySelector("#te-run-jmeter");
  const elStopJmeter = container.querySelector("#te-stop-jmeter");
  const elProgressWrap = container.querySelector("#te-progress-wrap");
  const elProgressFill = container.querySelector("#te-progress-fill");
  const elProgressPercent = container.querySelector("#te-progress-percent");

  const elMetricsGrid = container.querySelector("#te-metrics-grid");
  const elMetricUsers = container.querySelector("#te-metric-users");
  const elMetricAvg = container.querySelector("#te-metric-avg");
  const elMetricThroughput = container.querySelector("#te-metric-throughput");
  const elMetricError = container.querySelector("#te-metric-error");

  const elLogs = container.querySelector("#te-logs");
  const elStatusBadge = container.querySelector("#te-status-badge");

  // Initialize inputs with state
  elRecordingUrl.value = state.recordingUrl || "https://example.com";
  elUserCount.value = state.userCount;
  elRampUp.value = state.rampUp;
  elDuration.value = state.duration;
  elJmeterPath.value = state.jmeterBatPath;
  elJmxPath.value = state.jmxPath;

  // Render logs
  function renderLogs() {
    elLogs.innerHTML = "";
    state.logs.forEach((l) => {
      const line = document.createElement("div");
      line.style.marginBottom = "6px";
      const levelColor = {
        info: "color:#93c5fd;", success: "color:#6ee7b7;", warning: "color:#facc15;", error: "color:#fb7185;"
      }[l.level] || "color:#cbd5e1;";
      line.style.cssText = `${levelColor} font-size:0.93rem;`;
      line.textContent = `[${l.timestamp}] [${l.level.toUpperCase()}] ${l.message}`;
      elLogs.appendChild(line);
    });
    // auto scroll bottom
    elLogs.scrollTop = elLogs.scrollHeight;
  }
  renderLogs();

  // Update status badge
  function updateStatusBadge() {
    if (state.isRunning) {
      elStatusBadge.textContent = "Running";
      elStatusBadge.style.background = "#ecfdf5";
      elStatusBadge.style.color = "#166534";
      elStatusBadge.classList.remove("te-btn-gray");
    } else {
      elStatusBadge.textContent = "Idle";
      elStatusBadge.style.background = "#f3f4f6";
      elStatusBadge.style.color = "#111827";
      elStatusBadge.classList.add("te-btn-gray");
    }
  }
  updateStatusBadge();

  // Wiring: recording
  elStartRecord.addEventListener("click", async () => {
    const url = elRecordingUrl.value.trim();
    if (!url) {
      addLog("warning", "Please enter a recording URL");
      return;
    }
    state.recordingUrl = url;
    state.isRecording = true;
    elStartRecord.disabled = true;
    elStopRecord.disabled = false;
    elRecordingUrl.disabled = true;
    elRecordingIndicator.style.display = "block";
    addLog("info", `Starting recording for URL: ${url}`);

    // Try to call backend (if exists)
    try {
      // replace API endpoint if you have one
      await fetch("/api/recording/start", { method: "POST", headers:{'Content-Type':'application/json'}, body: JSON.stringify({ url }) });
      addLog("success", "Recording started (backend acknowledged)");
    } catch (err) {
      addLog("warning", "No backend /api/recording/start responded. Recording simulated locally.");
    }
  });

  elStopRecord.addEventListener("click", async () => {
    if (!state.isRecording) return;
    addLog("info", "Stopping recording...");
    state.isRecording = false;
    elStartRecord.disabled = false;
    elStopRecord.disabled = true;
    elRecordingUrl.disabled = false;
    elRecordingIndicator.style.display = "none";

    try {
      const res = await fetch("/api/recording/stop", { method: "POST" });
      if (res.ok) {
        const body = await res.json().catch(()=>null);
        addLog("success", (body && body.message) || "Recording stopped (backend)");
        if (body && body.jmxFile) {
          state.jmxPath = body.jmxFile;
          elJmxPath.value = state.jmxPath;
          addLog("info", `JMX file created: ${body.jmxFile}`);
        }
      } else {
        addLog("warning", "Backend /api/recording/stop returned non-OK. Recording stopped locally.");
      }
    } catch (err) {
      addLog("warning", "No backend /api/recording/stop — stopped locally.");
    }
  });

  // parameters updates
  function updateParamUI() {
    elSummaryUsers.textContent = state.userCount;
    elSummaryRamp.textContent = state.rampUp + "s";
    elSummaryDuration.textContent = state.duration + "s";
  }
  updateParamUI();

  elUserCount.addEventListener("input", (e) => {
    state.userCount = e.target.value || "0";
    updateParamUI();
  });
  elRampUp.addEventListener("input", (e) => {
    state.rampUp = e.target.value || "0";
    updateParamUI();
  });
  elDuration.addEventListener("input", (e) => {
    state.duration = e.target.value || "0";
    updateParamUI();
  });

  elGenJmx.addEventListener("click", async () => {
    addLog("info", `Generating JMX test plan with ${state.userCount} users, ${state.rampUp}s ramp-up, ${state.duration}s duration`);
    state.isGenerating = true;
    elGenJmx.disabled = true;
    try {
      const res = await fetch("/api/jmx/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userCount: parseInt(state.userCount||"0"),
          rampUp: parseInt(state.rampUp||"0"),
          duration: parseInt(state.duration||"0"),
          recordingFile: state.jmxPath || null
        })
      });
      if (res.ok) {
        const body = await res.json().catch(()=>null);
        addLog("success", (body && body.message) || "JMX generated (backend)");
        if (body && body.jmxPath) {
          state.jmxPath = body.jmxPath;
          elJmxPath.value = state.jmxPath;
          addLog("info", `JMX saved to: ${body.jmxPath}`);
        }
      } else {
        addLog("warning", "Backend /api/jmx/generate not available — simulate generated file tests/my-test.jmx");
        state.jmxPath = "tests/my-test.jmx";
        elJmxPath.value = state.jmxPath;
      }
    } catch (err) {
      addLog("warning", "No backend /api/jmx/generate — simulated JMX generation.");
      state.jmxPath = "tests/my-test.jmx";
      elJmxPath.value = state.jmxPath;
    } finally {
      state.isGenerating = false;
      elGenJmx.disabled = false;
    }
  });

  // JMeter run / stop
  const WS_URL = "ws://localhost:3000"; // change if needed

  async function connectWebSocket(onMessage) {
    if (state.ws) return;
    try {
      const ws = new WebSocket(WS_URL);
      state.ws = ws;
      addLog("info", `Connecting to websocket ${WS_URL}...`);
      ws.onopen = () => addLog("info", "WebSocket connected (server)");
      ws.onmessage = (ev) => {
        // backend is expected to send JSON { type, ... }
        try {
          const data = JSON.parse(ev.data);
          onMessage(data);
        } catch (e) {
          // plain text lines
          onMessage({ type: "log", level: "info", message: ev.data });
        }
      };
      ws.onerror = (e) => addLog("error", "WebSocket error");
      ws.onclose = () => {
        addLog("info", "WebSocket disconnected");
        state.ws = null;
      };
    } catch (err) {
      addLog("warning", "Could not connect WebSocket (no server). Real-time updates not available.");
      state.ws = null;
    }
  }

  elRunJmeter.addEventListener("click", async () => {
    if (!elJmeterPath.value || !elJmxPath.value) {
      addLog("warning", "Please provide JMeter path and JMX path before running.");
      return;
    }
    state.jmeterBatPath = elJmeterPath.value;
    state.jmxPath = elJmxPath.value;

    state.isRunning = true;
    updateStatusBadge();
    elRunJmeter.disabled = true;
    elStopJmeter.disabled = false;
    elProgressWrap.style.display = "block";

    state.progress = 0;
    elProgressFill.style.width = "0%";
    elProgressPercent.textContent = "0%";
    elMetricsGrid.style.display = "grid";

    addLog("info", `Starting JMeter from: ${state.jmeterBatPath}`);
    addLog("info", `Loading test plan: ${state.jmxPath}`);

    // call backend to start test
    try {
      const res = await fetch("/api/jmeter/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jmeterPath: state.jmeterBatPath,
          jmxPath: state.jmxPath,
          userCount: parseInt(state.userCount||"0"),
          rampUp: parseInt(state.rampUp||"0"),
          duration: parseInt(state.duration||"0")
        })
      });

      if (res.ok) {
        addLog("success", "JMeter test started (backend)");
      } else {
        addLog("warning", "Backend /api/jmeter/run not available — running simulated progress locally.");
        // simulate if backend missing
        simulateRun();
      }
    } catch (err) {
      addLog("warning", "No backend /api/jmeter/run — running simulated progress locally.");
      simulateRun();
    }

    // try to open websocket for real-time events
    connectWebSocket((data) => {
      if (!data) return;
      if (data.type === "log") addLog(data.level || "info", data.message || "");
      if (data.type === "progress") {
        state.progress = data.progress || state.progress;
        elProgressFill.style.width = state.progress + "%";
        elProgressPercent.textContent = Math.round(state.progress) + "%";
      }
      if (data.type === "metrics") {
        state.metrics = {
          activeUsers: data.activeUsers || 0,
          avgResponse: data.avgResponse || 0,
          throughput: data.throughput || 0,
          errorRate: data.errorRate || 0
        };
        renderMetrics();
      }
      if (data.type === "complete") {
        addLog("success", "Test execution completed (backend)");
        finishRun();
      }
    });
  });

  elStopJmeter.addEventListener("click", async () => {
    if (!state.isRunning) return;
    addLog("warning", "Stopping test execution...");
    try {
      await fetch("/api/jmeter/stop", { method: "POST" });
      addLog("success", "Stop request sent to backend (if any)");
    } catch (err) {
      addLog("warning", "No backend /api/jmeter/stop — stopped locally.");
    }
    finishRun();
  });

  function renderMetrics() {
    elMetricUsers.textContent = String(state.metrics.activeUsers || 0);
    elMetricAvg.textContent = String(state.metrics.avgResponse || 0);
    elMetricThroughput.textContent = String(state.metrics.throughput || 0);
    elMetricError.textContent = (state.metrics.errorRate || 0).toFixed(2);
  }

  function finishRun() {
    state.isRunning = false;
    updateStatusBadge();
    elRunJmeter.disabled = false;
    elStopJmeter.disabled = true;
    // keep metrics visible but progress frozen at whatever it was
    addLog("info", "Test execution finished.");
  }

  // Simple local simulation of run when backend missing
  let simulateInterval = null;
  function simulateRun() {
    if (simulateInterval) clearInterval(simulateInterval);
    state.progress = 0;
    state.metrics = { activeUsers: parseInt(state.userCount||"0"), avgResponse: 200, throughput: 0, errorRate: 0 };
    renderMetrics();
    simulateInterval = setInterval(() => {
      if (!state.isRunning) { clearInterval(simulateInterval); simulateInterval = null; return; }
      state.progress += Math.random()*8 + 2;
      if (state.progress > 100) state.progress = 100;
      elProgressFill.style.width = state.progress + "%";
      elProgressPercent.textContent = Math.round(state.progress) + "%";
      // update metrics a little
      state.metrics.throughput = Math.round((Math.random()*20 + 50) * (parseInt(state.userCount||"0")/100));
      state.metrics.avgResponse = Math.round(100 + Math.random()*400);
      state.metrics.errorRate = +(Math.random()*2).toFixed(2);
      renderMetrics();
      addLog("info", `Progress ${Math.round(state.progress)}% - throughput ${state.metrics.throughput}/s`);
      if (state.progress >= 100) {
        clearInterval(simulateInterval);
        simulateInterval = null;
        finishRun();
      }
    }, 1200);
  }

  // initial render of metrics and logs
  renderMetrics();
  renderLogs();
}
