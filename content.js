/* ==========================================================================
   MUHAMMAD AYOUB — PORTFOLIO CONTENT DATA STORE (Single Source of Truth)
   --------------------------------------------------------------------------
   Edit this file to update text, add experience entries, projects, skills,
   certifications, publications, profile photo, CV file, or contact links.
   Both index.html and cv.html read dynamically from this file — no rebuild
   is required. Save the file and refresh your browser to see changes.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Muhammad Ayoub",
    monogram: "MA",
    shortRole: "Senior MERL & Programme Management",
    headline:
      "Senior MERL & Development Programme Management Professional",
    headlineExtended:
      "Monitoring, Evaluation, Research & Learning | Digital Transformation | Evidence-Based Decision-Making",
    tagline:
      "Turning Evidence into Impact. Strengthening Systems. Driving Sustainable Development.",
    location: "Pakistan",
    // Set to "assets/profile.jpg" once you place your headshot in the assets folder.
    photoUrl: "",
    // Set to "assets/Muhammad-Ayoub-CV.pdf" to download a real PDF directly.
    // While blank, the "Download My CV" button opens the dynamic print-to-PDF CV (cv.html).
    cvFile: "",
    // Contact placeholders — replace with your actual verified details (never invent URLs).
    email: "",
    emailPlaceholder: "[Add professional email in data/content.js]",
    linkedinUrl: "",
    linkedinPlaceholder: "[Add LinkedIn profile URL in data/content.js]",
    phone: "",
    phonePlaceholder: "[Optional phone number]",
    // Optional form endpoint (e.g., Formspree URL). Leave blank for built-in mailto/draft workflow.
    formEndpoint: "",
    heroSummary:
      "A development-sector professional with over a decade of management-level experience in Monitoring, Evaluation, Research, Information Management, and programme performance across humanitarian assistance, community development, public health, disaster risk reduction, and mental health programmes in Pakistan.",
    heroMeta: [
      { value: "Management-Level", label: "MERL & programme leadership experience" },
      { value: "Multi-Sector", label: "Health, Mental Health, DRR, WASH & Habitat" },
      { value: "Pakistan & Region", label: "Field, regional & national-level systems" }
    ],
    introduction: [
      "A development-sector professional with over a decade of management-level experience in Monitoring, Evaluation, Research, Information Management, and programme performance, working across humanitarian assistance, community development, public health, disaster risk reduction, and mental health programmes in Pakistan.",
      "Experienced in designing organization-wide MERL frameworks, results-based management systems, digital monitoring platforms, performance dashboards, donor reporting mechanisms, and evidence-based programme management approaches.",
      "Combines strategic leadership, technical expertise, field experience, and data-driven decision-making to strengthen programme quality, accountability, effectiveness, and sustainable development outcomes."
    ],
    aboutHighlights: [
      {
        icon: "target",
        title: "Strategic MERL Leadership",
        text: "Organization-wide frameworks, results chains, and learning mechanisms aligned with donor standards."
      },
      {
        icon: "database",
        title: "Digital Information Systems",
        text: "Centralized MIS, HMIS/CMS integration, automated validation, and executive BI dashboards."
      },
      {
        icon: "shield",
        title: "Humanitarian & Resilience",
        text: "Rapid response monitoring, DRR/CBDRM, reconstruction, WASH, and school safety systems."
      },
      {
        icon: "heartPulse",
        title: "Public & Mental Health",
        text: "Outcome monitoring, clinical screening metrics (PHQ-9/GAD-7), and partner reporting quality."
      }
    ],
    philosophy: [
      "I believe effective development programmes require more than implementation and reporting. They require strong evidence, accountable systems, meaningful community participation, continuous learning, and informed management decisions.",
      "My approach combines field-level understanding with strategic programme oversight, using data and digital systems to improve programme effectiveness, institutional performance and sustainable impact."
    ],
    principles: [
      {
        name: "Evidence",
        description:
          "Grounding every management and policy decision in validated, disaggregated, and methodologically sound field data rather than assumption or anecdote."
      },
      {
        name: "Accountability",
        description:
          "Maintaining transparent reporting, rigorous indicator tracking, donor compliance, and responsive feedback mechanisms for the communities served."
      },
      {
        name: "Learning",
        description:
          "Embedding structured reflection, evaluations, and adaptive management cycles so lessons learnt directly strengthen ongoing programme design."
      },
      {
        name: "Innovation",
        description:
          "Leveraging practical digital platforms, centralized MIS architecture, and interactive analytics to reduce reporting friction and improve data timeliness."
      },
      {
        name: "Impact",
        description:
          "Connecting daily inputs and outputs to meaningful, measurable, and sustainable improvements in community wellbeing and institutional resilience."
      }
    ]
  },

  // Qualitative focus pillars displayed below the hero (no highlighted figures).
  focusPillars: [
    {
      value: "MERL & RBM",
      label: "Frameworks, ToC & Methodologies",
      source: "Results-based systems across multi-partner programmes"
    },
    {
      value: "Digital MIS",
      label: "Information Management & BI",
      source: "Centralized platforms, data validation & dashboards"
    },
    {
      value: "Health & MH",
      label: "Public, Community & Mental Health",
      source: "IMHP, Sehat Ka Safar, Elderly Care & CASI"
    },
    {
      value: "DRR & WASH",
      label: "Humanitarian Response & Resilience",
      source: "Emergency monitoring, recovery & school safety"
    }
  ],

  /* ------------------------------------------------------------------------
     PROFESSIONAL EXPERIENCE
     Do not fabricate dates, budgets, or unverified metrics. Edit placeholders
     inside brackets with exact verified information when ready.
     ------------------------------------------------------------------------ */
  experience: [
    {
      id: "akhsp-merl",
      organization: "Aga Khan Health Service, Pakistan (AKHS,P)",
      role: "MERL Manager (Monitoring, Evaluation, Research and Learning)",
      period: "Current Role · [Add Start Date – Present]",
      location: "[Add Duty Station — e.g., Gilgit / Islamabad / Regional]",
      current: true,
      summary:
        "Currently leading MERL system design, tools, and methodologies across multiple community health and development programmes at AKHS,P. Developed the Theory of Change, Results Framework, and MERL tools and methodologies for the Integrated Mental Health Programme (IMHP), and currently developing standardized MERL systems, tools, and methodologies for Sehat Ka Safar, Elderly Care, and CASI.",
      responsibilities: [
        "Developed the Theory of Change (ToC), Results Framework, and comprehensive MERL tools and methodologies for the Integrated Mental Health Programme (IMHP).",
        "Currently developing standardized MERL systems, tools, and methodologies across Sehat Ka Safar, Elderly Care, and CASI.",
        "Standardize partner reporting mechanisms, data validation protocols, and routine performance reviews across programmes.",
        "Integrate monitoring, evaluation, and learning findings directly into adaptive programme management."
      ],
      achievements: [
        "Established Theory of Change (ToC), Results Framework, and MERL tools and methodologies for the Integrated Mental Health Programme (IMHP).",
        "Advancing cross-programme MERL standardization across Sehat Ka Safar, Elderly Care, and CASI.",
        "[Add additional verified role-specific achievements]"
      ],
      programmes: [
        "Integrated Mental Health Programme (IMHP) — multi-partner initiative",
        "Sehat Ka Safar — standardized MERL system, tools & methodologies (current)",
        "Elderly Care — standardized MERL system, tools & methodologies (current)",
        "CASI — standardized MERL system, tools & methodologies (current)"
      ],
      systems: [
        "Programme Theory of Change (ToC), Results Frameworks & Indicator Reference Sheets",
        "Standardized cross-programme MERL tools, methodologies & reporting templates",
        "Centralized performance dashboards and mental health helpline call-log systems",
        "PHQ-9 / GAD-7 outcome monitoring, Kirkpatrick training evaluation & VfM frameworks"
      ],
      contributions: [
        "Harmonizing monitoring standards and indicator governance across diverse AKHS,P health programmes.",
        "Strengthening evidence-based decision-making across internal teams and partner organizations."
      ],
      geography: ["Gilgit-Baltistan", "Chitral", "[Add other areas covered by Sehat Ka Safar, Elderly Care & CASI]"]
    },
    {
      id: "akahp-manager",
      organization: "Aga Khan Agency for Habitat, Pakistan (AKAHP)",
      role: "Manager Information Management and Monitoring & Evaluation",
      period: "[Add Employment Dates]",
      location: "[Add Duty Station]",
      current: false,
      summary:
        "Directed organizational information management and monitoring & evaluation functions, spearheading digital MIS transformation and regional performance tracking across habitat, DRR, WASH, and resilience programmes.",
      responsibilities: [
        "Lead the development, rollout, and institutionalization of organization-wide M&E and information management systems.",
        "Oversee regional data integration, quality verification, and management performance reporting.",
        "Build staff capacity on digital monitoring tools, data workflows, and indicator interpretation."
      ],
      achievements: [
        "Led development and implementation of a PHP-based organizational Management Information System (MIS).",
        "Facilitated knowledge and experience sharing on MIS architecture with AKAH Afghanistan.",
        "Oversaw monitoring portfolios covering WASH, habitat resilience, disaster risk reduction, and emergency response programmes."
      ],
      programmes: [
        "WASH, habitat resilience, and disaster risk reduction portfolios",
        "Emergency response and recovery monitoring (including 2022 flood response)",
        "[Add additional programme names]"
      ],
      systems: [
        "PHP-based centralized Management Information System (MIS)",
        "Regional office data integration pipelines and monitoring dashboards",
        "Standardized digital data collection templates and reporting workflows"
      ],
      contributions: [
        "Advanced institutional shift from fragmented spreadsheets toward centralized, auditable data systems.",
        "Enhanced cross-regional learning and technical collaboration within the AKAH network."
      ],
      geography: ["Pakistan (multiple regions)", "Gilgit-Baltistan", "Chitral", "Afghanistan (knowledge sharing)"]
    },
    {
      id: "akahp-am",
      organization: "Aga Khan Agency for Habitat, Pakistan (AKAHP)",
      role: "Assistant Manager Monitoring, Evaluation and Research",
      period: "[Add Employment Dates]",
      location: "[Add Duty Station]",
      current: false,
      summary:
        "Supported design and execution of monitoring, evaluation, research, and reporting systems across community resilience, DRR, shelter, and emergency response initiatives.",
      responsibilities: [
        "Coordinate routine monitoring plans, assessments, and data quality audits with regional teams.",
        "Support donor reporting, indicator consolidation, and analytical briefs for programme leadership.",
        "[Add additional specific responsibilities]"
      ],
      achievements: [
        "[Add verified role-specific achievements]"
      ],
      programmes: [
        "Disaster risk reduction, housing, WASH, and community resilience initiatives",
        "[Add specific project titles]"
      ],
      systems: [
        "Monitoring trackers, assessment instruments, and structured donor reporting sheets",
        "[Add specific tools deployed]"
      ],
      contributions: [
        "Strengthened linkages between field-level assessments and management-level planning.",
        "[Add specific organizational contributions]"
      ],
      geography: ["[Add specific programme regions]"]
    },
    {
      id: "focus-ho",
      organization: "FOCUS Humanitarian Assistance Pakistan",
      role: "Assistant Manager Monitoring, Evaluation and Research (Head Office)",
      period: "[Add Employment Dates]",
      location: "Head Office, Islamabad",
      current: false,
      summary:
        "Coordinated head-office MER functions, aggregating field monitoring data, donor reports, emergency response tracking, and strategic DRR documentation across Pakistan.",
      responsibilities: [
        "Consolidate national monitoring outputs and ensure alignment with donor and institutional reporting requirements.",
        "Support programme evaluations, needs assessments, and post-distribution monitoring protocols.",
        "Coordinate emergency response information management during major humanitarian events."
      ],
      achievements: [
        "Supported monitoring and reporting across humanitarian response operations including the 2015 flood response and 2016 rain-related emergencies.",
        "[Add additional verified achievements]"
      ],
      programmes: [
        "2015 Flood Response & 2016 Rain-Related Emergencies",
        "Community-Based Disaster Risk Management (CBDRM) and school safety programmes",
        "[Add additional programmes]"
      ],
      systems: [
        "National M&E consolidation frameworks and standardized emergency reporting formats",
        "Post-distribution monitoring and reconstruction tracking tools"
      ],
      contributions: [
        "Strengthened national-level consistency and timeliness of humanitarian and DRR reporting.",
        "Contributed to evidence-based disaster preparedness strategies."
      ],
      geography: ["Islamabad (Head Office)", "Gilgit-Baltistan", "Chitral", "Other programme areas"]
    },
    {
      id: "focus-gilgit",
      organization: "FOCUS Humanitarian Assistance Pakistan",
      role: "Regional Monitoring, Evaluation and Research Officer",
      period: "[Add Employment Dates]",
      location: "Gilgit, Gilgit-Baltistan",
      current: false,
      summary:
        "Led regional field-level monitoring, evaluation, risk assessment tracking, and community preparedness verification across Gilgit-Baltistan.",
      responsibilities: [
        "Conduct field monitoring visits, data verification, and community feedback collection.",
        "Track implementation of HVRA, VDRMPs, Community Emergency Response Teams (CERTs), and Early Warning Systems.",
        "Support documentation of housing reconstruction, school safety, and community preparedness interventions."
      ],
      achievements: [
        "Contributed to the development and presentation of the Gilgit-Baltistan School Safety Strategy (2014).",
        "Supported field monitoring of housing reconstruction, school safety, and community preparedness interventions."
      ],
      programmes: [
        "Hazard, Vulnerability and Risk Assessments (HVRA) & VDRMPs",
        "School safety, CERTs, Early Warning Systems, and reconstruction monitoring"
      ],
      systems: [
        "Field verification checklists, community feedback logs, and regional monitoring databases"
      ],
      contributions: [
        "Established strong community-grounded monitoring practices across mountainous and hard-to-reach contexts."
      ],
      geography: ["Gilgit-Baltistan (regional field coverage)"]
    },
    {
      id: "earlier-nrsp-hashoo",
      organization: "National Rural Support Programme (NRSP) & Hashoo Foundation",
      role: "Earlier Development-Sector Experience",
      period: "[Add Employment Dates]",
      location: "[Add Duty Station(s)]",
      current: false,
      summary:
        "Foundational experience in community development, rural support programming, and development-sector implementation prior to senior MERL leadership roles.",
      responsibilities: [
        "[Add specific title and responsibilities at National Rural Support Programme (NRSP)]",
        "[Add specific title and responsibilities at Hashoo Foundation]"
      ],
      achievements: [
        "[Add verified foundational achievements from NRSP and Hashoo Foundation]"
      ],
      programmes: [
        "[Add programme names and focus sectors]"
      ],
      systems: [
        "[Add monitoring, reporting, or field tools used]"
      ],
      contributions: [
        "Built hands-on grounding in community mobilization, rural livelihoods, and participatory development."
      ],
      geography: ["[Add programme districts / regions]"]
    }
  ],

  /* ------------------------------------------------------------------------
     CORE AREAS OF EXPERTISE (15 exact capabilities)
     ------------------------------------------------------------------------ */
  expertise: [
    {
      id: 1,
      title: "Monitoring, Evaluation, Research and Learning (MERL)",
      category: "Strategy & MERL",
      icon: "clipboardCheck",
      description:
        "End-to-end design and leadership of organization-wide and multi-partner MERL systems linking field evidence to strategic decisions."
    },
    {
      id: 2,
      title: "Results-Based Management (RBM)",
      category: "Strategy & MERL",
      icon: "target",
      description:
        "Structuring programmes around clear outcomes, accountability chains, performance baselines, and measurable results."
    },
    {
      id: 3,
      title: "Theory of Change and Logical Framework Development",
      category: "Strategy & MERL",
      icon: "gitBranch",
      description:
        "Facilitating participatory Theories of Change, causal pathways, assumptions mapping, and donor-ready logframes."
    },
    {
      id: 4,
      title: "Performance Measurement Frameworks and Indicator Reference Sheets",
      category: "Strategy & MERL",
      icon: "layers",
      description:
        "Defining SMART indicators, disaggregation rules, calculation formulas, data sources, frequencies, and quality tolerances."
    },
    {
      id: 5,
      title: "Digital Monitoring and Information Management Systems",
      category: "Digital & Analytics",
      icon: "database",
      description:
        "Conceptualizing, deploying, and institutionalizing centralized MIS platforms and mobile data collection pipelines."
    },
    {
      id: 6,
      title: "Data Analytics, Visualization and Business Intelligence",
      category: "Digital & Analytics",
      icon: "barChart",
      description:
        "Transforming complex monitoring datasets into decision-oriented dashboards, trend analyses, and executive briefs."
    },
    {
      id: 7,
      title: "Programme Quality, Accountability and Learning",
      category: "Governance & Grants",
      icon: "award",
      description:
        "Operationalizing beneficiary feedback, data quality assessments, adaptive management cycles, and structured learning reviews."
    },
    {
      id: 8,
      title: "Value for Money (VfM), Cost-Effectiveness and ROI Analysis",
      category: "Digital & Analytics",
      icon: "trendingUp",
      description:
        "Assessing Economy, Efficiency, Effectiveness, and Equity through unit-cost benchmarks, referral conversions, and ROI logic."
    },
    {
      id: 9,
      title: "Donor Reporting and Grant Performance Management",
      category: "Governance & Grants",
      icon: "fileText",
      description:
        "Coordinating rigorous, compliant narrative and quantitative reporting for bilateral, multilateral, and INGO donors."
    },
    {
      id: 10,
      title: "Humanitarian Response and Disaster Risk Reduction",
      category: "Sectoral Programming",
      icon: "shield",
      description:
        "Monitoring emergency response, early warning, HVRA, VDRMPs, shelter reconstruction, and community-based preparedness."
    },
    {
      id: 11,
      title: "Public Health and Community Health Programming",
      category: "Sectoral Programming",
      icon: "activity",
      description:
        "Tracking health service delivery, outreach coverage, training effectiveness, and community health systems performance."
    },
    {
      id: 12,
      title: "Mental Health Programme Monitoring and Evaluation",
      category: "Sectoral Programming",
      icon: "heartPulse",
      description:
        "Integrating PHQ-9/GAD-7 outcome monitoring, helpline call-log analytics, and partner quality tracking in sensitive contexts."
    },
    {
      id: 13,
      title: "Organizational Capacity Development",
      category: "Governance & Grants",
      icon: "users",
      description:
        "Coaching M&E teams, partner staff, and regional offices on digital tools, data ethics, analysis, and results reporting."
    },
    {
      id: 14,
      title: "Research, Assessments and Impact Measurement",
      category: "Strategy & MERL",
      icon: "search",
      description:
        "Leading baselines, endlines, KAP surveys, needs assessments, PDM, and mixed-method qualitative/quantitative studies."
    },
    {
      id: 15,
      title: "Strategic Planning and Management Information Systems",
      category: "Digital & Analytics",
      icon: "compass",
      description:
        "Aligning multi-year institutional strategies with integrated data governance, ERP/MIS planning, and executive oversight."
    }
  ],

  /* ------------------------------------------------------------------------
     PORTFOLIO ORGANIZED BY ORGANIZATION & ROLE
     Gives recruiters and donors an immediate role-by-role view of deliverables.
     ------------------------------------------------------------------------ */
  rolePortfolios: [
    {
      id: "rp-akhsp",
      shortLabel: "AKHS,P (Current)",
      organization: "Aga Khan Health Service, Pakistan (AKHS,P)",
      role: "MERL Manager",
      status: "Current Role",
      badgeTheme: "teal",
      summary:
        "Leading Theory of Change, Results Framework, and standardized MERL system, tool, and methodology development across mental health, primary/community health, elderly care, and specialized initiatives.",
      deliverables: [
        {
          programme: "Integrated Mental Health Programme (IMHP)",
          status: "Established MERL Architecture",
          scope:
            "Developed the Theory of Change (ToC), Results Framework, and MERL tools & methodologies. Integrated PHQ-9/GAD-7 outcome monitoring, Kirkpatrick training evaluation, VfM analysis, helpline call-log systems, and centralized dashboards.",
          tags: ["ToC & Results Framework", "MERL Tools", "PHQ-9 / GAD-7", "Dashboards"],
          projectId: "imhp"
        },
        {
          programme: "Sehat Ka Safar",
          status: "Active Standardization",
          scope:
            "Currently developing standardized MERL system, data collection tools, and monitoring methodologies. [Add specific objectives, target districts, or donor details in data/content.js.]",
          tags: ["Standardized MERL", "Tools & Methodologies", "Current Work"],
          projectId: "akhsp-standardized-merl"
        },
        {
          programme: "Elderly Care Programme",
          status: "Active Standardization",
          scope:
            "Currently developing standardized MERL system, tools, and evaluation methodologies tailored to elderly care service delivery and outcomes. [Add specific scope details in data/content.js.]",
          tags: ["Standardized MERL", "Tools & Methodologies", "Current Work"],
          projectId: "akhsp-standardized-merl"
        },
        {
          programme: "CASI",
          status: "Active Standardization",
          scope:
            "Currently developing standardized MERL system, tools, and methodologies for CASI. [Add full programme name, scope, and geographic coverage in data/content.js.]",
          tags: ["Standardized MERL", "Tools & Methodologies", "Current Work"],
          projectId: "akhsp-standardized-merl"
        }
      ]
    },
    {
      id: "rp-akahp-mgr",
      shortLabel: "AKAHP · Manager",
      organization: "Aga Khan Agency for Habitat, Pakistan (AKAHP)",
      role: "Manager Information Management & Monitoring & Evaluation",
      status: "Previous Role",
      badgeTheme: "navy",
      summary:
        "Directed organizational information management and M&E functions—spearheading PHP-based MIS development, regional office data integration, and performance monitoring across WASH, habitat resilience, and emergency response.",
      deliverables: [
        {
          programme: "Organizational PHP-Based MIS",
          status: "Led Development & Rollout",
          scope:
            "Centralized information management platform replacing fragmented spreadsheets, integrating regional office data, validation rules, monitoring dashboards, and staff capacity building.",
          tags: ["PHP MIS", "Data Integration", "Staff Capacity Building"],
          projectId: "akah-mis"
        },
        {
          programme: "Cross-Border Knowledge Sharing (AKAH Afghanistan)",
          status: "Institutional Exchange",
          scope:
            "Shared MIS architecture insights, implementation lessons, and monitoring workflows with AKAH Afghanistan.",
          tags: ["Knowledge Sharing", "Regional Alignment"],
          projectId: "akah-mis"
        },
        {
          programme: "WASH & Flood Response Monitoring",
          status: "Programme Oversight",
          scope:
            "Supported M&E and information systems covering WASH interventions, community resilience, and 2022 flood response monitoring.",
          tags: ["WASH", "2022 Flood Response", "DRR"],
          projectId: "humanitarian-drr"
        }
      ]
    },
    {
      id: "rp-akahp-am",
      shortLabel: "AKAHP · Asst. Manager",
      organization: "Aga Khan Agency for Habitat, Pakistan (AKAHP)",
      role: "Assistant Manager Monitoring, Evaluation and Research",
      status: "Previous Role",
      badgeTheme: "navy",
      summary:
        "Coordinated routine monitoring, assessments, data quality checks, and donor reporting across resilience, DRR, shelter, and emergency response portfolios.",
      deliverables: [
        {
          programme: "Monitoring Plans & Data Quality Audits",
          status: "Role Deliverable",
          scope:
            "Coordinated regional monitoring plans, assessment instruments, and structured verification sheets to link field evidence with management planning.",
          tags: ["QA Audits", "Assessments", "Donor Reporting"],
          projectId: "research-learning"
        },
        {
          programme: "DRR, Shelter & Resilience Portfolio",
          status: "Editable Slot",
          scope:
            "[Add specific named projects, tools developed, or verified achievements from your Assistant Manager MER role at AKAHP.]",
          tags: ["DRR", "Resilience", "Editable"],
          projectId: "humanitarian-drr"
        }
      ]
    },
    {
      id: "rp-focus-ho",
      shortLabel: "FOCUS · Islamabad HO",
      organization: "FOCUS Humanitarian Assistance Pakistan",
      role: "Assistant Manager MER (Head Office, Islamabad)",
      status: "Previous Role",
      badgeTheme: "gold",
      summary:
        "Managed national-level MER consolidation, emergency response information management, evaluations, and donor performance reporting from Head Office Islamabad.",
      deliverables: [
        {
          programme: "2015 Flood & 2016 Rain-Related Emergency Responses",
          status: "Emergency Monitoring",
          scope:
            "Supported national monitoring consolidation, standardized emergency reporting formats, post-distribution monitoring, and donor updates.",
          tags: ["2015 Floods", "2016 Emergencies", "PDM"],
          projectId: "humanitarian-drr"
        },
        {
          programme: "National M&E Consolidation & Donor Reporting",
          status: "Head Office System",
          scope:
            "Harmonized regional monitoring submissions and aligned performance narratives with institutional and donor reporting frameworks.",
          tags: ["Donor Reporting", "Consolidation", "Evaluations"],
          projectId: "research-learning"
        }
      ]
    },
    {
      id: "rp-focus-gb",
      shortLabel: "FOCUS · Gilgit Regional",
      organization: "FOCUS Humanitarian Assistance Pakistan",
      role: "Regional MER Officer (Gilgit)",
      status: "Previous Role",
      badgeTheme: "gold",
      summary:
        "Led field-level monitoring, verification, risk assessments, reconstruction tracking, and community preparedness across Gilgit-Baltistan.",
      deliverables: [
        {
          programme: "CBDRM, HVRA, VDRMPs, CERTs & Early Warning",
          status: "Field Monitoring",
          scope:
            "Tracked community-based disaster risk management plans, emergency response teams, and early warning systems across mountainous terrain.",
          tags: ["HVRA", "VDRMPs", "CERTs", "EWS"],
          projectId: "humanitarian-drr"
        },
        {
          programme: "Housing Reconstruction & School Safety Strategy (2014)",
          status: "Verified Contribution",
          scope:
            "Contributed to development and presentation of the Gilgit-Baltistan School Safety Strategy (2014), alongside field monitoring of housing reconstruction and school safety initiatives.",
          tags: ["School Safety", "Housing Reconstruction", "GB Strategy 2014"],
          projectId: "humanitarian-drr"
        }
      ]
    },
    {
      id: "rp-earlier",
      shortLabel: "NRSP & Hashoo Foundation",
      organization: "National Rural Support Programme (NRSP) & Hashoo Foundation",
      role: "Earlier Development-Sector Experience",
      status: "Foundational Roles",
      badgeTheme: "navy",
      summary:
        "Foundational roles establishing hands-on grounding in rural support, community mobilization, participatory development, and field implementation.",
      deliverables: [
        {
          programme: "National Rural Support Programme (NRSP)",
          status: "Editable Slot",
          scope:
            "[Add your specific job title, programme focus, tools used, and verified deliverables at NRSP in data/content.js.]",
          tags: ["Community Development", "Editable"],
          projectId: "research-learning"
        },
        {
          programme: "Hashoo Foundation",
          status: "Editable Slot",
          scope:
            "[Add your specific job title, programme focus, tools used, and verified deliverables at Hashoo Foundation in data/content.js.]",
          tags: ["Development Sector", "Editable"],
          projectId: "research-learning"
        }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     FEATURED PROJECTS & CASE STUDIES
     ------------------------------------------------------------------------ */
  projects: [
    {
      id: "imhp",
      code: "AKHS,P · Project A",
      sector: "Health & Mental Health",
      organization: "Aga Khan Health Service, Pakistan (AKHS,P)",
      orgFilter: "AKHS,P — MERL Manager",
      title: "Integrated Mental Health Programme (IMHP)",
      theme: "teal",
      featured: true,
      geography: "Gilgit-Baltistan & Chitral",
      metrics: [
        { value: "ToC & RF", label: "Theory of Change & Results Framework" },
        { value: "MERL Tools", label: "Standardized partner & outcome tools" }
      ],
      summary:
        "As MERL Manager at AKHS,P, developed the Theory of Change (ToC), Results Framework, and MERL tools and methodologies—alongside standardized partner reporting, clinical outcome monitoring, helpline analytics, and centralized dashboards.",
      tags: ["ToC & Results Framework", "MERL Tools", "PHQ-9 / GAD-7", "Kirkpatrick Model", "VfM"],
      background:
        "The Integrated Mental Health Programme (IMHP) operates as a multi-partner initiative expanding access to quality, community-based mental health services and awareness across mountainous and remote communities in Gilgit-Baltistan and Chitral.",
      role:
        "As MERL Manager at AKHS,P, developed the programme's Theory of Change, Results Framework, and MERL tools and methodologies—plus standardized partner reporting, outcome-monitoring approaches, helpline data systems, and performance visualization.",
      highlights: [
        "Development of the programme Theory of Change (ToC) and logical framework.",
        "Results framework, indicator reference sheets, and MERL tools & methodologies.",
        "Standardized partner reporting mechanisms and data validation workflows.",
        "Mental health outcome monitoring incorporating PHQ-9 and GAD-7 measurement approaches.",
        "Training evaluation structured using the Kirkpatrick Model.",
        "Value for Money (VfM) analysis framework for programme decision-making.",
        "Monitoring of community-based mental health interventions and outreach activities.",
        "Centralized performance dashboards connecting validated partner submissions.",
        "Mental health helpline monitoring and structured call-log tracking systems.",
        "Integration of MERL insights directly into routine programme management reviews."
      ],
      tools: [
        "Theory of Change & Results Frameworks",
        "MERL Tools, Methodologies & Indicator Reference Sheets",
        "PHQ-9 & GAD-7 Screening/Outcome Protocols",
        "Kirkpatrick Training Evaluation Model",
        "Centralized Dashboards & Call-Log Systems"
      ],
      results: [
        { value: "ToC & RF", label: "Programme Theory of Change and Results Framework established" },
        { value: "MERL Tools", label: "Standardized tools, methodologies & outcome protocols" },
        { value: "Dashboards", label: "Centralized partner reporting & helpline call-log tracking" }
      ],
      visualRef: "merl-architecture"
    },
    {
      id: "akhsp-standardized-merl",
      code: "AKHS,P · Current Work",
      sector: "Health & Mental Health",
      organization: "Aga Khan Health Service, Pakistan (AKHS,P)",
      orgFilter: "AKHS,P — MERL Manager",
      title: "Standardized MERL Systems: Sehat Ka Safar, Elderly Care & CASI",
      theme: "teal",
      featured: false,
      geography: "[Add Programme Geographies]",
      metrics: [
        { value: "Active Role", label: "Sehat Ka Safar · Elderly Care · CASI" },
        { value: "In Progress", label: "Standardized MERL development" }
      ],
      summary:
        "In my current role as MERL Manager at AKHS,P, leading the development of standardized MERL systems, tools, and methodologies across Sehat Ka Safar, Elderly Care, and CASI to align monitoring quality and evidence-based reporting.",
      tags: ["Sehat Ka Safar", "Elderly Care", "CASI", "Standardized MERL", "Methodologies"],
      background:
        "Building on established MERL practices at AKHS,P, multiple distinct health and care programmes require harmonized monitoring standards, clear indicator definitions, consistent data collection tools, and comparable management reporting.",
      role:
        "As MERL Manager, currently leading the design and standardization of programme MERL systems, indicator frameworks, data collection instruments, and monitoring methodologies across Sehat Ka Safar, Elderly Care, and CASI.",
      highlights: [
        "Sehat Ka Safar: Developing standardized MERL system, tools, and monitoring methodologies. [Add specific scope when ready.]",
        "Elderly Care: Developing standardized MERL system, tools, and evaluation methodologies. [Add specific scope when ready.]",
        "CASI: Developing standardized MERL system, tools, and methodologies. [Add full programme name and specific scope when ready.]",
        "Harmonizing data quality assurance protocols, indicator reference sheets, and reporting structures across programmes.",
        "Aligning monitoring outputs with management review routines and institutional learning."
      ],
      tools: [
        "Standardized MERL System Frameworks",
        "Indicator Reference Sheets & Results Matrices",
        "Digital & Routine Data Collection Tools",
        "Quality Assurance & Reporting Methodologies"
      ],
      results: [
        { value: "Ongoing", label: "Active development across Sehat Ka Safar, Elderly Care & CASI" },
        { value: "Harmonized", label: "Building unified MERL standards and methodologies across AKHS,P" }
      ],
      visualRef: "merl-architecture"
    },
    {
      id: "akah-mis",
      code: "AKAHP · Project B",
      sector: "Digital Systems & MIS",
      organization: "Aga Khan Agency for Habitat, Pakistan (AKAHP)",
      orgFilter: "AKAHP — IM & M&E",
      title: "Digital Information Management & Organizational MIS",
      theme: "navy",
      featured: false,
      geography: "Pakistan (Multi-Region) & AKAH Afghanistan Exchange",
      metrics: [
        { value: "PHP MIS", label: "Centralized organizational platform" },
        { value: "Regional", label: "Multi-office data integration" }
      ],
      summary:
        "As Manager Information Management & M&E at AKAHP, led the development and institutional implementation of a PHP-based organizational Management Information System integrating regional data collection, validation, dashboards, and performance tracking.",
      tags: ["PHP-Based MIS", "Data Integration", "Dashboards", "Capacity Building", "AKAH Afghanistan"],
      background:
        "Scaling multi-sector habitat, WASH, and DRR programmes across geographically dispersed offices required transitioning from fragmented manual reporting to a unified, reliable, and auditable information management platform.",
      role:
        "Led system design, stakeholder requirements alignment, implementation oversight, staff capacity building, institutionalization across regional offices, and cross-country knowledge sharing.",
      highlights: [
        "Centralized information management replacing siloed reporting sheets.",
        "Regional office data integration under unified indicator definitions.",
        "Standardized digital data collection and structured verification workflows.",
        "Interactive monitoring dashboards and executive reporting views.",
        "Organizational performance tracking across programme portfolios.",
        "Staff capacity building, onboarding, and system institutionalization.",
        "Knowledge and experience sharing with AKAH Afghanistan."
      ],
      tools: [
        "PHP-Based Web MIS Architecture",
        "Relational Database & Validation Logic",
        "Digital Collection Templates & Role-Based Workflows",
        "Management Dashboards & Automated Exports"
      ],
      results: [
        { value: "Centralized", label: "Single source of truth for regional monitoring data" },
        { value: "Institutionalized", label: "Adopted across operational & management workflows" },
        { value: "Cross-Border", label: "Shared architecture lessons with AKAH Afghanistan" }
      ],
      visualRef: "mis-architecture"
    },
    {
      id: "humanitarian-drr",
      code: "AKAHP & FOCUS · Project C",
      sector: "Humanitarian & DRR",
      organization: "AKAHP & FOCUS Humanitarian Assistance Pakistan",
      orgFilter: "FOCUS & AKAHP — Humanitarian",
      title: "Humanitarian Response & Disaster Risk Reduction",
      theme: "slate",
      featured: false,
      geography: "Gilgit-Baltistan, Chitral & Programme Areas",
      metrics: [
        { value: "DRR & EWS", label: "HVRA, VDRMPs, CERTs & preparedness" },
        { value: "WASH & Shelter", label: "Reconstruction, WASH & school safety" }
      ],
      summary:
        "Monitoring and evaluation across emergency response (2015, 2016, 2022), community-based disaster risk reduction, housing reconstruction, WASH infrastructure, and school safety.",
      tags: ["2015/2016/2022 Response", "HVRA & VDRMP", "WASH", "School Safety", "PDM"],
      background:
        "Climate-induced disasters—including floods, glacial lake risks, and extreme rainfall—require rapid, accountable humanitarian monitoring alongside sustained community-based resilience and preparedness systems.",
      role:
        "Directed and supported regional and national monitoring, hazard-risk documentation, post-distribution monitoring, reconstruction verification, and strategic school safety contributions.",
      highlights: [
        "2015 flood response, 2016 rain-related emergencies, and 2022 flood response monitoring.",
        "Disaster Risk Reduction (DRR) and Community-Based Disaster Risk Management (CBDRM).",
        "Hazard, Vulnerability and Risk Assessments (HVRA) & Village Disaster Risk Management Plans (VDRMPs).",
        "Community Emergency Response Teams (CERTs) and Early Warning Systems (EWS) tracking.",
        "Post-Distribution Monitoring (PDM), housing reconstruction, and WASH monitoring.",
        "School safety initiatives and community preparedness across mountainous terrain."
      ],
      tools: [
        "HVRA / VDRMP Assessment Frameworks",
        "Post-Distribution Monitoring (PDM) Surveys",
        "Reconstruction & WASH Verification Checklists",
        "Emergency Situation Reporting Templates"
      ],
      results: [
        { value: "Emergency MER", label: "2015 flood, 2016 rain-related & 2022 flood response monitoring" },
        { value: "Reconstruction & WASH", label: "Monitoring of housing reconstruction, WASH schemes & PDM" },
        { value: "School Safety", label: "Community preparedness & 2014 GB School Safety Strategy contribution" }
      ],
      visualRef: null
    },
    {
      id: "vfm-analytics",
      code: "Cross-Programme · Project D",
      sector: "Analytics & VfM",
      organization: "Cross-Programme Technical Portfolio",
      orgFilter: "Cross-Programme",
      title: "Programme Performance, VfM & Data Analytics",
      theme: "gold",
      featured: false,
      geography: "Multi-Programme Decision Support",
      metrics: [
        { value: "4Es VfM", label: "Economy, Efficiency, Effectiveness, Equity" },
        { value: "BI & KPIs", label: "Decision-ready visual intelligence" }
      ],
      summary:
        "Turning raw operational data into executive intelligence—spanning Value for Money (VfM), cost per beneficiary, screening-to-referral conversion, ROI frameworks, and disaggregated trend analysis.",
      tags: ["Value for Money", "Power BI / Tableau", "Cost-Effectiveness", "Disaggregation", "ROI"],
      background:
        "Donors and senior leadership increasingly require evidence that goes beyond output counting—demonstrating cost efficiency, equitable reach, conversion quality, and measurable return on investment.",
      role:
        "Designed analytical templates, dashboard architectures, unit-cost models, and executive performance briefings tailored for programme managers and donor reviews.",
      highlights: [
        "Value for Money (VfM) frameworks across Economy, Efficiency, Effectiveness, and Equity.",
        "Cost per beneficiary and cost per referral benchmarking approaches.",
        "Screening-to-referral conversion funnel tracking for service pathways.",
        "Return on Investment (ROI) and training effectiveness synthesis.",
        "Geographic and gender-disaggregated indicator tracking and trend analysis."
      ],
      tools: [
        "Microsoft Power BI",
        "Tableau",
        "SPSS",
        "Advanced Excel, Pivot Tables & Analytical Models"
      ],
      results: [
        { value: "Actionable", label: "Converted raw logs into clear management intelligence" },
        { value: "Interactive", label: "Explore the live illustrative dashboard below" }
      ],
      visualRef: "vfm-dashboard"
    },
    {
      id: "research-learning",
      code: "Cross-Programme · Project E",
      sector: "Research & Learning",
      organization: "Multi-Organization Programme Experience",
      orgFilter: "Cross-Programme",
      title: "Research, Assessments & Programme Learning",
      theme: "navy",
      featured: false,
      geography: "Field & National-Level Assessments",
      metrics: [
        { value: "Mixed-Method", label: "Qualitative & quantitative rigour" },
        { value: "Adaptive", label: "Feedback & lessons-learnt loops" }
      ],
      summary:
        "End-to-end execution of baselines, endlines, needs assessments, KAP studies, post-distribution monitoring, beneficiary accountability mechanisms, and donor performance reporting.",
      tags: ["Baselines & Endlines", "KAP Studies", "Needs Assessments", "Accountability", "Donor Reports"],
      background:
        "Rigorous programme cycles depend on credible evidence generated before, during, and after implementation—balancing statistical validity with contextual, community-level understanding.",
      role:
        "Coordinated assessment design, enumerator training, quality assurance, mixed-method analysis, lessons-learnt documentation, and donor performance reporting.",
      highlights: [
        "Baseline and endline evaluations aligned to logical framework indicators.",
        "Rapid needs assessments and emergency context profiling.",
        "Post-Distribution Monitoring (PDM) and beneficiary feedback mechanisms.",
        "Knowledge, Attitude and Practice (KAP) assessments.",
        "Quantitative and qualitative data analysis and synthesis.",
        "Lessons learnt documentation, adaptive management, and donor reporting."
      ],
      tools: [
        "KoboToolbox & Survey123",
        "SPSS & Structured Excel Analysis",
        "Qualitative Coding & Thematic Synthesis",
        "Donor Performance Reporting Frameworks"
      ],
      results: [
        { value: "Evidence-Led", label: "Informed programme design, pivots, and accountability" },
        { value: "Quality-Assured", label: "Structured validation from field collection to final report" }
      ],
      visualRef: null
    }
  ],

  /* ------------------------------------------------------------------------
     ARCHITECTURE VISUALIZATIONS (MERL & MIS)
     ------------------------------------------------------------------------ */
  architectures: {
    merl: {
      title: "IMHP Programme MERL Architecture",
      subtitle:
        "Results chain and evidence feedback loop connecting partner reporting, validation, dashboards, and management decisions.",
      loop: [
        "Partner Reporting",
        "Data Validation",
        "Centralized Databases",
        "Dashboards",
        "Performance Reviews",
        "Management Decisions"
      ],
      nodes: [
        {
          step: "Stage 01",
          title: "Inputs",
          sub: "Resources, tools & partners",
          detail:
            "Financial resources, trained staff, partner agreements, standardized reporting templates, screening tools (PHQ-9/GAD-7), digital platforms, and helpline infrastructure.",
          tags: ["Indicator Reference Sheets", "Partner MoUs", "PHQ-9 / GAD-7 Tools", "Digital Templates"]
        },
        {
          step: "Stage 02",
          title: "Activities",
          sub: "Training, outreach & care",
          detail:
            "Capacity building of healthcare professionals, community awareness sessions, screening and referral workflows, helpline counselling/call logging, and routine partner monitoring.",
          tags: ["Training Workshops", "Community Outreach", "Helpline Operations", "Field Verification"]
        },
        {
          step: "Stage 03",
          title: "Outputs",
          sub: "Immediate service delivery",
          detail:
            "Healthcare professionals trained, individuals reached via community outreach and mental health services, validated helpline call logs, and completed partner reports.",
          tags: ["Trained Providers", "Community Outreach", "Kirkpatrick L1–L2", "Validated Reports"]
        },
        {
          step: "Stage 04",
          title: "Outcomes",
          sub: "Quality, access & change",
          detail:
            "Improved provider competencies, strengthened referral pathways, PHQ-9/GAD-7 symptom monitoring trends, improved community awareness, and evidence-backed VfM performance insights.",
          tags: ["Clinical Outcomes", "Referral Conversion", "Kirkpatrick L3–L4", "VfM Metrics"]
        },
        {
          step: "Stage 05",
          title: "Impact",
          sub: "Sustainable wellbeing",
          detail:
            "Long-term strengthening of community-based mental health systems, reduced stigma, resilient referral ecosystems, and informed policy and institutional investment across GB and Chitral.",
          tags: ["System Strengthening", "Community Resilience", "Evidence-Based Policy", "Sustainability"]
        }
      ]
    },
    mis: {
      title: "Organizational MIS System Architecture (AKAHP)",
      subtitle:
        "Conceptual end-to-end architecture transforming decentralized field collection into centralized executive intelligence.",
      loop: [
        "Standardized Forms",
        "Role-Based Access",
        "Quality Audit Rules",
        "Automated Aggregation",
        "Executive Visibility",
        "Adaptive Action"
      ],
      nodes: [
        {
          step: "Layer 01",
          title: "Field Data Collection",
          sub: "Mobile & regional inputs",
          detail:
            "Standardized digital tools and structured templates used by regional offices and field teams to capture activity, beneficiary, WASH, DRR, and emergency response records.",
          tags: ["KoboToolbox / Survey123", "Standardized Templates", "Regional Teams", "Geo-Tagged Inputs"]
        },
        {
          step: "Layer 02",
          title: "Centralized MIS",
          sub: "PHP-based core platform",
          detail:
            "Unified PHP-based organizational Management Information System providing secure, role-based access, consistent indicator definitions, and cross-office data consolidation.",
          tags: ["PHP-Based Platform", "Central Database", "Role-Based Access", "Single Source of Truth"]
        },
        {
          step: "Layer 03",
          title: "Data Processing",
          sub: "Validation & integration",
          detail:
            "Automated validation checks, deduplication, indicator aggregation, geographic/gender disaggregation, and multi-period trend structuring ready for analytical consumption.",
          tags: ["Validation Rules", "Data Quality Audits", "Disaggregation", "ETL / Aggregation"]
        },
        {
          step: "Layer 04",
          title: "Performance Dashboards",
          sub: "Visual analytics & KPIs",
          detail:
            "Interactive reporting dashboards displaying target-vs-achievement progress, portfolio summaries, geographic coverage, and donor-ready statistical extracts.",
          tags: ["Executive Dashboards", "Power BI / Web Views", "Target Tracking", "Donor Extracts"]
        },
        {
          step: "Layer 05",
          title: "Management Decisions",
          sub: "Strategy & course correction",
          detail:
            "Evidence-based performance reviews, timely operational adjustments, resource reallocation, institutional learning, and cross-country knowledge exchange (e.g., AKAH Afghanistan).",
          tags: ["Performance Reviews", "Resource Allocation", "Adaptive Management", "Knowledge Sharing"]
        }
      ]
    }
  },

  /* ------------------------------------------------------------------------
     DIGITAL & TECHNICAL SKILLS (No unsupported proficiency percentages)
     ------------------------------------------------------------------------ */
  skills: [
    {
      category: "Data Collection & Management",
      subtitle: "Field-ready digital instruments and structured datasets",
      icon: "clipboardCheck",
      items: [
        { name: "KoboToolbox", desc: "[Editable description — e.g., XLSForm design, mobile data collection & monitoring]" },
        { name: "Survey123", desc: "[Editable description — e.g., geospatial field assessments & validation forms]" },
        { name: "Microsoft Excel", desc: "[Editable description — e.g., structured trackers, QA checks & reporting templates]" },
        { name: "Google Sheets", desc: "[Editable description — e.g., collaborative multi-partner reporting logs]" }
      ]
    },
    {
      category: "Data Analysis & Visualization",
      subtitle: "Statistical analysis, BI dashboards, and executive reporting",
      icon: "barChart",
      items: [
        { name: "Microsoft Power BI", desc: "[Editable description — e.g., interactive KPI & programme performance dashboards]" },
        { name: "Tableau", desc: "[Editable description — e.g., visual storytelling & trend exploration]" },
        { name: "SPSS", desc: "[Editable description — e.g., quantitative survey analysis & statistical testing]" },
        { name: "Advanced Excel & Pivot Tables", desc: "[Editable description — e.g., dynamic aggregation, VfM models & lookups]" }
      ]
    },
    {
      category: "Programme & Project Management",
      subtitle: "Planning, results tracking, and operational coordination",
      icon: "compass",
      items: [
        { name: "Microsoft Project", desc: "[Editable description — e.g., workplans, timelines & milestone tracking]" },
        { name: "Jira", desc: "[Editable description — e.g., issue tracking & digital system workflows]" },
        { name: "Trello", desc: "[Editable description — e.g., collaborative task & deliverable boards]" },
        { name: "Work Breakdown Structures", desc: "[Editable description — e.g., deliverable decomposition & accountability mapping]" },
        { name: "Results Frameworks", desc: "[Editable description — e.g., logframes, ToCs & indicator reference sheets]" }
      ]
    },
    {
      category: "Information Systems",
      subtitle: "Enterprise-grade architecture and data institutionalization",
      icon: "database",
      items: [
        { name: "Management Information Systems (MIS)", desc: "[Editable description — e.g., PHP-based organizational MIS deployment]" },
        { name: "Health Management Information Systems (HMIS)", desc: "[Editable description — e.g., health indicator & routine service data alignment]" },
        { name: "Centralized Case Management Systems (CMS)", desc: "[Editable description — e.g., structured helpline/referral tracking logic]" },
        { name: "Database & Dashboard Architecture", desc: "[Editable description — e.g., relational schemas & BI reporting pipelines]" },
        { name: "ERP & Information Management Integration", desc: "[Editable description — e.g., cross-system data governance & workflows]" }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     EDUCATION & PROFESSIONAL DEVELOPMENT
     ------------------------------------------------------------------------ */
  education: [
    {
      degree: "MS Project Management",
      institution: "SZABIST Islamabad",
      meta: "CGPA: 3.50",
      period: "[Add Completion Year]",
      thesis:
        "Impact of Ethical Leadership on Project Success with Moderating Role of Organizational Culture."
    },
    {
      degree: "Master's in Governance and Organizational Sciences",
      institution: "National University of Modern Languages (NUML), Islamabad",
      meta: "Postgraduate Degree",
      period: "[Add Completion Year]",
      thesis: ""
    }
  ],

  certifications: [
    {
      title: "[Add Certification / Training Title]",
      issuer: "[Issuing Organization & Year — e.g., Monitoring, Evaluation & RBM]"
    },
    {
      title: "[Add Certification / Training Title]",
      issuer: "[Issuing Organization & Year — e.g., Data Analytics / Power BI / GIS]"
    },
    {
      title: "[Add Certification / Training Title]",
      issuer: "[Issuing Organization & Year — e.g., Humanitarian Standards / DRR]"
    },
    {
      title: "[Add Professional Development Programme]",
      issuer: "[Issuing Organization & Year]"
    }
  ],

  /* ------------------------------------------------------------------------
     DONOR & DEVELOPMENT SECTOR EXPOSURE
     Clearly labeled as donor/programme exposure, NOT direct employment.
     ------------------------------------------------------------------------ */
  partners: [
    { acronym: "USAID", name: "United States Agency for International Development" },
    { acronym: "FCDO", name: "Foreign, Commonwealth & Development Office" },
    { acronym: "DFID", name: "Department for International Development" },
    { acronym: "European Union", name: "EU-Funded Development Programmes" },
    { acronym: "ECHO", name: "European Civil Protection & Humanitarian Aid" },
    { acronym: "KfW", name: "KfW Development Bank" },
    { acronym: "ADB", name: "Asian Development Bank" },
    { acronym: "PATRIP Foundation", name: "Cross-Border Infrastructure & Cooperation" },
    { acronym: "Royal Netherlands Embassy", name: "Embassy of the Kingdom of the Netherlands" },
    { acronym: "AusAID", name: "Australian Agency for International Development" },
    { acronym: "ACTED", name: "Agency for Technical Cooperation & Development" },
    { acronym: "Plan International", name: "Plan International Pakistan" },
    { acronym: "NDRMF", name: "National Disaster Risk Management Fund" }
  ],

  /* ------------------------------------------------------------------------
     GEOGRAPHIC EXPERIENCE (Interactive Map Markers)
     ------------------------------------------------------------------------ */
  regions: [
    {
      id: "gb",
      name: "Gilgit-Baltistan",
      tag: "Core Field & Regional Experience",
      x: 432,
      y: 120,
      labelOffset: { dx: 12, dy: -6, anchor: "start" },
      summary:
        "Extensive field, regional, and management-level experience spanning community health, integrated mental health, disaster risk reduction, school safety, WASH, and emergency response.",
      highlights: [
        "Integrated Mental Health Programme (IMHP) MERL systems and partner reporting.",
        "Regional MER Officer role based in Gilgit (FOCUS Humanitarian Assistance).",
        "Contribution to the Gilgit-Baltistan School Safety Strategy (2014).",
        "HVRA, VDRMPs, CERTs, Early Warning Systems, and reconstruction monitoring."
      ]
    },
    {
      id: "chitral",
      name: "Chitral",
      tag: "Multi-Sector Programme Coverage",
      x: 356,
      y: 132,
      labelOffset: { dx: -12, dy: -8, anchor: "end" },
      summary:
        "Long-standing programme monitoring coverage across remote mountain valleys in mental health, humanitarian response, disaster risk reduction, and WASH resilience.",
      highlights: [
        "IMHP multi-partner mental health monitoring and helpline tracking.",
        "2015 flood response and emergency recovery monitoring.",
        "CBDRM, school safety, and community preparedness assessments."
      ]
    },
    {
      id: "islamabad",
      name: "Islamabad",
      tag: "Head Office & Academic Base",
      x: 396,
      y: 214,
      labelOffset: { dx: 14, dy: 4, anchor: "start" },
      summary:
        "National head-office coordination, institutional system governance, donor reporting, and postgraduate academic training.",
      highlights: [
        "Assistant Manager MER, Head Office Islamabad (FOCUS Humanitarian Assistance).",
        "National consolidation of monitoring, evaluations, and donor performance reporting.",
        "MS Project Management (SZABIST) & Master's in Governance (NUML)."
      ]
    },
    {
      id: "rawalpindi",
      name: "Rawalpindi",
      tag: "Programme & Institutional Presence",
      x: 382,
      y: 238,
      labelOffset: { dx: -14, dy: 16, anchor: "end" },
      summary:
        "Geographic presence supporting regional coordination, stakeholder engagement, and development-sector networking in the twin cities.",
      highlights: [
        "Strategic coordination with national partners and development-sector stakeholders.",
        "[Add specific Rawalpindi-based assignments or projects if applicable]"
      ]
    },
    {
      id: "pakistan-other",
      name: "Other Programme Areas (Pakistan)",
      tag: "National Portfolio Support",
      x: 325,
      y: 355,
      labelOffset: { dx: 14, dy: 6, anchor: "start" },
      summary:
        "Monitoring, information management, and humanitarian response support across additional districts and flood-affected communities in Pakistan, including 2022 flood response coverage.",
      highlights: [
        "Cross-regional MIS integration and standardized reporting workflows.",
        "2022 flood response and resilience monitoring support.",
        "[Add specific provinces/districts such as Sindh, KP, or Punjab as needed]"
      ]
    },
    {
      id: "afghanistan",
      name: "Afghanistan",
      tag: "Knowledge & MIS Sharing",
      x: 205,
      y: 202,
      labelOffset: { dx: -10, dy: -12, anchor: "middle" },
      summary:
        "Cross-border technical knowledge and experience sharing with AKAH Afghanistan on organizational Management Information Systems (MIS) design and implementation.",
      highlights: [
        "Shared architecture insights, workflows, and lessons learnt from Pakistan's PHP-based MIS.",
        "Supported regional alignment on monitoring standards and digital information systems."
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     INSIGHTS, KNOWLEDGE & THOUGHT LEADERSHIP
     Placeholders ready for articles, reports, presentations, and case studies.
     Set downloadUrl to "assets/docs/your-file.pdf" when uploaded.
     ------------------------------------------------------------------------ */
  insightCategories: [
    "MERL and Results-Based Management",
    "Mental Health Programme Evaluation",
    "Digital Transformation in Development",
    "Value for Money and Programme Effectiveness",
    "Humanitarian Response and Disaster Risk Reduction",
    "Data-Driven Decision-Making"
  ],

  insights: [
    {
      id: "ins-1",
      category: "MERL and Results-Based Management",
      format: "Working Note / Placeholder",
      date: "[Draft — Add Date]",
      title: "Designing Practical Results Frameworks for Multi-Partner Programmes",
      excerpt:
        "Reflections on aligning indicator definitions, data validation standards, and routine review cycles across diverse implementing partners without creating reporting fatigue.",
      downloadUrl: ""
    },
    {
      id: "ins-2",
      category: "Mental Health Programme Evaluation",
      format: "Case Brief / Placeholder",
      date: "[Draft — Add Date]",
      title: "Balancing Clinical Outcome Tools (PHQ-9 & GAD-7) with Community Realities",
      excerpt:
        "Practical considerations for integrating standardized mental health outcome tracking and helpline call-log analytics within community-based care programmes.",
      downloadUrl: ""
    },
    {
      id: "ins-3",
      category: "Digital Transformation in Development",
      format: "System Note / Placeholder",
      date: "[Draft — Add Date]",
      title: "From Fragmented Spreadsheets to Institutional MIS: Lessons from Implementation",
      excerpt:
        "Key technical and change-management lessons from rolling out a centralized PHP-based MIS across regional offices and sustaining staff adoption.",
      downloadUrl: ""
    },
    {
      id: "ins-4",
      category: "Value for Money and Programme Effectiveness",
      format: "Analytical Brief / Placeholder",
      date: "[Draft — Add Date]",
      title: "Applying the 4Es VfM Lens Beyond Unit-Cost Counting",
      excerpt:
        "How pairing cost per beneficiary and screening-to-referral conversion with equity and effectiveness metrics strengthens donor and leadership decisions.",
      downloadUrl: ""
    },
    {
      id: "ins-5",
      category: "Humanitarian Response and Disaster Risk Reduction",
      format: "Field Reflection / Placeholder",
      date: "[Draft — Add Date]",
      title: "Monitoring Resilience in Mountainous Terrain: School Safety, HVRA & Recovery",
      excerpt:
        "Lessons on tracking early warning systems, community preparedness, reconstruction quality, and WASH continuity across flood-prone mountain regions.",
      downloadUrl: ""
    },
    {
      id: "ins-6",
      category: "Data-Driven Decision-Making",
      format: "Presentation / Placeholder",
      date: "[Draft — Add Date]",
      title: "Closing the Loop: Turning Dashboards into Management Decisions",
      excerpt:
        "Why visualization alone rarely changes outcomes—and how structured performance review routines convert evidence into timely course correction.",
      downloadUrl: ""
    }
  ]
};
