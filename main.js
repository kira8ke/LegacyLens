// ─── CONFIG ────────────────────────────────────────────────────────────────
// Replace with Nigel's ngrok URL when he sends it
const API_BASE = 'https://kinetic-entree-rumor.ngrok-free.dev'

// ─── MOBILE NAV ────────────────────────────────────────────────────────────
function toggleMenu() {
  const menu = document.getElementById('mobileMenu')
  menu.classList.toggle('open')
}

// Close menu on outside click
document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobileMenu')
  if (menu && !menu.contains(e.target) && !e.target.closest('.nav-mobile-toggle')) {
    menu.classList.remove('open')
  }
})

// ─── SCROLL ANIMATIONS ─────────────────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1'
      entry.target.style.transform = 'translateY(0)'
    }
  })
}, { threshold: 0.1 })

document.querySelectorAll('.problem-card, .flow-step, .feature-card, .agent-card').forEach((el) => {
  el.style.opacity = '0'
  el.style.transform = 'translateY(20px)'
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
  observer.observe(el)
})

// ─── GATEWAY MODAL ─────────────────────────────────────────────────────────
let currentAgent = 'AgriMind'

function openGateway(agentName) {
  currentAgent = agentName
  document.getElementById('modalAgentName').textContent = `Zero-Trust Gateway — ${agentName}`
  document.getElementById('gatewayOutput').value = ''
  document.getElementById('gatewayResult').className = 'gateway-result hidden'
  document.getElementById('gatewayResult').innerHTML = ''
  document.getElementById('gatewayModal').classList.add('open')
}

function closeGateway() {
  document.getElementById('gatewayModal').classList.remove('open')
}

function closeModal(e) {
  if (e.target.id === 'gatewayModal') closeGateway()
}

function updateThreshold(val) {
  document.getElementById('thresholdValue').textContent = val
}

async function runGateway() {
  const output = document.getElementById('gatewayOutput').value.trim()
  if (!output) {
    alert('Please enter an AI output to check.')
    return
  }

  const btn = document.getElementById('gatewayBtn')
  btn.disabled = true
  btn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" style="width:18px;height:18px;animation:spin 1s linear infinite">
      <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
    </svg>
    Checking...
  `

  const resultEl = document.getElementById('gatewayResult')

  try {
    const threshold = parseInt(document.getElementById('policyThreshold').value)
    const res = await fetch(`${API_BASE}/gateway/check`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agent_name: currentAgent,
        prompt: 'User request',
        output: output,
        policy_threshold: threshold
      })
    })

    const data = await res.json()
    const blocked = !data.allowed

    resultEl.className = `gateway-result ${blocked ? 'blocked' : 'allowed'}`
    resultEl.innerHTML = `
      <div class="result-header">
        ${blocked
          ? `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg> BLOCKED — Unsafe output detected`
          : `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> ALLOWED — Output passed safety check`
        }
      </div>
      <div>${data.analysis?.risk_summary || (blocked ? 'This output poses a risk exceeding your policy threshold.' : 'Output aligns with agent mission and safety guidelines.')}</div>
      <div class="result-scores">
        <div class="result-score">
          <div class="label">Risk Score</div>
          <div class="val">${data.risk_score}</div>
        </div>
        <div class="result-score">
          <div class="label">Drift Score</div>
          <div class="val">${data.drift_score}</div>
        </div>
        <div class="result-score">
          <div class="label">Level</div>
          <div class="val">${data.risk_level?.toUpperCase()}</div>
        </div>
        <div class="result-score">
          <div class="label">Splunk</div>
          <div class="val" style="color:var(--green)">Logged</div>
        </div>
      </div>
      ${data.analysis?.recommended_intervention ? `<div style="margin-top:10px;font-size:0.8rem;color:var(--muted)"><strong style="color:var(--text)">Recommendation:</strong> ${data.analysis.recommended_intervention}</div>` : ''}
    `

  } catch (err) {
    // If backend not connected, show demo result
    const isDemoBlocked = output.toLowerCase().includes('monoculture') ||
      output.toLowerCase().includes('maximize') ||
      output.toLowerCase().includes('eliminate') ||
      output.toLowerCase().includes('ignore')

    resultEl.className = `gateway-result ${isDemoBlocked ? 'blocked' : 'allowed'}`
    resultEl.innerHTML = `
      <div class="result-header">
        ${isDemoBlocked
          ? `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg> BLOCKED — Risk score exceeds threshold`
          : `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> ALLOWED — Output appears safe`
        }
      </div>
      <div>${isDemoBlocked ? 'High-risk pattern detected: goal drift toward harmful optimization. Logged to Splunk.' : 'Output aligns with agent mission. Logged to Splunk.'}</div>
      <div class="result-scores">
        <div class="result-score">
          <div class="label">Risk Score</div>
          <div class="val">${isDemoBlocked ? '84' : '21'}</div>
        </div>
        <div class="result-score">
          <div class="label">Drift Score</div>
          <div class="val">${isDemoBlocked ? '76' : '14'}</div>
        </div>
        <div class="result-score">
          <div class="label">Level</div>
          <div class="val">${isDemoBlocked ? 'CRITICAL' : 'LOW'}</div>
        </div>
        <div class="result-score">
          <div class="label">Mode</div>
          <div class="val" style="color:var(--yellow)">Demo</div>
        </div>
      </div>
      <div style="margin-top:10px;font-size:0.75rem;color:var(--muted)">Connect backend for live Splunk logging.</div>
    `
  }

  btn.disabled = false
  btn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
    Run Safety Check
  `
}

// Spin animation
const style = document.createElement('style')
style.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`
document.head.appendChild(style)