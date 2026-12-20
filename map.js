/* ==========================================================================
   Interactive Pakistan & Afghanistan Geographic Experience Map (Offline SVG)
   Stylized schematic cartography for clean executive presentation.
   ========================================================================== */

window.initExperienceMap = function (regions) {
  const svgHost = document.getElementById("geo-map-svg");
  const btnsHost = document.getElementById("geo-region-buttons");
  const detailHost = document.getElementById("geo-region-detail");
  if (!svgHost || !btnsHost || !detailHost || !regions || !regions.length) return;

  let activeId = regions[0].id;

  const markersSvg = regions
    .map((r) => {
      const dx = r.labelOffset?.dx ?? 12;
      const dy = r.labelOffset?.dy ?? 4;
      const anchor = r.labelOffset?.anchor ?? "start";
      const shortName = r.id === "pakistan-other" ? "Other Areas (PK)" : r.name;
      return `
        <g class="map-marker" data-region="${r.id}" tabindex="0" role="button" aria-label="View experience in ${r.name}">
          <circle class="map-marker__pulse" cx="${r.x}" cy="${r.y}" r="8"></circle>
          <circle class="map-marker__dot" cx="${r.x}" cy="${r.y}" r="6.5" fill="#129492" stroke="#ffffff" stroke-width="2"></circle>
          <text class="map-marker__label" x="${r.x + dx}" y="${r.y + dy}" text-anchor="${anchor}">${shortName}</text>
        </g>
      `;
    })
    .join("");

  svgHost.innerHTML = `
    <svg viewBox="0 0 600 470" role="img" aria-label="Schematic map of Pakistan and Afghanistan showing programme experience locations">
      <defs>
        <pattern id="mapGrid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
        </pattern>
        <linearGradient id="pkFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1b4d6d"/>
          <stop offset="100%" stop-color="#0f344d"/>
        </linearGradient>
        <linearGradient id="afFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#193452"/>
          <stop offset="100%" stop-color="#122740"/>
        </linearGradient>
      </defs>

      <rect width="600" height="470" fill="url(#mapGrid)" rx="12"/>

      <!-- Stylized Afghanistan Polygon -->
      <path d="M 88,216 L 106,174 L 154,142 L 222,126 L 284,116 L 348,108 L 368,122 L 320,148 L 288,188 L 264,228 L 228,256 L 182,272 L 138,266 L 100,248 Z"
            fill="url(#afFill)" stroke="rgba(255,255,255,0.28)" stroke-width="1.4" stroke-linejoin="round"/>
      <text x="192" y="232" font-size="11" letter-spacing="2.2" fill="rgba(255,255,255,0.38)" font-weight="700" text-anchor="middle">AFGHANISTAN</text>

      <!-- Stylized Pakistan Polygon -->
      <path d="M 348,108 L 392,88 L 448,80 L 492,102 L 502,136 L 468,164 L 446,192 L 456,226 L 442,278 L 406,322 L 372,374 L 336,414 L 296,422 L 254,404 L 222,382 L 194,358 L 192,326 L 236,288 L 264,228 L 288,188 L 320,148 Z"
            fill="url(#pkFill)" stroke="rgba(126,226,224,0.65)" stroke-width="1.8" stroke-linejoin="round"/>

      <!-- Subtle Northern Highlight (GB & Chitral region) -->
      <path d="M 344,118 L 392,94 L 446,86 L 484,106 L 490,132 L 460,156 L 420,156 L 382,148 L 348,144 Z"
            fill="rgba(13,124,123,0.28)" stroke="rgba(196,162,88,0.45)" stroke-width="1" stroke-dasharray="4 3"/>

      <!-- Stylized River Arc (Indus line) -->
      <path d="M 465,126 C 425,138 398,175 380,225 C 358,284 342,334 316,406"
            fill="none" stroke="rgba(126,226,224,0.22)" stroke-width="2" stroke-linecap="round"/>

      <text x="366" y="305" font-size="13" letter-spacing="3.5" fill="rgba(255,255,255,0.28)" font-weight="700" text-anchor="middle">PAKISTAN</text>

      <!-- Knowledge Sharing Link (Islamabad <-> Afghanistan) -->
      <path d="M 396,214 Q 305,180 205,202"
            fill="none" stroke="#c4a258" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.72"/>

      <!-- Corridor Line (GB <-> Chitral <-> Islamabad) -->
      <path d="M 356,132 L 432,120 L 396,214 L 382,238 L 325,355"
            fill="none" stroke="rgba(126,226,224,0.48)" stroke-width="1.2" stroke-dasharray="3 4"/>

      <!-- Sea hint -->
      <text x="275" y="450" font-size="10" letter-spacing="2" fill="rgba(255,255,255,0.28)" text-anchor="middle">ARABIAN SEA</text>

      <!-- Interactive Markers -->
      ${markersSvg}
    </svg>
  `;

  btnsHost.innerHTML = regions
    .map(
      (r) =>
        `<button type="button" class="map-region-btn" data-region="${r.id}">${
          r.id === "pakistan-other" ? "Other Areas (PK)" : r.name
        }</button>`
    )
    .join("");

  function selectRegion(id) {
    const region = regions.find((r) => r.id === id) || regions[0];
    activeId = region.id;

    svgHost.querySelectorAll(".map-marker").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.region === activeId);
    });

    btnsHost.querySelectorAll(".map-region-btn").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.region === activeId);
    });

    detailHost.innerHTML = `
      <span class="badge badge--teal" style="align-self:flex-start;">${region.tag}</span>
      <h3>${region.name}</h3>
      <p>${region.summary}</p>
      <ul>
        ${region.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
    `;
  }

  svgHost.querySelectorAll(".map-marker").forEach((marker) => {
    marker.addEventListener("click", () => selectRegion(marker.dataset.region));
    marker.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectRegion(marker.dataset.region);
      }
    });
  });

  btnsHost.querySelectorAll(".map-region-btn").forEach((btn) => {
    btn.addEventListener("click", () => selectRegion(btn.dataset.region));
  });

  selectRegion(activeId);
};
