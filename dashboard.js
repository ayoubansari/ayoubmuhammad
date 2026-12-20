/* ==========================================================================
   Interactive Sample Programme Performance & VfM Dashboard
   --------------------------------------------------------------------------
   ALL FIGURES IN THIS FILE ARE CLEARLY LABELLED ILLUSTRATIVE SAMPLE DATA
   for demonstrating dashboard architecture and analytical capability.
   They are NOT actual programme results.
   ========================================================================== */

(function () {
  const SAMPLE_DATASETS = {
    all: {
      label: "All Sample Regions",
      quarters: ["Q1", "Q2", "Q3", "Q4"],
      kpis: {
        costPerBeneficiary: "$18.40",
        costPerBeneficiaryDelta: "Illustrative -8% vs. baseline unit cost",
        costPerReferral: "$42.10",
        costPerReferralDelta: "Illustrative -5% QoQ variance",
        conversionRate: "64%",
        conversionDelta: "Screening-to-referral conversion (sample)",
        indicativeRoi: "2.6x",
        roiDelta: "Illustrative SROI ratio (sample model)"
      },
      trend: {
        female: [420, 510, 630, 740],
        male: [360, 440, 520, 610],
        other: [25, 32, 38, 46]
      },
      funnel: [
        { stage: "Community Outreach / Contacts", count: 4200, pct: 100 },
        { stage: "Structured Screening Completed", count: 2150, pct: 51 },
        { stage: "Identified for Referral", count: 980, pct: 23 },
        { stage: "Completed Referral / Follow-Up", count: 627, pct: 15 }
      ],
      vfm: [
        { dim: "Economy", score: 82, note: "Illustrative unit input procurement benchmark" },
        { dim: "Efficiency", score: 78, note: "Illustrative output delivery per resource unit" },
        { dim: "Effectiveness", score: 74, note: "Illustrative outcome completion trend" },
        { dim: "Equity", score: 85, note: "Illustrative gender & remote-area reach index" }
      ]
    },
    gb: {
      label: "Gilgit-Baltistan (Sample)",
      quarters: ["Q1", "Q2", "Q3", "Q4"],
      kpis: {
        costPerBeneficiary: "$17.90",
        costPerBeneficiaryDelta: "Illustrative -9% vs. baseline unit cost",
        costPerReferral: "$40.50",
        costPerReferralDelta: "Illustrative -6% QoQ variance",
        conversionRate: "67%",
        conversionDelta: "Screening-to-referral conversion (sample)",
        indicativeRoi: "2.8x",
        roiDelta: "Illustrative SROI ratio (sample model)"
      },
      trend: {
        female: [230, 285, 345, 410],
        male: [195, 240, 280, 330],
        other: [14, 18, 22, 26]
      },
      funnel: [
        { stage: "Community Outreach / Contacts", count: 2350, pct: 100 },
        { stage: "Structured Screening Completed", count: 1210, pct: 51 },
        { stage: "Identified for Referral", count: 550, pct: 23 },
        { stage: "Completed Referral / Follow-Up", count: 369, pct: 16 }
      ],
      vfm: [
        { dim: "Economy", score: 84, note: "Illustrative unit input procurement benchmark" },
        { dim: "Efficiency", score: 81, note: "Illustrative output delivery per resource unit" },
        { dim: "Effectiveness", score: 77, note: "Illustrative outcome completion trend" },
        { dim: "Equity", score: 88, note: "Illustrative gender & remote-area reach index" }
      ]
    },
    chitral: {
      label: "Chitral (Sample)",
      quarters: ["Q1", "Q2", "Q3", "Q4"],
      kpis: {
        costPerBeneficiary: "$19.60",
        costPerBeneficiaryDelta: "Illustrative -6% vs. baseline unit cost",
        costPerReferral: "$44.80",
        costPerReferralDelta: "Illustrative -3% QoQ variance",
        conversionRate: "60%",
        conversionDelta: "Screening-to-referral conversion (sample)",
        indicativeRoi: "2.3x",
        roiDelta: "Illustrative SROI ratio (sample model)"
      },
      trend: {
        female: [120, 145, 180, 210],
        male: [105, 130, 155, 180],
        other: [7, 9, 10, 13]
      },
      funnel: [
        { stage: "Community Outreach / Contacts", count: 1200, pct: 100 },
        { stage: "Structured Screening Completed", count: 610, pct: 51 },
        { stage: "Identified for Referral", count: 280, pct: 23 },
        { stage: "Completed Referral / Follow-Up", count: 168, pct: 14 }
      ],
      vfm: [
        { dim: "Economy", score: 79, note: "Illustrative terrain-adjusted unit benchmark" },
        { dim: "Efficiency", score: 73, note: "Illustrative output delivery per resource unit" },
        { dim: "Effectiveness", score: 70, note: "Illustrative outcome completion trend" },
        { dim: "Equity", score: 84, note: "Illustrative gender & remote-area reach index" }
      ]
    },
    other: {
      label: "Other Regions (Sample)",
      quarters: ["Q1", "Q2", "Q3", "Q4"],
      kpis: {
        costPerBeneficiary: "$18.10",
        costPerBeneficiaryDelta: "Illustrative -7% vs. baseline unit cost",
        costPerReferral: "$41.90",
        costPerReferralDelta: "Illustrative -4% QoQ variance",
        conversionRate: "60%",
        conversionDelta: "Screening-to-referral conversion (sample)",
        indicativeRoi: "2.5x",
        roiDelta: "Illustrative SROI ratio (sample model)"
      },
      trend: {
        female: [70, 80, 105, 120],
        male: [60, 70, 85, 100],
        other: [4, 5, 6, 7]
      },
      funnel: [
        { stage: "Community Outreach / Contacts", count: 650, pct: 100 },
        { stage: "Structured Screening Completed", count: 330, pct: 51 },
        { stage: "Identified for Referral", count: 150, pct: 23 },
        { stage: "Completed Referral / Follow-Up", count: 90, pct: 14 }
      ],
      vfm: [
        { dim: "Economy", score: 80, note: "Illustrative unit input procurement benchmark" },
        { dim: "Efficiency", score: 75, note: "Illustrative output delivery per resource unit" },
        { dim: "Effectiveness", score: 71, note: "Illustrative outcome completion trend" },
        { dim: "Equity", score: 79, note: "Illustrative gender & remote-area reach index" }
      ]
    }
  };

  function renderStackedBarChart(container, data, disagg) {
    const W = 520;
    const H = 225;
    const padL = 44;
    const padR = 16;
    const padT = 18;
    const padB = 34;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;

    const totals = data.quarters.map((_, i) => {
      if (disagg === "female") return data.trend.female[i];
      if (disagg === "male") return data.trend.male[i];
      return data.trend.female[i] + data.trend.male[i] + data.trend.other[i];
    });
    const maxVal = Math.max(...totals, 100) * 1.15;

    const gridLines = [0, 0.25, 0.5, 0.75, 1]
      .map((r) => {
        const y = padT + chartH - r * chartH;
        const val = Math.round(maxVal * r);
        return `
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#e6ecf2" stroke-width="1"/>
          <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="#6b7c93">${val}</text>
        `;
      })
      .join("");

    const barGroupW = chartW / data.quarters.length;
    const barW = Math.min(54, barGroupW * 0.52);

    const bars = data.quarters
      .map((q, i) => {
        const x = padL + barGroupW * i + (barGroupW - barW) / 2;
        const f = data.trend.female[i];
        const m = data.trend.male[i];
        const o = data.trend.other[i];

        let rects = "";
        let total = 0;

        if (disagg === "all") {
          const hF = (f / maxVal) * chartH;
          const hM = (m / maxVal) * chartH;
          const hO = (o / maxVal) * chartH;
          const yF = padT + chartH - hF;
          const yM = yF - hM;
          const yO = yM - hO;
          rects = `
            <rect x="${x}" y="${yF}" width="${barW}" height="${hF}" fill="#0d7c7b" rx="2"><title>${q} Female: ${f} (sample)</title></rect>
            <rect x="${x}" y="${yM}" width="${barW}" height="${hM}" fill="#0b1f3a"><title>${q} Male: ${m} (sample)</title></rect>
            <rect x="${x}" y="${yO}" width="${barW}" height="${hO}" fill="#c4a258" rx="2"><title>${q} Unspecified/Other: ${o} (sample)</title></rect>
          `;
          total = f + m + o;
        } else if (disagg === "female") {
          const hF = (f / maxVal) * chartH;
          const yF = padT + chartH - hF;
          rects = `<rect x="${x}" y="${yF}" width="${barW}" height="${hF}" fill="#0d7c7b" rx="4"><title>${q} Female: ${f} (sample)</title></rect>`;
          total = f;
        } else {
          const hM = (m / maxVal) * chartH;
          const yM = padT + chartH - hM;
          rects = `<rect x="${x}" y="${yM}" width="${barW}" height="${hM}" fill="#0b1f3a" rx="4"><title>${q} Male: ${m} (sample)</title></rect>`;
          total = m;
        }

        const topY = padT + chartH - (total / maxVal) * chartH - 6;
        return `
          ${rects}
          <text x="${x + barW / 2}" y="${topY}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#102a43">${total}</text>
          <text x="${x + barW / 2}" y="${H - 12}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#425268">${q}</text>
        `;
      })
      .join("");

    const legend =
      disagg === "all"
        ? `
          <div style="display:flex;flex-wrap:wrap;gap:1rem;margin-top:0.55rem;font-size:0.76rem;color:#425268;">
            <span style="display:inline-flex;align-items:center;gap:0.38rem;"><i style="width:10px;height:10px;border-radius:2px;background:#0d7c7b;display:inline-block;"></i>Female</span>
            <span style="display:inline-flex;align-items:center;gap:0.38rem;"><i style="width:10px;height:10px;border-radius:2px;background:#0b1f3a;display:inline-block;"></i>Male</span>
            <span style="display:inline-flex;align-items:center;gap:0.38rem;"><i style="width:10px;height:10px;border-radius:2px;background:#c4a258;display:inline-block;"></i>Other / Unspecified</span>
          </div>`
        : "";

    container.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Illustrative quarterly disaggregated reach chart">
        ${gridLines}
        ${bars}
      </svg>
      ${legend}
    `;
  }

  window.initSampleDashboard = function () {
    const root = document.getElementById("sample-dashboard");
    if (!root) return;

    const regionSelect = root.querySelector("#dash-region");
    const disaggSelect = root.querySelector("#dash-disagg");
    const kpiContainer = root.querySelector("#dash-kpis");
    const trendContainer = root.querySelector("#dash-trend");
    const funnelContainer = root.querySelector("#dash-funnel");
    const vfmContainer = root.querySelector("#dash-vfm");

    function update() {
      const regionKey = regionSelect.value;
      const disagg = disaggSelect.value;
      const data = SAMPLE_DATASETS[regionKey] || SAMPLE_DATASETS.all;

      kpiContainer.innerHTML = `
        <div class="kpi-card">
          <div class="kpi-card__label">Cost per Beneficiary</div>
          <div class="kpi-card__value">${data.kpis.costPerBeneficiary}</div>
          <div class="kpi-card__delta">${data.kpis.costPerBeneficiaryDelta}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__label">Cost per Referral</div>
          <div class="kpi-card__value">${data.kpis.costPerReferral}</div>
          <div class="kpi-card__delta">${data.kpis.costPerReferralDelta}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__label">Screening → Referral</div>
          <div class="kpi-card__value">${data.kpis.conversionRate}</div>
          <div class="kpi-card__delta">${data.kpis.conversionDelta}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__label">Indicative ROI</div>
          <div class="kpi-card__value">${data.kpis.indicativeRoi}</div>
          <div class="kpi-card__delta">${data.kpis.roiDelta}</div>
        </div>
      `;

      renderStackedBarChart(trendContainer, data, disagg);

      funnelContainer.innerHTML = data.funnel
        .map(
          (row) => `
            <div>
              <div class="funnel-row__head">
                <span>${row.stage}</span>
                <span>${row.count.toLocaleString()} (${row.pct}%)</span>
              </div>
              <div class="funnel-bar">
                <div class="funnel-bar__fill" style="width:${row.pct}%"></div>
              </div>
            </div>
          `
        )
        .join("");

      vfmContainer.innerHTML = data.vfm
        .map(
          (item) => `
            <div class="vfm-item">
              <div class="vfm-item__head">
                <strong>${item.dim}</strong>
                <span>${item.score}/100</span>
              </div>
              <div class="vfm-meter">
                <div class="vfm-meter__fill" style="width:${item.score}%"></div>
              </div>
              <p>${item.note}</p>
            </div>
          `
        )
        .join("");
    }

    regionSelect.addEventListener("change", update);
    disaggSelect.addEventListener("change", update);
    update();
  };
})();
