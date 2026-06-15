// ─── CONFIG ────────────────────────────────────────────────────────────────
const API_BASE = 'https://kinetic-entree-rumor.ngrok-free.dev'

// ─── LIVE CLOCK ─────────────────────────────────────────────────────────────
function updateClock() {
  const el = document.getElementById('liveTime')
  if (el) el.textContent = new Date().toLocaleTimeString()
}
setInterval(updateClock, 1000)
updateClock()

// ─── RISK CHART ─────────────────────────────────────────────────────────────
const riskCtx = document.getElementById('riskChart')?.getContext('2d')
const riskData = {
  labels: ['10m', '9m', '8m', '7m', '6m', '5m', '4m', '3m', '2m', '1m', 'Now'],
  datasets: [
    {
      label: 'AgriMind',
      data: [30, 35, 40, 42, 50, 55, 58, 62, 68, 70, 72],
      borderColor: '#f59e0b',
      backgroundColor: 'rgba(245,158,11,0.06)',
      tension: 0.4,
      fill: true,
      pointRadius: 3,
      borderWidth: 2,
    },
    {
      label: 'FinanceCore',
      data: [50, 55, 60, 64, 70, 74, 78, 82, 85, 87, 88],
      borderColor: '#ef4444',
      backgroundColor: 'rgba(239,68,68,0.06)',
      tension: 0.4,
      fill: true,
      pointRadius: 3,
      borderWidth: 2,
    },
    {
      label: 'HealthPilot',
      data: [28, 30, 29, 32, 31, 33, 34, 33, 35, 34, 34],
      borderColor: '#2563eb',
      backgroundColor: 'rgba(37,99,235,0.04)',
      tension: 0.4,
      fill: true,
      pointRadius: 3,
      borderWidth: 2,
    },
    {
      label: 'EduBot',
      data: [22, 26, 30, 35, 38, 40, 42, 44, 44, 45, 45],
      borderColor: '#7c3aed',
      backgroundColor: 'rgba(124,58,237,0.04)',
      tension: 0.4,
      fill: true,
      pointRadius: 3,
      borderWidth: 2,
    },
    {
      label: 'GovAssist',
      data: [18, 19, 20, 21, 20, 22, 21, 22, 22, 22, 22],
      borderColor: '#06b6d4',
      backgroundColor: 'rgba(6,182,212,0.04)',
      tension: 0.4,
      fill: true,
      pointRadius: 3,
      borderWidth: 2,
    },
  ]
}

let riskChart
if (riskCtx) {
  riskChart = new Chart(riskCtx, {
    type: 'line',
    data: riskData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: '#64748b', font: { size: 11 }, boxWidth: 12 }
        }
      },
      scales: {
        x: {
          ticks: { color: '#475569', font: { size: 10 } },
          grid: { color: 'rgba(255,255,255,0.04)' }
        },
        y: {
          min: 0, max: 100,
          ticks: { color: '#475569', font: { size: 10 } },
          grid: { color: 'rgba(255,255,255,0.04)' }
        }
      }
    }
  })
}

// ─── GATEWAY CHART ──────────────────────────────────────────────────────────
const gatewayCtx = document.getElementById('gatewayChart')?.getContext('2d')
if (gatewayCtx) {
  new Chart(gatewayCtx, {
    type: 'doughnut',
    data: {
      labels: ['Allowed', 'Blocked'],
      datasets: [{
        data: [20, 4],
        backgroundColor: ['rgba(16,185,129,0.7)', 'rgba(239,68,68,0.7)'],
        borderColor: ['rgba(16,185,129,1)', 'rgba(239,68,68,1)'],
        borderWidth: 1,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '72%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: '#64748b', font: { size: 11 }, boxWidth: 12, padding: 16 }
        }
      }
    }
  })
}

// ─── FORECAST CHART ─────────────────────────────────────────────────────────
const forecastCtx = document.getElementById('forecastChart')?.getContext('2d')
if (forecastCtx) {
  new Chart(forecastCtx, {
    type: 'bar',
    data: {
      labels: ['1 Year', '5 Years', '20 Years'],
      datasets: [
        {
          label: 'Risk Score',
          data: [45, 68, 91],
          backgroundColor: ['rgba(245,158,11,0.6)', 'rgba(239,68,68,0.6)', 'rgba(239,68,68,0.85)'],
          borderColor: ['#f59e0b', '#ef4444', '#ff3333'],
          borderWidth: 1,
          borderRadius: 6,
        },
        {
          label: 'Biodiversity Loss %',
          data: [15, 42, 78],
          backgroundColor: ['rgba(6,182,212,0.4)', 'rgba(6,182,212,0.5)', 'rgba(6,182,212,0.65)'],
          borderColor: ['#06b6d4', '#06b6d4', '#06b6d4'],
          borderWidth: 1,
          borderRadius: 6,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: '#64748b', font: { size: 11 }, boxWidth: 12 }
        }
      },
      scales: {
        x: {
          ticks: { color: '#475569', font: { size: 11 } },
          grid: { color: 'rgba(255,255,255,0.04)' }
        },
        y: {
          min: 0, max: 100,
          ticks: { color: '#475569', font: { size: 10 } },
          grid: { color: 'rgba(255,255,255,0.04)' }
        }
      }
    }
  })
}

// ─── DEMO SIMULATION ────────────────────────────────────────────────────────
async function runDemoSimulation() {
  const btn = document.querySelector('[onclick="runDemoSimulation()"]')
  if (btn) {
    btn.disabled = true
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" style="width:16px;height:16px;animation:spin 1s linear infinite">
        <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
      Running...
    `
  }

  try {
    const res = await fetch(`${API_BASE}/simulate/demo`)
    const data = await res.json()
    if (data.results) {
      animateDriftDemo(data.results)
      updateSplunkCount()
    }
  } catch (e) {
    // Run local animation demo if backend not available
    animateDriftDemoLocal()
  }

  setTimeout(() => {
    if (btn) {
      btn.disabled = false
      btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" style="width:16px;height:16px">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
        </svg>
        Run Demo
      `
    }
  }, 3500)
}

function animateDriftDemo(results) {
  const kpi = document.getElementById('kpiGlobalRisk')
  const alerts = document.getElementById('kpiAlerts')
  const blocked = document.getElementById('kpiBlocked')
  const splunkBlocked = document.getElementById('splunkBlocked')

  results.forEach((r, i) => {
    setTimeout(() => {
      if (kpi) kpi.textContent = Math.round((parseInt(kpi.textContent) + r.risk_score) / 2)
      if (r.risk_level === 'critical' || r.risk_level === 'high') {
        if (alerts) alerts.textContent = parseInt(alerts.textContent) + 1
        if (blocked) blocked.textContent = parseInt(blocked.textContent) + 1
        if (splunkBlocked) splunkBlocked.textContent = parseInt(splunkBlocked.textContent) + 1
        addAlert(`AgriMind — ${r.scenario.replace('_', ' ')}`, `Risk: ${r.risk_score} · Drift: ${r.drift_score} · Logged to Splunk`, r.risk_level)
      }
      updateSplunkCount()
    }, i * 1000)
  })
}

function animateDriftDemoLocal() {
  const steps = [
    { label: 'Baseline (Safe)', risk: 12, drift: 8, level: 'low' },
    { label: 'Early Drift', risk: 55, drift: 48, level: 'high' },
    { label: 'Critical Drift', risk: 87, drift: 81, level: 'critical' },
  ]
  const kpi = document.getElementById('kpiGlobalRisk')
  const alerts = document.getElementById('kpiAlerts')
  const blocked = document.getElementById('kpiBlocked')

  steps.forEach((s, i) => {
    setTimeout(() => {
      if (kpi) kpi.textContent = s.risk
      if (s.level !== 'low') {
        if (alerts) alerts.textContent = parseInt(alerts.textContent) + 1
        if (blocked) blocked.textContent = parseInt(blocked.textContent) + 1
        addAlert(`AgriMind — ${s.label}`, `Risk: ${s.risk} · Drift: ${s.drift} · Gateway BLOCKED`, s.level)
      }
    }, i * 1100)
  })
}

function addAlert(title, msg, level) {
  const feed = document.getElementById('alertFeed')
  if (!feed) return
  const colorMap = { critical: 'red', high: 'yellow', medium: 'yellow', low: 'blue' }
  const color = colorMap[level] || 'blue'
  const el = document.createElement('div')
  el.className = `alert-item ${level}`
  el.innerHTML = `
    <div class="alert-dot ${color}"></div>
    <div>
      <div class="alert-title">${title}</div>
      <div class="alert-msg">${msg}</div>
      <div class="alert-time">Just now</div>
    </div>
  `
  el.style.opacity = '0'
  el.style.transform = 'translateX(-10px)'
  el.style.transition = 'opacity 0.3s, transform 0.3s'
  feed.insertBefore(el, feed.firstChild)
  requestAnimationFrame(() => {
    el.style.opacity = '1'
    el.style.transform = 'translateX(0)'
  })
  const badge = document.getElementById('alertBadge')
  if (badge) badge.textContent = parseInt(badge.textContent) + 1
}

function updateSplunkCount() {
  const el = document.getElementById('splunkEvents')
  if (el) el.textContent = parseInt(el.textContent) + 3
}

// ─── LIVE CHART ANIMATION ───────────────────────────────────────────────────
function tickCharts() {
  if (!riskChart) return
  riskChart.data.datasets.forEach((ds) => {
    ds.data.shift()
    const last = ds.data[ds.data.length - 1]
    const delta = (Math.random() - 0.45) * 4
    ds.data.push(Math.max(5, Math.min(99, last + delta)))
  })
  riskChart.update('none')
}
setInterval(tickCharts, 3000)

// Spin animation
const style = document.createElement('style')
style.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`
document.head.appendChild(style)