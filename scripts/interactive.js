/**
 * LOCANA — Interactive Tools & Calculators
 * - Tier Earning Potential Calculator
 * - Institutional Field Deployment Estimator
 * - Dual-Mode Application Form Controller
 * - Who We Connect → Locana → Who We Reach connector curves
 */

document.addEventListener('DOMContentLoaded', () => {
  initTierCalculator();
  initFieldEstimator();
  initFormTabSwitcher();
  initFormSubmissions();
  initConduitLinks();
});

/* ==========================================================================
   1. Tier Earning Potential Calculator
   ========================================================================== */
function initTierCalculator() {
  const daysSlider = document.getElementById('calc-days-slider');
  const daysDisplay = document.getElementById('calc-days-display');
  const tierSelect = document.getElementById('calc-tier-select');
  const monthlyEarningsEl = document.getElementById('calc-monthly-earnings');
  const annualEarningsEl = document.getElementById('calc-annual-earnings');
  const feebackStatusEl = document.getElementById('calc-feeback-status');
  const dayrateDisplayEl = document.getElementById('calc-dayrate-display');

  if (!daysSlider || !tierSelect || !monthlyEarningsEl) return;

  const tierRates = {
    'basic': { rate: 600, name: 'Basic (Entry Level)' },
    'economy': { rate: 850, name: 'Economy Certified' },
    'silver': { rate: 1100, name: 'Silver Multi-Skill' },
    'gold': { rate: 1350, name: 'Gold CASP Supervisor' },
    'diamond': { rate: 1750, name: 'Diamond Project Manager' },
    'platinum': { rate: 2200, name: 'Platinum Fellow (Merit)' }
  };

  function updateCalculations() {
    const days = parseInt(daysSlider.value, 10);
    const tierKey = tierSelect.value;
    const tierData = tierRates[tierKey] || tierRates['gold'];

    if (daysDisplay) daysDisplay.textContent = `${days} Days / Month`;
    if (dayrateDisplayEl) dayrateDisplayEl.textContent = `₹${tierData.rate.toLocaleString()} / Day`;

    const monthlyTotal = days * tierData.rate;
    const annualTotal = monthlyTotal * 12;

    monthlyEarningsEl.textContent = `₹${monthlyTotal.toLocaleString()}`;
    if (annualEarningsEl) annualEarningsEl.textContent = `₹${annualTotal.toLocaleString()}`;

    if (feebackStatusEl) {
      if (tierKey === 'platinum') {
        feebackStatusEl.innerHTML = `<span class="badge badge-ochre">Top Tier + Revenue Share</span>`;
      } else {
        feebackStatusEl.innerHTML = `<span class="badge badge-emerald">Verified Pay Band</span>`;
      }
    }
  }

  daysSlider.addEventListener('input', updateCalculations);
  tierSelect.addEventListener('change', updateCalculations);
  updateCalculations();
}

/* ==========================================================================
   2. Institutional Field Deployment Estimator
   ========================================================================== */
function initFieldEstimator() {
  const serviceSelect = document.getElementById('estimator-service');
  const sampleSlider = document.getElementById('estimator-sample-slider');
  const sampleDisplay = document.getElementById('estimator-sample-display');
  const geographySelect = document.getElementById('estimator-geography');
  const timelineResultEl = document.getElementById('estimator-timeline');
  const qcAuditsEl = document.getElementById('estimator-qcaudits');
  const researchersResultEl = document.getElementById('estimator-researchers');

  if (!sampleSlider || !serviceSelect || !timelineResultEl) return;

  function updateEstimator() {
    const samples = parseInt(sampleSlider.value, 10);
    const service = serviceSelect.value;
    const geo = geographySelect ? geographySelect.value : 'multi';

    if (sampleDisplay) {
      sampleDisplay.textContent = `${samples.toLocaleString()} Verified Samples`;
    }

    // Calculation logic
    let samplesPerResearcherDay = 5;
    if (service === 'vernacular_ai') samplesPerResearcherDay = 4;
    if (service === 'geospatial') samplesPerResearcherDay = 3;
    if (service === 'skilling') samplesPerResearcherDay = 15;

    let researchersNeeded = Math.ceil(samples / (samplesPerResearcherDay * 12));
    if (researchersNeeded < 4) researchersNeeded = 4;

    let estimatedDays = Math.ceil(samples / (researchersNeeded * samplesPerResearcherDay)) + 4; // +4 days buffer & training
    if (estimatedDays > 35) estimatedDays = 35; // Parallel scaling cap

    const backCheckAudits = Math.ceil(samples * 0.10); // 10% mandatory back-check

    timelineResultEl.textContent = `${estimatedDays} Working Days`;
    if (researchersResultEl) researchersResultEl.textContent = `${researchersNeeded} Certified Researchers`;
    if (qcAuditsEl) qcAuditsEl.textContent = `${backCheckAudits.toLocaleString()} Multi-Layer Back-Checks (10%)`;
  }

  sampleSlider.addEventListener('input', updateEstimator);
  serviceSelect.addEventListener('change', updateEstimator);
  if (geographySelect) geographySelect.addEventListener('change', updateEstimator);

  updateEstimator();
}

/* ==========================================================================
   3. Dual Mode Form Switcher & Handlers
   ========================================================================== */
function initFormTabSwitcher() {
  const tabButtons = document.querySelectorAll('.form-tab-btn');
  const institutionalPane = document.getElementById('form-pane-institutional');
  const researcherPane = document.getElementById('form-pane-researcher');

  if (!tabButtons.length || !institutionalPane || !researcherPane) return;

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const target = btn.getAttribute('data-tab');
      if (target === 'institutional') {
        institutionalPane.style.display = 'block';
        researcherPane.style.display = 'none';
      } else {
        institutionalPane.style.display = 'none';
        researcherPane.style.display = 'block';
      }
    });
  });
}

function initFormSubmissions() {
  const forms = document.querySelectorAll('form[data-locana-form]');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="12"></circle>
        </svg>
        <span>Processing Dispatch...</span>
      `;

      setTimeout(() => {
        form.innerHTML = `
          <div style="text-align: center; padding: 2.5rem 1rem;">
            <div style="width: 56px; height: 56px; border-radius: 50%; background: var(--emerald-100); color: var(--emerald-600); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h3 style="font-size: 1.35rem; margin-bottom: 0.5rem; color: var(--ink-900);">Brief Received Successfully</h3>
            <p style="color: var(--text-secondary); max-width: 440px; margin: 0 auto 1.5rem auto; font-size: 0.9375rem;">
              Our Central Coordination Cell has received your dispatch parameters. A dedicated Associate Director will respond with an auditable field scope and quote within <strong>48 hours</strong>.
            </p>
            <span class="badge badge-emerald">Ref #LOC-${Math.floor(100000 + Math.random() * 900000)}</span>
          </div>
        `;
      }, 1000);
    });
  });
}

/* ==========================================================================
   5. Who We Connect → Locana → Who We Reach connector curves
   Draws a curve from each left card into the hub and from the hub out to
   each right card. Hidden by CSS on stacked (mobile) layouts.
   ========================================================================== */
function initConduitLinks() {
  const grid = document.querySelector('#who-we-connect .conduit-grid');
  const svg = grid && grid.querySelector('.conduit-links');
  const hub = grid && grid.querySelector('.conduit-hub');
  if (!svg || !hub) return;

  const NS = 'http://www.w3.org/2000/svg';
  const TEAL = '#1AA59A';
  const GOLD = '#E2A93B';

  // Max angle (from horizontal) at which a curve may meet the hub, so curves
  // arrive from the sides and never cross the text beneath the hub.
  const MAX_ANGLE = (38 * Math.PI) / 180;

  const draw = () => {
    if (getComputedStyle(svg).display === 'none') return;
    const g = grid.getBoundingClientRect();
    const h = hub.getBoundingClientRect();
    const cx = h.left + h.width / 2 - g.left;
    const cy = h.top + h.height / 2 - g.top;
    const r = h.width / 2 + 8; // meet the edge of the gold halo

    svg.setAttribute('viewBox', `0 0 ${g.width} ${g.height}`);
    svg.replaceChildren();

    const addPath = (sx, sy, ex, ey, color) => {
      const dx = (ex - sx) * 0.55;
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', `M${sx} ${sy} C${sx + dx} ${sy}, ${ex - dx} ${ey}, ${ex} ${ey}`);
      path.setAttribute('stroke', color);
      svg.appendChild(path);
    };

    // Point on the hub's halo, facing a card at (x, y).
    const onHub = (x, y) => {
      const side = x < cx ? -1 : 1;
      const tilt = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, Math.atan2(y - cy, Math.abs(x - cx))));
      return [cx + side * r * Math.cos(tilt), cy + r * Math.sin(tilt)];
    };

    grid.querySelectorAll('.conduit-left .conduit-item').forEach((card) => {
      const c = card.getBoundingClientRect();
      const sx = c.right - g.left;
      const sy = c.top + c.height / 2 - g.top;
      const [ex, ey] = onHub(sx, sy);
      addPath(sx, sy, ex, ey, TEAL);
    });

    grid.querySelectorAll('.conduit-right .conduit-item').forEach((card) => {
      const c = card.getBoundingClientRect();
      const ex = c.left - g.left;
      const ey = c.top + c.height / 2 - g.top;
      const [sx, sy] = onHub(ex, ey);
      addPath(sx, sy, ex, ey, GOLD);
    });
  };

  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  };

  schedule();
  window.addEventListener('load', schedule);
  if ('ResizeObserver' in window) {
    new ResizeObserver(schedule).observe(grid);
  } else {
    window.addEventListener('resize', schedule);
  }
}
