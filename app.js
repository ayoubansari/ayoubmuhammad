/* ==========================================================================
   Muhammad Ayoub — Main Portfolio Application Controller
   Dynamically hydrates all sections from window.PORTFOLIO_DATA (data/content.js).
   ========================================================================== */

(function () {
  const D = window.PORTFOLIO_DATA;
  if (!D) return;

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* ------------------------------------------------------------------------
     1. Navigation, Mobile Drawer & Scroll Spy
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");
  const drawerBackdrop = document.getElementById("drawer-backdrop");

  function setHeaderState() {
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  }
  window.addEventListener("scroll", setHeaderState, { passive: true });
  setHeaderState();

  function openDrawer() {
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  navToggle?.addEventListener("click", openDrawer);
  drawerClose?.addEventListener("click", closeDrawer);
  drawerBackdrop?.addEventListener("click", closeDrawer);
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  // Active nav highlighting on scroll
  const sections = [...document.querySelectorAll("main section[id]")];
  const allNavLinks = [...document.querySelectorAll(".nav-link, .mobile-nav-link")];
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            allNavLinks.forEach((l) => {
              l.classList.toggle("is-active", l.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ------------------------------------------------------------------------
     2. Hero & Profile Hydration (including CV button & Portrait Photo)
     ------------------------------------------------------------------------ */
  const cvHref = D.profile.cvFile && D.profile.cvFile.trim() ? D.profile.cvFile.trim() : "cv.html";
  const cvIsPdf = /\.pdf$/i.test(cvHref);
  document.querySelectorAll("[data-cv-link]").forEach((a) => {
    a.setAttribute("href", cvHref);
    if (cvIsPdf) {
      a.setAttribute("download", "");
      a.removeAttribute("target");
    } else {
      a.removeAttribute("download");
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    }
  });

  // Portrait photo swap when user configures photoUrl
  const portraitFrame = document.getElementById("portrait-frame");
  if (portraitFrame && D.profile.photoUrl && D.profile.photoUrl.trim()) {
    const img = document.createElement("img");
    img.src = D.profile.photoUrl.trim();
    img.alt = `${D.profile.name} — Professional Portrait`;
    img.className = "portrait-card__img";
    img.onerror = () => img.remove();
    portraitFrame.appendChild(img);
  }

  // Hero metadata
  const heroMeta = document.getElementById("hero-meta");
  if (heroMeta) {
    heroMeta.innerHTML = D.profile.heroMeta
      .map(
        (m) => `
          <div>
            <div class="hero__meta-val">${esc(m.value)}</div>
            <div class="hero__meta-label">${esc(m.label)}</div>
          </div>`
      )
      .join("");
  }

  // Core focus pillars strip (qualitative, no highlighted figures)
  const impactStrip = document.getElementById("impact-stats-grid");
  if (impactStrip && Array.isArray(D.focusPillars)) {
    impactStrip.innerHTML = D.focusPillars
      .map(
        (s) => `
          <div class="impact-stat">
            <div class="impact-stat__val">${esc(s.value)}</div>
            <div class="impact-stat__label">${esc(s.label)}</div>
            <div class="impact-stat__source">${esc(s.source)}</div>
          </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     3. About & Philosophy Principles Switcher
     ------------------------------------------------------------------------ */
  const aboutProse = document.getElementById("about-prose");
  if (aboutProse) {
    aboutProse.innerHTML = D.profile.introduction.map((p) => `<p>${esc(p)}</p>`).join("");
  }

  const aboutHighlights = document.getElementById("about-highlights");
  if (aboutHighlights) {
    aboutHighlights.innerHTML = D.profile.aboutHighlights
      .map(
        (h) => `
          <div class="about-highlight">
            ${window.icon(h.icon)}
            <div>
              <h4>${esc(h.title)}</h4>
              <p>${esc(h.text)}</p>
            </div>
          </div>`
      )
      .join("");
  }

  const philosophyQuote = document.getElementById("philosophy-quote");
  if (philosophyQuote) {
    philosophyQuote.innerHTML = D.profile.philosophy.map((p) => `<p>${esc(p)}</p>`).join("");
  }

  const principlesHost = document.getElementById("principles-cycle");
  const principleDetail = document.getElementById("principle-detail");
  if (principlesHost && principleDetail) {
    principlesHost.innerHTML = D.profile.principles
      .map(
        (pr, idx) => `
          <button type="button" class="principle-pill ${idx === 0 ? "is-active" : ""}" data-idx="${idx}">
            <span class="principle-pill__num">0${idx + 1}</span>
            <span class="principle-pill__name">${esc(pr.name)}</span>
          </button>`
      )
      .join("");

    const showPrinciple = (idx) => {
      const pr = D.profile.principles[idx] || D.profile.principles[0];
      principlesHost.querySelectorAll(".principle-pill").forEach((b, i) => {
        b.classList.toggle("is-active", i === idx);
      });
      principleDetail.innerHTML = `<strong style="color:#f6e6b8;">${esc(pr.name)}:</strong> ${esc(pr.description)}`;
    };

    principlesHost.querySelectorAll(".principle-pill").forEach((btn) => {
      btn.addEventListener("click", () => showPrinciple(Number(btn.dataset.idx)));
    });
    showPrinciple(0);
  }

  /* ------------------------------------------------------------------------
     4. Professional Experience Timeline (Expandable Career Journey)
     ------------------------------------------------------------------------ */
  const timelineHost = document.getElementById("experience-timeline");
  if (timelineHost) {
    const renderExpField = (title, iconName, items) => `
      <div class="exp-field">
        <div class="exp-field__title">${window.icon(iconName)}${esc(title)}</div>
        <ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
      </div>
    `;

    timelineHost.innerHTML = D.experience
      .map(
        (exp, idx) => `
          <article class="exp-card ${exp.current ? "exp-card--current" : ""} ${idx === 0 ? "is-expanded" : ""}">
            <button type="button" class="exp-card__trigger" aria-expanded="${idx === 0}">
              <div>
                <div class="exp-card__org">
                  ${esc(exp.organization)}
                  ${exp.current ? `<span class="badge badge--teal">Current / Most Recent</span>` : ""}
                </div>
                <h3 class="exp-card__role">${esc(exp.role)}</h3>
                <div class="exp-card__meta">
                  <span>${window.icon("calendar")}${esc(exp.period)}</span>
                  <span>${window.icon("mapPin")}${esc(exp.location)}</span>
                </div>
              </div>
              <span class="exp-card__chevron" aria-hidden="true">${window.icon("chevronDown")}</span>
            </button>
            <div class="exp-card__body">
              <p class="exp-card__summary">${esc(exp.summary)}</p>
              <div class="exp-grid">
                ${renderExpField("Strategic Responsibilities", "briefcase", exp.responsibilities)}
                ${renderExpField("Major Achievements", "award", exp.achievements)}
                ${renderExpField("Programmes Managed / Supported", "layers", exp.programmes)}
                ${renderExpField("Systems & Processes Developed", "database", exp.systems)}
                ${renderExpField("Organizational Contributions", "trendingUp", exp.contributions)}
                ${renderExpField("Geographic Coverage", "globe", exp.geography)}
              </div>
            </div>
          </article>`
      )
      .join("");

    timelineHost.querySelectorAll(".exp-card__trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".exp-card");
        const expanded = card.classList.toggle("is-expanded");
        btn.setAttribute("aria-expanded", String(expanded));
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Core Expertise (15 Items with Category Filters)
     ------------------------------------------------------------------------ */
  const expFiltersHost = document.getElementById("expertise-filters");
  const expGridHost = document.getElementById("expertise-grid");
  if (expFiltersHost && expGridHost) {
    const categories = ["All", ...new Set(D.expertise.map((e) => e.category))];
    let activeCat = "All";

    expFiltersHost.innerHTML = categories
      .map((c) => `<button type="button" class="filter-btn ${c === "All" ? "is-active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
      .join("");

    const renderExpertise = () => {
      const list = activeCat === "All" ? D.expertise : D.expertise.filter((e) => e.category === activeCat);
      expGridHost.innerHTML = list
        .map(
          (item) => `
            <article class="expertise-card">
              <div class="expertise-card__top">
                <div class="expertise-card__icon">${window.icon(item.icon)}</div>
                <span class="expertise-card__num">${String(item.id).padStart(2, "0")}</span>
              </div>
              <span class="expertise-card__cat">${esc(item.category)}</span>
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.description)}</p>
            </article>`
        )
        .join("");
    };

    expFiltersHost.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        expFiltersHost.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderExpertise();
      });
    });
    renderExpertise();
  }

  /* ------------------------------------------------------------------------
     6. Portfolio by Organization & Role + Featured Projects + Case Study Modal
     ------------------------------------------------------------------------ */
  const roleTabsHost = document.getElementById("role-portfolio-tabs");
  const rolePanelHost = document.getElementById("role-portfolio-panel");

  const projFiltersHost = document.getElementById("project-filters");
  const projSearch = document.getElementById("project-search");
  const projGrid = document.getElementById("projects-grid");

  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  const modalTitle = document.getElementById("modal-title");
  const modalBadge = document.getElementById("modal-badge");
  const modalClose = document.getElementById("modal-close");
  const modalBackdrop = document.getElementById("modal-backdrop");

  if (roleTabsHost && rolePanelHost && Array.isArray(D.rolePortfolios) && D.rolePortfolios.length) {
    let activeRoleId = D.rolePortfolios[0].id;

    roleTabsHost.innerHTML = D.rolePortfolios
      .map(
        (rp) => `
          <button type="button" class="role-tab ${rp.id === activeRoleId ? "is-active" : ""}" role="tab" aria-selected="${rp.id === activeRoleId}" data-role-tab="${esc(rp.id)}">
            ${esc(rp.shortLabel)}
          </button>`
      )
      .join("");

    const renderRolePanel = (id) => {
      const rp = D.rolePortfolios.find((item) => item.id === id) || D.rolePortfolios[0];
      activeRoleId = rp.id;

      roleTabsHost.querySelectorAll(".role-tab").forEach((btn) => {
        const isActive = btn.dataset.roleTab === activeRoleId;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      const badgeCls =
        rp.badgeTheme === "teal"
          ? "badge--teal"
          : rp.badgeTheme === "gold"
          ? "badge--gold"
          : "badge--navy";

      rolePanelHost.innerHTML = `
        <div class="role-panel__head">
          <div>
            <div class="role-panel__org">${esc(rp.organization)}</div>
            <h3>${esc(rp.role)}</h3>
            <p>${esc(rp.summary)}</p>
          </div>
          <span class="badge ${badgeCls}">${esc(rp.status)}</span>
        </div>
        <div class="role-deliverables">
          ${rp.deliverables
            .map(
              (d) => `
                <article class="deliverable-card">
                  <div class="deliverable-card__top">
                    <h4>${esc(d.programme)}</h4>
                    <span class="badge">${esc(d.status)}</span>
                  </div>
                  <p>${esc(d.scope)}</p>
                  <div class="deliverable-card__foot">
                    <div class="project-card__tags">
                      ${d.tags.map((t) => `<span class="badge badge--teal">${esc(t)}</span>`).join("")}
                    </div>
                    ${
                      d.projectId
                        ? `<button type="button" class="btn btn--ghost btn--sm" data-role-open-project="${esc(d.projectId)}">
                             Case Study ${window.icon("arrowRight")}
                           </button>`
                        : ""
                    }
                  </div>
                </article>`
            )
            .join("")}
        </div>
      `;

      rolePanelHost.querySelectorAll("[data-role-open-project]").forEach((btn) => {
        btn.addEventListener("click", () => openProjectModal(btn.dataset.roleOpenProject));
      });
    };

    roleTabsHost.querySelectorAll(".role-tab").forEach((btn) => {
      btn.addEventListener("click", () => renderRolePanel(btn.dataset.roleTab));
    });

    renderRolePanel(activeRoleId);
  }

  function openProjectModal(projectId) {
    const p = D.projects.find((item) => item.id === projectId);
    if (!p || !modal) return;

    modalBadge.textContent = `${p.code} · ${p.sector}`;
    modalTitle.textContent = p.title;
    modalBody.innerHTML = `
      <div class="modal__section">
        <h4>Organization & Geographic Scope</h4>
        <p><strong>${esc(p.organization)}</strong> — ${esc(p.geography)}</p>
      </div>
      <div class="modal__section">
        <h4>Background</h4>
        <p>${esc(p.background)}</p>
      </div>
      <div class="modal__section">
        <h4>Role & Contribution</h4>
        <p>${esc(p.role)}</p>
      </div>
      <div class="modal__section">
        <h4>Methodology, Scope & Key Workstreams</h4>
        <ul class="modal__list">
          ${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
        </ul>
      </div>
      <div class="modal__section">
        <h4>Tools, Frameworks & Systems Used</h4>
        <div class="project-card__tags">
          ${p.tools.map((t) => `<span class="badge badge--navy">${esc(t)}</span>`).join("")}
        </div>
      </div>
      <div class="modal__section">
        <h4>Key Results & Outcomes</h4>
        <div class="modal__results">
          ${p.results
            .map(
              (r) => `
                <div class="modal__result-card">
                  <strong>${esc(r.value)}</strong>
                  <span>${esc(r.label)}</span>
                </div>`
            )
            .join("")}
        </div>
        ${p.metricsNote ? `<p style="margin-top:0.75rem;font-size:0.8rem;color:#5f7187;">${esc(p.metricsNote)}</p>` : ""}
      </div>
      ${
        p.visualRef
          ? `<div style="padding-top:0.5rem;">
               <a href="#${p.visualRef === "vfm-dashboard" ? "sample-dashboard" : "architecture-explorer"}" class="btn btn--primary btn--sm" data-jump-visual="${esc(p.visualRef)}">
                 Explore Interactive Visualization ${window.icon("arrowRight")}
               </a>
             </div>`
          : ""
      }
    `;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    modalBody.querySelectorAll("[data-jump-visual]").forEach((link) => {
      link.addEventListener("click", () => {
        const ref = link.dataset.jumpVisual;
        closeProjectModal();
        if (ref === "merl-architecture") window.switchArchitectureTab?.("merl");
        if (ref === "mis-architecture") window.switchArchitectureTab?.("mis");
      });
    });
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalClose?.addEventListener("click", closeProjectModal);
  modalBackdrop?.addEventListener("click", closeProjectModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeDrawer();
    }
  });

  if (projFiltersHost && projGrid) {
    const sectors = ["All", ...new Set(D.projects.map((p) => p.sector))];
    let activeSector = "All";
    let searchTerm = "";

    projFiltersHost.innerHTML = sectors
      .map((s) => `<button type="button" class="filter-btn ${s === "All" ? "is-active" : ""}" data-sector="${esc(s)}">${esc(s)}</button>`)
      .join("");

    const renderProjects = () => {
      const q = searchTerm.trim().toLowerCase();
      const filtered = D.projects.filter((p) => {
        const matchSector = activeSector === "All" || p.sector === activeSector;
        const haystack = [p.title, p.organization, p.summary, p.sector, p.tags.join(" "), p.geography]
          .join(" ")
          .toLowerCase();
        return matchSector && (!q || haystack.includes(q));
      });

      if (!filtered.length) {
        projGrid.innerHTML = `<div class="empty-state">No projects match your current filter. Try clearing the search or selecting "All".</div>`;
        return;
      }

      projGrid.innerHTML = filtered
        .map(
          (p) => `
            <article class="project-card ${p.featured && activeSector === "All" && !q ? "project-card--featured" : ""}">
              <div class="project-card__visual project-card__visual--${esc(p.theme)}">
                <div class="project-card__visual-pattern"></div>
                <div class="project-card__visual-top">
                  <span class="badge badge--dark">${esc(p.code)}</span>
                  <span class="badge badge--gold">${esc(p.sector)}</span>
                </div>
                <div style="margin-top:1.3rem;">
                  <div class="project-card__org">${esc(p.organization)}</div>
                  <div class="project-card__visual-title">${esc(p.title)}</div>
                </div>
                <div class="project-card__metrics">
                  ${p.metrics
                    .map(
                      (m) => `
                        <div class="project-metric">
                          <strong>${esc(m.value)}</strong>
                          <span>${esc(m.label)}</span>
                        </div>`
                    )
                    .join("")}
                </div>
              </div>
              <div class="project-card__content">
                <div class="exp-card__meta" style="margin:0;">
                  <span>${window.icon("mapPin")}${esc(p.geography)}</span>
                </div>
                <h3 class="project-card__title">${esc(p.title)}</h3>
                <p class="project-card__desc">${esc(p.summary)}</p>
                <div class="project-card__tags">
                  ${p.tags.map((t) => `<span class="badge badge--teal">${esc(t)}</span>`).join("")}
                </div>
                <div class="project-card__footer">
                  <button type="button" class="btn btn--navy btn--sm" data-open-project="${esc(p.id)}">
                    View Case Study ${window.icon("arrowRight")}
                  </button>
                </div>
              </div>
            </article>`
        )
        .join("");

      projGrid.querySelectorAll("[data-open-project]").forEach((btn) => {
        btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
      });
    };

    projFiltersHost.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSector = btn.dataset.sector;
        projFiltersHost.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderProjects();
      });
    });

    projSearch?.addEventListener("input", (e) => {
      searchTerm = e.target.value;
      renderProjects();
    });

    renderProjects();
  }

  /* ------------------------------------------------------------------------
     7. Interactive MERL & MIS Architecture Explorer
     ------------------------------------------------------------------------ */
  const archHost = document.getElementById("architecture-explorer");
  if (archHost) {
    let activeArch = "merl";
    let activeNodeIdx = 0;

    function renderArchitecture() {
      const arch = D.architectures[activeArch];
      const nodesHost = document.getElementById("arch-flow-nodes");
      const titleEl = document.getElementById("arch-title");
      const subEl = document.getElementById("arch-subtitle");
      const loopEl = document.getElementById("arch-feedback-loop");
      const detailEl = document.getElementById("arch-detail-box");

      titleEl.textContent = arch.title;
      subEl.textContent = arch.subtitle;

      nodesHost.innerHTML = arch.nodes
        .map(
          (n, idx) => `
            <button type="button" class="arch-node ${idx === activeNodeIdx ? "is-active" : ""}" data-node="${idx}">
              <span class="arch-node__step">${esc(n.step)}</span>
              <span class="arch-node__title">${esc(n.title)}</span>
              <span class="arch-node__sub">${esc(n.sub)}</span>
            </button>`
        )
        .join("");

      loopEl.innerHTML = arch.loop
        .map((step, i) => `<span>${esc(step)}</span>${i < arch.loop.length - 1 ? `<span class="arrow">→</span>` : ""}`)
        .join("");

      const currentNode = arch.nodes[activeNodeIdx] || arch.nodes[0];
      detailEl.innerHTML = `
        <h4>${esc(currentNode.step)} — ${esc(currentNode.title)}</h4>
        <p>${esc(currentNode.detail)}</p>
        <div class="arch-detail-tags">
          ${currentNode.tags.map((t) => `<span class="badge badge--navy">${esc(t)}</span>`).join("")}
        </div>
      `;

      nodesHost.querySelectorAll(".arch-node").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeNodeIdx = Number(btn.dataset.node);
          renderArchitecture();
        });
      });

      archHost.querySelectorAll("[data-arch-tab]").forEach((t) => {
        t.classList.toggle("is-active", t.dataset.archTab === activeArch);
      });
    }

    archHost.querySelectorAll("[data-arch-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeArch = tab.dataset.archTab;
        activeNodeIdx = 0;
        renderArchitecture();
      });
    });

    window.switchArchitectureTab = (tabKey) => {
      if (D.architectures[tabKey]) {
        activeArch = tabKey;
        activeNodeIdx = 0;
        renderArchitecture();
      }
    };

    renderArchitecture();
  }

  /* ------------------------------------------------------------------------
     8. Initialize Interactive Sample Dashboard & Geographic Map
     ------------------------------------------------------------------------ */
  window.initSampleDashboard?.();
  window.initExperienceMap?.(D.regions);

  /* ------------------------------------------------------------------------
     9. Digital & Technical Skills
     ------------------------------------------------------------------------ */
  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = D.skills
      .map(
        (group) => `
          <div class="skill-group">
            <div class="skill-group__head">
              <div class="skill-group__icon">${window.icon(group.icon)}</div>
              <div>
                <h3>${esc(group.category)}</h3>
                <p>${esc(group.subtitle)}</p>
              </div>
            </div>
            <div class="skill-items">
              ${group.items
                .map(
                  (item) => `
                    <div class="skill-item">
                      <div class="skill-item__name">
                        <span>${esc(item.name)}</span>
                        <span class="badge">Editable</span>
                      </div>
                      <p class="skill-item__desc">${esc(item.desc)}</p>
                    </div>`
                )
                .join("")}
            </div>
          </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     10. Education & Certifications
     ------------------------------------------------------------------------ */
  const eduList = document.getElementById("edu-timeline");
  if (eduList) {
    eduList.innerHTML = D.education
      .map(
        (e) => `
          <div class="edu-card">
            <div class="edu-card__head">
              <span class="badge badge--navy">${esc(e.meta)}</span>
              <span class="placeholder-note">${esc(e.period)}</span>
            </div>
            <h3>${esc(e.degree)}</h3>
            <div class="edu-card__inst">${esc(e.institution)}</div>
            ${
              e.thesis
                ? `<div class="edu-card__thesis"><strong>Research Thesis</strong>"${esc(e.thesis)}"</div>`
                : ""
            }
          </div>`
      )
      .join("");
  }

  const certList = document.getElementById("cert-list");
  if (certList) {
    certList.innerHTML = D.certifications
      .map(
        (c) => `
          <div class="cert-slot">
            <strong>${esc(c.title)}</strong>
            <span>${esc(c.issuer)}</span>
          </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     11. Donor & Development Sector Partner Grid
     ------------------------------------------------------------------------ */
  const partnersGrid = document.getElementById("partners-grid");
  if (partnersGrid) {
    partnersGrid.innerHTML = D.partners
      .map(
        (p) => `
          <div class="partner-tile">
            <div class="partner-tile__acronym">${esc(p.acronym)}</div>
            <div class="partner-tile__name">${esc(p.name)}</div>
          </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     12. Insights, Knowledge & Thought Leadership
     ------------------------------------------------------------------------ */
  const insFilters = document.getElementById("insight-filters");
  const insSearch = document.getElementById("insight-search");
  const insGrid = document.getElementById("insights-grid");
  if (insFilters && insGrid) {
    const cats = ["All", ...D.insightCategories];
    let activeInsCat = "All";
    let insQuery = "";

    insFilters.innerHTML = cats
      .map((c) => `<button type="button" class="filter-btn ${c === "All" ? "is-active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
      .join("");

    const renderInsights = () => {
      const q = insQuery.trim().toLowerCase();
      const filtered = D.insights.filter((i) => {
        const matchCat = activeInsCat === "All" || i.category === activeInsCat;
        const text = `${i.title} ${i.excerpt} ${i.category} ${i.format}`.toLowerCase();
        return matchCat && (!q || text.includes(q));
      });

      if (!filtered.length) {
        insGrid.innerHTML = `<div class="empty-state">No insights match the selected category or search query.</div>`;
        return;
      }

      insGrid.innerHTML = filtered
        .map(
          (i) => `
            <article class="insight-card">
              <div class="insight-card__meta">
                <span class="insight-card__cat">${esc(i.category)}</span>
                <span class="badge">${esc(i.format)}</span>
              </div>
              <h3>${esc(i.title)}</h3>
              <p>${esc(i.excerpt)}</p>
              <div class="insight-card__footer">
                <span>${esc(i.date)}</span>
                ${
                  i.downloadUrl
                    ? `<a href="${esc(i.downloadUrl)}" class="btn btn--ghost btn--sm" download>${window.icon("download")} Download</a>`
                    : `<span class="placeholder-note">Document pending</span>`
                }
              </div>
            </article>`
        )
        .join("");
    };

    insFilters.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeInsCat = btn.dataset.cat;
        insFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderInsights();
      });
    });

    insSearch?.addEventListener("input", (e) => {
      insQuery = e.target.value;
      renderInsights();
    });

    renderInsights();
  }

  /* ------------------------------------------------------------------------
     13. Contact Information & Form Submission
     ------------------------------------------------------------------------ */
  const contactList = document.getElementById("contact-info-list");
  if (contactList) {
    const emailVal = D.profile.email.trim();
    const liVal = D.profile.linkedinUrl.trim();
    contactList.innerHTML = `
      <div class="contact-item">
        <div class="contact-item__icon">${window.icon("mail")}</div>
        <div>
          <div class="contact-item__label">Professional Email</div>
          ${
            emailVal
              ? `<a class="contact-item__val" href="mailto:${esc(emailVal)}">${esc(emailVal)}</a>`
              : `<div class="contact-item__val contact-item__val--placeholder">${esc(D.profile.emailPlaceholder)}</div>`
          }
        </div>
      </div>
      <div class="contact-item">
        <div class="contact-item__icon">${window.icon("linkedin")}</div>
        <div>
          <div class="contact-item__label">LinkedIn Profile</div>
          ${
            liVal
              ? `<a class="contact-item__val" href="${esc(liVal)}" target="_blank" rel="noopener">Connect on LinkedIn ↗</a>`
              : `<div class="contact-item__val contact-item__val--placeholder">${esc(D.profile.linkedinPlaceholder)}</div>`
          }
        </div>
      </div>
      <div class="contact-item">
        <div class="contact-item__icon">${window.icon("mapPin")}</div>
        <div>
          <div class="contact-item__label">Location</div>
          <div class="contact-item__val">${esc(D.profile.location)}</div>
        </div>
      </div>
    `;
  }

  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (form && statusEl) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = form.querySelector("#cf-name").value.trim();
      const email = form.querySelector("#cf-email").value.trim();
      const subject = form.querySelector("#cf-subject").value;
      const message = form.querySelector("#cf-message").value.trim();

      if (!name || !email || !message) {
        statusEl.className = "form-status is-visible form-status--error";
        statusEl.textContent = "Please complete your name, email address, and message.";
        return;
      }

      if (D.profile.formEndpoint && D.profile.formEndpoint.trim()) {
        try {
          const res = await fetch(D.profile.formEndpoint.trim(), {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, email, subject, message })
          });
          if (!res.ok) throw new Error("Submission failed");
          statusEl.className = "form-status is-visible form-status--success";
          statusEl.textContent = "Thank you — your message has been sent successfully.";
          form.reset();
        } catch {
          statusEl.className = "form-status is-visible form-status--error";
          statusEl.textContent = "Unable to send right now. Please try again or reach out via direct email.";
        }
        return;
      }

      if (D.profile.email && D.profile.email.trim()) {
        const mailto = `mailto:${encodeURIComponent(D.profile.email.trim())}?subject=${encodeURIComponent(
          `[Portfolio Inquiry] ${subject} — ${name}`
        )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
        window.location.href = mailto;
        statusEl.className = "form-status is-visible form-status--success";
        statusEl.textContent = "Your email client should open with a pre-filled message draft.";
      } else {
        statusEl.className = "form-status is-visible form-status--success";
        statusEl.textContent =
          "Message validated! To receive submissions directly, add your email or form endpoint (e.g., Formspree) inside data/content.js.";
      }
    });
  }

  /* ------------------------------------------------------------------------
     14. Footer Year & Scroll Reveal
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
