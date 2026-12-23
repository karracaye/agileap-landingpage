import './style.css';
import './reg.css';
import './contact.css';
import './revision.css';
import { Benefits3D } from './benefits-3d';
import { initAnimations } from './animations';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('DOMContentLoaded', () => {
  // Initialize Benefits Section 3D & Parallax Scene
  const benefitsCanvas = document.querySelector<HTMLCanvasElement>('#benefits-3d-canvas');
  if (benefitsCanvas) {
    new Benefits3D(benefitsCanvas);
  }

  // Initialize GSAP & ScrollTrigger Animations
  initAnimations();

  // Interactive Highlights Section Setup
  const apItems = [
    {
      id: "requisition",
      name: "Purchase Requisition",
      description: "Optimised the creation, approval, and tracking of purchase requests, improving efficiency, reducing errors, ensuring compliance with procurement policies, and providing real-time visibility into spending.",
      imagePath: "/highlights/media__1785138276091.png"
    },
    {
      id: "order",
      name: "Purchase Order",
      description: "Automatically generate purchase orders from approved requisitions, manage vendor approvals, and track order status in real time.",
      imagePath: "/highlights/media__1785138038411.png"
    },
    {
      id: "receipt",
      name: "Goods Receipt",
      description: "Record delivery of goods, match items against purchase orders, and verify warehouse receiving notes to ensure delivery accuracy.",
      imagePath: "/highlights/media__1785138030897.png"
    },
    {
      id: "bills",
      name: "Bills",
      description: "Extract bills using AI OCR and capture incoming invoices via Peppol/InvoiceNow network automatically.",
      imagePath: "/highlights/media__1785138033416.png"
    },
    {
      id: "claims",
      name: "Claims",
      description: "Streamline employee expense claims, capture receipts on the go, and automate reimbursement approvals.",
      imagePath: "/highlights/media__1785138028070.png"
    },
    {
      id: "payment",
      name: "Payment",
      description: "Schedule bulk payments, execute FAST transfers, and reconcile payment transactions with bank ledgers automatically.",
      imagePath: "/highlights/media__1785138019990.png"
    },
    {
      id: "supply",
      name: "Supply Management",
      description: "Maintain centralized vendor profiles, track vendor performance metrics, and manage contract agreements.",
      imagePath: "/highlights/media__1785138289974.png"
    },
    {
      id: "reports",
      name: "Reports",
      description: "Generate rich AP reports, track spending patterns, and analyze cash flow projections dynamically.",
      imagePath: "/highlights/media__1785138282706.png"
    }
  ];

  const arItems = [
    {
      id: "invoices",
      name: "Invoices",
      description: "Create and dispatch professional e-invoices, automate recurring billing cycles, and track invoice statuses.",
      imagePath: "/highlights/media__1785138033416.png"
    },
    {
      id: "customers",
      name: "Customers",
      description: "Manage customer profiles, track outstanding balances, set credit limits, and invite them via Peppol.",
      imagePath: "/highlights/media__1785138289974.png"
    },
    {
      id: "collections",
      name: "Collections",
      description: "Automate follow-up reminders, trigger payment links, and send payment reminders automatically.",
      imagePath: "/highlights/media__1785138028070.png"
    },
    {
      id: "reconciliation",
      name: "Reconciliation",
      description: "Instantly match received payments against outstanding customer invoices using intelligent bank sync matching.",
      imagePath: "/highlights/media__1785138019990.png"
    }
  ];

  let activeMainTab: 'ap' | 'ar' = 'ap';
  let activeSubId = 'requisition';

  const mainTabsContainer = document.getElementById('highlights-main-tabs');
  const mainDescElement = document.getElementById('highlights-main-desc');
  const timelineContainer = document.getElementById('highlights-timeline-menu');
  const cardsStackContainer = document.getElementById('highlights-cards-stack');

  const renderHighlights = () => {
    if (!mainTabsContainer || !mainDescElement || !timelineContainer || !cardsStackContainer) return;

    const items = activeMainTab === 'ap' ? apItems : arItems;
    const activeSubIndex = items.findIndex(item => item.id === activeSubId);
    const activeItem = items[activeSubIndex >= 0 ? activeSubIndex : 0];

    // 1. Render Segmented Main Tabs
    mainTabsContainer.innerHTML = `
      <div class="highlights-pill-switcher">
        <button class="main-tab-btn ${activeMainTab === 'ap' ? 'active' : ''}" id="btn-tab-ap">
          <span class="tab-dot orange"></span> Accounts Payable
        </button>
        <button class="main-tab-btn ${activeMainTab === 'ar' ? 'active' : ''}" id="btn-tab-ar">
          <span class="tab-dot blue"></span> Accounts Receivables
        </button>
      </div>
    `;

    document.getElementById('btn-tab-ap')?.addEventListener('click', () => {
      if (activeMainTab !== 'ap') {
        activeMainTab = 'ap';
        activeSubId = 'requisition';
        renderHighlights();
      }
    });

    document.getElementById('btn-tab-ar')?.addEventListener('click', () => {
      if (activeMainTab !== 'ar') {
        activeMainTab = 'ar';
        activeSubId = 'invoices';
        renderHighlights();
      }
    });

    // 2. Render Main Description
    mainDescElement.textContent = activeMainTab === 'ap'
      ? "Effortlessly schedule payments and streamline your finances with automatic payments, eliminating manual processing."
      : "Optimize billing timelines, send electronic invoices instantly, and accelerate payment collection via intelligent bank sync matching.";

    // 3. Render Numbered Timeline Items
    timelineContainer.innerHTML = '';
    items.forEach((item, index) => {
      const isActive = item.id === activeSubId;
      const block = document.createElement('div');
      block.className = `sub-menu-item-block ${isActive ? 'active' : ''}`;
      
      const numStr = (index + 1).toString().padStart(2, '0');
      
      block.innerHTML = `
        <div class="sub-menu-header">
          <span class="sub-menu-num">${numStr}</span>
          <span class="sub-menu-title">${item.name}</span>
        </div>
        ${isActive ? `<p class="sub-menu-desc">${item.description}</p>` : ''}
      `;

      block.addEventListener('click', () => {
        if (activeSubId !== item.id) {
          activeSubId = item.id;
          renderHighlights();
        }
      });

      timelineContainer.appendChild(block);
    });

    // 4. Render Upgraded Window Screen Frame
    if (activeItem) {
      cardsStackContainer.innerHTML = `
        <div class="highlight-window-frame">
          <div class="window-topbar">
            <div class="window-title-badge">
              <span class="pulse-dot"></span>
              ${activeMainTab.toUpperCase()} Module: <strong>${activeItem.name}</strong>
            </div>
          </div>
          <div class="window-image-container">
            <img src="${activeItem.imagePath}" alt="${activeItem.name}" class="stacked-card-img" />
          </div>
        </div>
      `;

      // Smooth GSAP reveal transition
      const frameEl = cardsStackContainer.querySelector('.highlight-window-frame');
      if (frameEl) {
        gsap.fromTo(
          frameEl,
          { opacity: 0, y: 12, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'power2.out' }
        );
      }
    }
  };

  // Initial render
  renderHighlights();

  type MandateStageId = '2025' | '2028' | '2031';

  const mandateStages: Record<MandateStageId, {
    progress: string;
    status: string;
    phaseLabel: string;
    kicker: string;
    title: string;
    copy: string;
  }> = {
    '2025': {
      progress: '0.2',
      status: 'Active phase: Nov 2025',
      phaseLabel: 'New GST registrants',
      kicker: 'First wave',
      title: 'New GST registration readiness',
      copy: 'Prepare invoice data, approval workflows, and Peppol-ready e-invoicing before registration volume grows.'
    },
    '2028': {
      progress: '0.68',
      status: 'Rollout window: 2028-2031',
      phaseLabel: 'Existing GST businesses',
      kicker: 'Progressive rollout',
      title: 'Implementation dates by notice',
      copy: 'Existing GST-registered businesses should be ready for phased onboarding as implementation dates are assigned.'
    },
    '2031': {
      progress: '1',
      status: 'Target state: 2031+',
      phaseLabel: 'InvoiceNow network',
      kicker: 'Network complete',
      title: 'All businesses onboarded',
      copy: 'Invoice workflows become network-first, reducing manual submissions and improving compliance visibility.'
    }
  };

  const initMandateRoadmap = () => {
    const visual = document.getElementById('mandate-visual');
    const status = document.getElementById('mandate-status');
    const phaseLabel = document.getElementById('mandate-phase-label');
    const kicker = document.getElementById('mandate-insight-kicker');
    const title = document.getElementById('mandate-insight-title');
    const copy = document.getElementById('mandate-insight-copy');
    const controls = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-mandate-stage]'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!visual || controls.length === 0) return;

    let activeStage: MandateStageId = '2025';

    const setStage = (stageId: MandateStageId, animate = true) => {
      const stage = mandateStages[stageId];
      if (!stage) return;

      activeStage = stageId;
      visual.style.setProperty('--mandate-line-progress', stage.progress);

      controls.forEach((control) => {
        const isActive = control.dataset.mandateStage === stageId;
        control.classList.toggle('active', isActive);
        control.setAttribute('aria-pressed', String(isActive));
        const parentNode = control.closest('.roadmap-node-3d');
        if (parentNode) {
          parentNode.classList.toggle('active', isActive);
        }
      });

      // Animate SVG path dashoffset based on active stage
      const activePath = document.querySelector<SVGPathElement>('.roadmap-path-active');
      if (activePath) {
        const offsetMap: Record<MandateStageId, number> = { '2025': 650, '2028': 320, '2031': 0 };
        gsap.to(activePath, { strokeDashoffset: offsetMap[stageId], duration: 0.6, ease: 'power2.out' });
      }

      if (status) status.textContent = stage.status;
      if (phaseLabel) phaseLabel.textContent = stage.phaseLabel;
      if (kicker) kicker.textContent = stage.kicker;
      if (title) title.textContent = stage.title;
      if (copy) copy.textContent = stage.copy;

      if (!animate || prefersReducedMotion) return;

      gsap.fromTo(
        [kicker, title, copy].filter(Boolean),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out' }
      );
    };

    // 3D Stage Mouse Tilt Effect
    const stage3d = document.getElementById('roadmap-3d-stage');
    if (stage3d && !prefersReducedMotion) {
      stage3d.addEventListener('mousemove', (e) => {
        const rect = stage3d.getBoundingClientRect();
        const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
        const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(stage3d, {
          rotateY: mouseX * 12,
          rotateX: -mouseY * 10,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
      stage3d.addEventListener('mouseleave', () => {
        gsap.to(stage3d, { rotateY: 0, rotateX: 0, duration: 0.7, ease: 'power2.out' });
      });
    }

    controls.forEach((control) => {
      control.addEventListener('click', () => {
        const stageId = control.dataset.mandateStage as MandateStageId | undefined;
        if (stageId && stageId !== activeStage) {
          setStage(stageId);
        }
      });
    });

    setStage(activeStage, false);

    if (!prefersReducedMotion) {
      gsap.fromTo(
        '.mandate-header-center > *',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#gst-mandate',
            start: 'top 76%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '#roadmap-3d-stage',
        { opacity: 0, y: 40, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#gst-mandate',
            start: 'top 70%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.roadmap-node-3d',
        { opacity: 0, y: 35, scale: 0.85 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: '#gst-mandate',
            start: 'top 65%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.mandate-insight-box',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#gst-mandate',
            start: 'top 60%',
            once: true
          }
        }
      );
    }

    const parallaxLayers = Array.from(document.querySelectorAll<HTMLElement>('[data-mandate-depth]'));

    visual.addEventListener('mousemove', (event) => {
      const rect = visual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      parallaxLayers.forEach((layer) => {
        const depth = Number(layer.dataset.mandateDepth || '0.1');
        gsap.to(layer, {
          x: x * 90 * depth,
          y: y * 70 * depth,
          rotateX: -y * 4 * depth,
          rotateY: x * 5 * depth,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    });

    visual.addEventListener('mouseleave', () => {
      parallaxLayers.forEach((layer) => {
        gsap.to(layer, {
          x: 0,
          y: 0,
          rotateX: 0,
          rotateY: 0,
          duration: 0.65,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    });
  };

  initMandateRoadmap();

  type AdoptionBenefitId = 'costs' | 'transition' | 'technical' | 'productivity';

  const adoptionBenefits: Record<AdoptionBenefitId, {
    chip: string;
    primary: string;
    secondary: string;
    rate: string;
    label: string;
    title: string;
    copy: string;
  }> = {
    costs: {
      chip: 'Cost readiness',
      primary: '$120,435',
      secondary: '1,248',
      rate: '96%',
      label: 'Current benefit focus',
      title: 'Lower Implementation Costs',
      copy: 'Avoid late-stage vendor rushes and keep implementation spend predictable.'
    },
    transition: {
      chip: 'Team onboarding',
      primary: '3 teams',
      secondary: '42 hrs',
      rate: '88%',
      label: 'Current benefit focus',
      title: 'Seamless Staff Transition',
      copy: 'Give staff time to adapt to new approval and e-invoicing workflows.'
    },
    technical: {
      chip: 'Integration health',
      primary: '7 checks',
      secondary: '0 gaps',
      rate: 'Ready',
      label: 'Current benefit focus',
      title: 'Tackle Technical Challenges Early',
      copy: 'Resolve system integrations and supplier readiness before checks begin.'
    },
    productivity: {
      chip: 'Productivity lift',
      primary: '18 hrs',
      secondary: '62%',
      rate: '2x',
      label: 'Current benefit focus',
      title: 'Instant Productivity Gains',
      copy: 'Reduce repetitive entry and shift finance teams toward higher-value work.'
    }
  };

  const initAdoptionBenefits = () => {
    const visual = document.getElementById('adoption-visual');
    const chip = document.getElementById('adoption-dashboard-chip');
    const primary = document.getElementById('adoption-kpi-primary');
    const secondary = document.getElementById('adoption-kpi-secondary');
    const rate = document.getElementById('adoption-kpi-rate');
    const label = document.getElementById('adoption-dashboard-label');
    const title = document.getElementById('adoption-dashboard-title');
    const copy = document.getElementById('adoption-dashboard-copy');
    const controls = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-adopt-benefit]'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!visual || controls.length === 0) return;

    const setBenefit = (benefitId: AdoptionBenefitId, animate = true) => {
      const benefit = adoptionBenefits[benefitId];
      if (!benefit) return;

      controls.forEach((control) => {
        const isActive = control.dataset.adoptBenefit === benefitId;
        control.classList.toggle('active', isActive);
        control.setAttribute('aria-pressed', String(isActive));
      });

      if (chip) chip.textContent = benefit.chip;
      if (primary) primary.textContent = benefit.primary;
      if (secondary) secondary.textContent = benefit.secondary;
      if (rate) rate.textContent = benefit.rate;
      if (label) label.textContent = benefit.label;
      if (title) title.textContent = benefit.title;
      if (copy) copy.textContent = benefit.copy;

      if (!animate || prefersReducedMotion) return;

      gsap.fromTo(
        [chip, primary, secondary, rate, title, copy].filter(Boolean),
        { opacity: 0.55, y: 6 },
        { opacity: 1, y: 0, duration: 0.32, stagger: 0.025, ease: 'power2.out' }
      );
    };

    controls.forEach((control) => {
      const benefitId = control.dataset.adoptBenefit as AdoptionBenefitId | undefined;

      control.addEventListener('mouseenter', () => {
        if (benefitId) setBenefit(benefitId);
      });

      control.addEventListener('focus', () => {
        if (benefitId) setBenefit(benefitId);
      });

      control.addEventListener('click', () => {
        if (benefitId) setBenefit(benefitId);
      });
    });

    setBenefit('costs', false);

    if (prefersReducedMotion) return;

    const usePinnedStory = window.matchMedia('(min-width: 1024px)').matches;

    if (usePinnedStory) {
      gsap.set('.adoption-copy', { opacity: 0, x: 50 });
      gsap.set('.adoption-benefit-card', { opacity: 0, y: 24, scale: 0.96 });
      gsap.set('.adoption-float-card', { opacity: 0, y: 24, scale: 0.9 });
      gsap.set('.adoption-dashboard-main', { opacity: 1, y: 0 }); // ensure laptop screen shows content immediately

      // Laptop starts centered & prominent
      gsap.set('.adoption-laptop-base', { opacity: 0.8, scaleY: 0.6 });
      gsap.set('.adoption-laptop', {
        opacity: 1,
        xPercent: 54,   // centered on the viewport
        y: 10,
        scale: 1.30,    // prominent centered view
        rotateX: 2,
        transformOrigin: 'center center'
      });

      const adoptionStory = gsap.timeline({
        scrollTrigger: {
          trigger: '#adopt-invoicenow',
          start: 'top top',
          end: '+=110%',
          pin: true,
          scrub: 0.5,
          anticipatePin: 1
        }
      });

      adoptionStory
        // ── Step 1: Chart bars & base fill smoothly as scroll starts ──
        .fromTo(
          '.adoption-bars span',
          { height: 0 },
          {
            height: (_, target) => (target as HTMLElement).style.getPropertyValue('--bar-height') || '50%',
            duration: 0.22,
            stagger: 0.02,
            ease: 'power3.out'
          },
          0.02
        )
        .to('.adoption-laptop-base', {
          opacity: 1,
          scaleY: 1,
          duration: 0.20,
          ease: 'power2.out'
        }, 0.05)
        .to('.adoption-laptop', {
          rotateX: 0,
          duration: 0.18,
          ease: 'power1.out'
        }, 0.10)

        // ── Step 2: Around midpoint (~35-40% scroll), laptop glides left & right content reveals ──
        .to('.adoption-laptop', {
          xPercent: 0,
          y: 0,
          scale: 1,
          duration: 0.40,
          ease: 'power2.inOut'
        }, 0.25)
        .to('.adoption-copy', {
          opacity: 1,
          x: 0,
          duration: 0.35,
          ease: 'power2.out'
        }, 0.35)
        .to('.adoption-float-card', {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.32,
          stagger: 0.04,
          ease: 'back.out(1.4)'
        }, 0.45)
        .to('.adoption-benefit-card', {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.32,
          stagger: 0.04,
          ease: 'power2.out'
        }, 0.55);

    } else {
      gsap.fromTo(
        '.adoption-copy > *',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#adopt-invoicenow',
            start: 'top 80%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.adoption-laptop',
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#adopt-invoicenow',
            start: 'top 80%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.adoption-float-card',
        { opacity: 0, y: 24, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: '#adopt-invoicenow',
            start: 'top 75%',
            once: true
          }
        }
      );
    }

    const parallaxLayers = Array.from(document.querySelectorAll<HTMLElement>('[data-adopt-depth]'));

    visual.addEventListener('mousemove', (event) => {
      const rect = visual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      parallaxLayers.forEach((layer) => {
        const depth = Number(layer.dataset.adoptDepth || '0.1');
        gsap.to(layer, {
          x: x * 84 * depth,
          y: y * 64 * depth,
          rotateX: -y * 5 * depth,
          rotateY: x * 6 * depth,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    });

    visual.addEventListener('mouseleave', () => {
      parallaxLayers.forEach((layer) => {
        gsap.to(layer, {
          x: 0,
          y: 0,
          rotateX: 0,
          rotateY: 0,
          duration: 0.65,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    });
  };

  initAdoptionBenefits();

  // Next-Gen Interactive Stage Showcase for 5 Ways InvoiceNow Benefits
  const initFiveBenefitsAnimation = () => {
    const section = document.getElementById('invoicenow-benefits');
    const selectorCards = Array.from(document.querySelectorAll<HTMLElement>('.feature-selector-card'));
    const displayTitle = document.getElementById('feature-display-title');
    const displayDesc = document.getElementById('feature-display-desc');
    const displayChips = document.getElementById('feature-display-chips');
    const displayImg = document.getElementById('feature-display-img') as HTMLImageElement | null;
    const displayBadge = document.getElementById('feature-display-badge');
    const displayFrame = document.querySelector<HTMLElement>('.display-screen-frame');

    if (!section || selectorCards.length === 0) return;

    const featureData = [
      {
        title: 'Reduced Manual Work',
        desc: 'Dramatically slashes time spent on repetitive manual data entry and invoice processing. Autonomous Peppol document recognition extracts and validates line items instantly into your ERP ledger.',
        chips: ['✓ Automated 3-Way Matching', '✓ Instant Discrepancy Alerts', '✓ Zero Manual Entry'],
        img: '/benefits/reduced-manual-work.jpg',
        badge: '⚡ 90% Time Saved'
      },
      {
        title: 'Simplified Invoicing',
        desc: 'Manage all invoicing data—including commercial business partners and government entities—through a single digital solution with centralized visibility and real-time tracking.',
        chips: ['✓ Single AR/AP Portal', '✓ Real-Time Status Tracking', '✓ Multi-Entity Support'],
        img: '/benefits/simplified-invoicing.jpg',
        badge: '✨ Unified Hub'
      },
      {
        title: 'Faster GST Processing',
        desc: 'Enjoy built-in system checks that reduce reporting errors, leading to significantly faster GST audits and accelerated tax refunds directly from IRAS.',
        chips: ['✓ IRAS Tax Code Validation', '✓ 3x Faster Audit Refund', '✓ Audit-Proof Trail'],
        img: '/benefits/faster-gst-processing.jpg',
        badge: '🛡️ IRAS Approved'
      },
      {
        title: 'Enterprise Data Security',
        desc: 'Enhanced reliability and enterprise security under the international Peppol network with AES-256 end-to-end encryption and ISO 27001 certification.',
        chips: ['✓ AES-256 Bit Encryption', '✓ ISO 27001 Certified', '✓ 99.99% Uptime SLA'],
        img: '/benefits/data-security.jpg',
        badge: '🔒 ISO 27001'
      },
      {
        title: 'Global Peppol Connectivity',
        desc: 'Seamlessly connect with thousands of international businesses across markets already on the Peppol network, including SG, AU, JP, NZ, and the European Union.',
        chips: ['✓ 40+ Peppol Countries', '✓ 500k+ Connected Vendors', '✓ Native BIS Billing 3.0'],
        img: '/benefits/global-connectivity.jpg',
        badge: '🌐 40+ Countries'
      }
    ];

    selectorCards.forEach((card) => {
      card.addEventListener('click', () => {
        const index = parseInt(card.getAttribute('data-feature-index') || '0', 10);
        const data = featureData[index];
        if (!data) return;

        selectorCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        if (displayFrame) {
          gsap.to(displayFrame, {
            opacity: 0.4,
            y: 8,
            duration: 0.15,
            onComplete: () => {
              if (displayTitle) displayTitle.textContent = data.title;
              if (displayDesc) displayDesc.textContent = data.desc;
              if (displayBadge) displayBadge.textContent = `✓ ${data.badge}`;
              if (displayImg) displayImg.src = data.img;
              if (displayChips) {
                displayChips.innerHTML = data.chips.map(c => `<span class="chip">${c}</span>`).join('');
              }

              gsap.to(displayFrame, {
                opacity: 1,
                y: 0,
                duration: 0.25,
                ease: 'power2.out'
              });
            }
          });
        }
      });
    });
  };

  initFiveBenefitsAnimation();

  // GSAP ScrollTrigger for Government Grants Section
  const initGovernmentFundingAnimation = () => {
    const section = document.getElementById('government-funding');
    const grantRows = Array.from(document.querySelectorAll<HTMLElement>('.grant-row-card'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!section || grantRows.length === 0) return;

    if (!prefersReducedMotion) {
      // 1. Header Reveal
      gsap.fromTo(
        '.funding-header > *',
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#government-funding',
            start: 'top 75%',
            once: true
          }
        }
      );

      // 2. Grant Rows Staggered Reveal
      gsap.fromTo(
        grantRows,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#government-funding',
            start: 'top 75%',
            once: true
          }
        }
      );
    }
  };

  initGovernmentFundingAnimation();

  // Mobile Menu Navigation Toggle
  const initMobileMenu = () => {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('main-nav');

    if (!toggleBtn || !navLinks) return;

    const closeMenu = () => {
      navLinks.classList.remove('mobile-open');
      document.body.classList.remove('mobile-nav-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>`;
    };

    const openMenu = () => {
      navLinks.classList.add('mobile-open');
      document.body.classList.add('mobile-nav-open');
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
    };

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navLinks.classList.contains('mobile-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    // Close when clicking outside the menu
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target as Node) && !toggleBtn.contains(e.target as Node)) {
        closeMenu();
      }
    });
  };

  initMobileMenu();

  // Smooth Autoscroll Navigation Handler
  const initSmoothAutoScroll = () => {
    // Map navigation anchor hashes to exact target DOM elements
    const resolveTargetElement = (hash: string): HTMLElement | null => {
      const cleanHash = hash.replace('#', '').trim();
      if (!cleanHash) return null;

      // Direct ID match
      let el = document.getElementById(cleanHash);
      if (el) return el;

      // Sitemap section aliases
      if (cleanHash === 'pricing') {
        return document.getElementById('pricing') || document.getElementById('pricing-plans') || document.getElementById('adopt-invoicenow');
      }
      if (cleanHash === 'invoicenow') {
        return document.getElementById('invoicenow') || document.getElementById('invoicenow-hub') || document.getElementById('gst-mandate');
      }
      if (cleanHash === 'news') {
        return document.getElementById('news') || document.getElementById('news-hub');
      }
      if (cleanHash === 'foc-package') {
        return document.getElementById('foc-package') || document.getElementById('foc-package-section') || document.getElementById('government-funding');
      }
      if (cleanHash === 'faq') {
        return document.getElementById('faq') || document.getElementById('faq-section');
      }
      if (cleanHash === 'cta-banner' || cleanHash === 'hero') {
        return document.getElementById('hero') || document.body;
      }
      return null;
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const targetAnchor = (e.target as HTMLElement).closest('a[href*="#"]');
      if (!targetAnchor) return;

      const href = targetAnchor.getAttribute('href');
      if (!href || href === '#' || href === 'javascript:void(0)') return;

      const hashIndex = href.indexOf('#');
      if (hashIndex === -1) return;

      const hash = href.substring(hashIndex);

      // Standalone Tab Page Routes switch page mode cleanly
      const tabRoutes = [
        '#pricing',
        '#invoicenow',
        '#news',
        '#foc-package',
        '#faq',
        '#contact',
        '#contact-us',
        '#register',
        '#terms',
        '#privacy',
        '#home',
        '#agileap-platform',
        '#enterprise-erp-integration',
        '#invoicenow-api',
        '#ai-finance-automation'
      ];
      if (tabRoutes.includes(hash)) {
        e.preventDefault();
        window.location.hash = hash;
        window.scrollTo(0, 0);

        // Close any open nav dropdowns
        document.querySelectorAll('.nav-dropdown.open').forEach(dd => {
          dd.classList.remove('open');
          dd.querySelector('.nav-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
        });

        // Close mobile dropdown if open
        const navLinksEl = document.getElementById('main-nav');
        const toggleBtn = document.getElementById('mobile-menu-toggle');
        if (navLinksEl && navLinksEl.classList.contains('mobile-open')) {
          navLinksEl.classList.remove('mobile-open');
          document.body.classList.remove('mobile-nav-open');
          if (toggleBtn) {
            toggleBtn.classList.remove('active');
            toggleBtn.setAttribute('aria-expanded', 'false');
            toggleBtn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>`;
          }
        }
        return;
      }

      const targetElement = resolveTargetElement(hash);

      if (targetElement) {
        e.preventDefault();

        // Calculate offset for fixed main header and top ads bar
        const mainHeader = document.getElementById('main-header');
        const topAdsBar = document.getElementById('top-ads-bar');
        
        let headerOffset = 65;
        if (mainHeader) {
          headerOffset = mainHeader.offsetHeight;
        }
        if (topAdsBar && !topAdsBar.classList.contains('dismissed')) {
          headerOffset += topAdsBar.offsetHeight;
        }

        const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = Math.max(0, elementPosition - headerOffset - 12);

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Update browser URL hash without causing instant page jump
        if (window.history.pushState) {
          window.history.pushState(null, '', hash);
        }
      }
    };

    document.body.addEventListener('click', handleAnchorClick);
  };

  initSmoothAutoScroll();

  // Save plan info to sessionStorage when a plan button is clicked
  document.querySelectorAll<HTMLAnchorElement>('a[data-plan]').forEach(btn => {
    btn.addEventListener('click', () => {
      sessionStorage.setItem('reg-plan',  btn.dataset.plan  || 'FOC Package');
      sessionStorage.setItem('reg-price', btn.dataset.price || 'SGD 0');
    });
  });

  // Top Ads Banner Handler
  const initTopAdsBar = () => {
    const topAdsBar = document.getElementById('top-ads-bar');
    const closeAdsBtn = document.getElementById('close-ads-btn');

    if (!topAdsBar) return;

    const updateAdsBarHeight = () => {
      if (topAdsBar.classList.contains('dismissed')) return;
      const height = topAdsBar.offsetHeight;
      document.documentElement.style.setProperty('--ads-bar-height', `${height}px`);
      document.body.classList.add('has-ads-bar');
    };

    updateAdsBarHeight();
    window.addEventListener('resize', updateAdsBarHeight);

    if (closeAdsBtn) {
      closeAdsBtn.addEventListener('click', () => {
        topAdsBar.classList.add('dismissed');
        document.body.classList.remove('has-ads-bar');
        document.documentElement.style.setProperty('--ads-bar-height', '0px');
      });
    }
  };

  initTopAdsBar();

  // Floating Promo Card Pop Up Handler
  const initFloatingAdsCard = () => {
    const card = document.getElementById('floating-ads-card');
    const closeBtn = document.getElementById('close-floating-ads-btn');
    if (!card) return;

    // Pop up floating promo card after 1.2s on page load
    setTimeout(() => {
      if (!card.classList.contains('dismissed')) {
        card.classList.add('active');
      }
    }, 1200);

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        card.classList.remove('active');
        card.classList.add('dismissed');
      });
    }
  };

  initFloatingAdsCard();

  // Scroll Down Indicator Fade Handler
  const initScrollDownIndicator = () => {
    const scrollBtn = document.getElementById('scroll-down-btn');
    if (!scrollBtn) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 180) {
        scrollBtn.classList.add('hidden-scroll');
      } else {
        scrollBtn.classList.remove('hidden-scroll');
      }
    });
  };

  initScrollDownIndicator();

  // News & Announcements Hub Interactive Handler
  const initNewsHub = () => {
    interface NewsArticle {
      id: number;
      dateTag: string;
      category: string;
      title: string;
      bannerTitleHtml: string;
      promoCode?: string;
      dateVal: string;
      locationVal: string;
      presentationVal: string;
      leadParagraph: string;
      calloutText: string;
      signoffText: string;
      primaryCtaText: string;
      primaryCtaLink: string;
    }

    const articles: NewsArticle[] = [
      {
        id: 0,
        dateTag: "Jul 2026",
        category: "Event",
        title: "We Are Exhibiting at the InvoiceNow Fair 2026!",
        bannerTitleHtml: 'We Are Exhibiting at the <span class="highlight-orange">InvoiceNow</span> Fair 2026!',
        promoCode: "INFAP2026",
        dateVal: "29 July 2026",
        locationVal: "Suntec Singapore Convention & Exhibition Centre",
        presentationVal: "2:30 PM",
        leadParagraph: "Come visit our booth to chat with our team and see live demonstrations of how we can prepare your business for the upcoming mandates!",
        calloutText: "Don't miss our special presentation at <strong>2:30 PM</strong>. Join our talk to learn how to claim your government funding, optimize your workflows, and unlock a special <strong>1-day-only InvoiceNow Fair package</strong> when you sign up for AgileAP on the day of the event!",
        signoffText: "See you at Suntec!",
        primaryCtaText: "Claim Fair Promo Package",
        primaryCtaLink: "#government-funding"
      },
      {
        id: 1,
        dateTag: "Apr 2026",
        category: "Guide",
        title: "Educational Resources",
        bannerTitleHtml: 'Master E-Invoicing with AgileAP <span class="highlight-orange">Educational Resources</span>',
        dateVal: "15 April 2026",
        locationVal: "Online Knowledge Base & Webinars",
        presentationVal: "On-Demand Access",
        leadParagraph: "Access our comprehensive library of guides, video tutorials, and interactive walkthroughs to streamline your accounts payable and receivable operations.",
        calloutText: "Learn how top Asian enterprises cut processing costs by over 70% using <strong>AgileAP Automated 3-Way Invoice Matching</strong> and Peppol e-invoicing standards.",
        signoffText: "Explore our latest guides today!",
        primaryCtaText: "Access Resource Center",
        primaryCtaLink: "#invoicenow-benefits"
      },
      {
        id: 2,
        dateTag: "Apr 2026",
        category: "Roadmap",
        title: "Mandatory GST InvoiceNow Implementation Roadmap",
        bannerTitleHtml: 'Singapore Mandatory <span class="highlight-orange">GST InvoiceNow</span> Implementation Roadmap',
        dateVal: "10 April 2026",
        locationVal: "IRAS Compliance Portal & AgileAP Platform",
        presentationVal: "Phased Mandate (2025 - 2031)",
        leadParagraph: "IRAS and IMDA have introduced progressive mandatory phases requiring all GST-registered businesses in Singapore to transmit invoice data directly to IRAS via the Peppol-based InvoiceNow network.",
        calloutText: "<strong>Implementation Phase Roadmap:</strong><br>• <strong>Phase 1 (1 May 2025):</strong> Soft launch & voluntary early adoption.<br>• <strong>Phase 2 (1 Nov 2025):</strong> Mandatory for newly incorporated GST-registered companies.<br>• <strong>Phase 3 (1 Apr 2026):</strong> Mandatory for all new GST-registered entities.<br>• <strong>Phases 4-6 (2027-2031):</strong> Progressive rollout across all existing GST-registered businesses.<br><br>Claim up to <strong>$1,000 GST Transition Grant</strong> & 70% CTC subsidies when adopting AgileAP Accredited Access Point Solution.",
        signoffText: "Check your mandatory onboarding date & claim your government grant with AgileAP today!",
        primaryCtaText: "Check Onboarding Date & Grants",
        primaryCtaLink: "#invoicenow"
      },
      {
        id: 3,
        dateTag: "Apr 2026",
        category: "Product",
        title: "Seamless ERP Integration with AgileAP",
        bannerTitleHtml: 'Seamless <span class="highlight-orange">ERP & Accounting Integration</span> with AgileAP',
        dateVal: "05 April 2026",
        locationVal: "AgileAP Cloud Ecosystem",
        presentationVal: "Instant Turnkey Setup",
        leadParagraph: "Connect AgileAP with SAP, Oracle, Xero, QuickBooks, and custom ERP systems with zero code required.",
        calloutText: "Our bidirectional API synchronizes invoices, purchase orders, vendor lists, and payment statuses in real-time with <strong>99.8% extraction accuracy</strong>.",
        signoffText: "Streamline your financial tech stack!",
        primaryCtaText: "Request ERP Integration Demo",
        primaryCtaLink: "#cta-banner"
      },
      {
        id: 4,
        dateTag: "Apr 2026",
        category: "Grants",
        title: "Funding & Support for Businesses",
        bannerTitleHtml: 'Government <span class="highlight-orange">Funding & Support</span> for Businesses',
        promoCode: "GRANT2026",
        dateVal: "01 April 2026",
        locationVal: "IMDA & EnterpriseSG Grant Program",
        presentationVal: "Up to 50% - 70% Subsidies",
        leadParagraph: "Discover government grants and subsidies designed to accelerate digital financial transformation for Singapore businesses.",
        calloutText: "Eligible businesses can tap into the <strong>InvoiceNow Adoption Grant (IAG)</strong> and CTC grants to offset implementation costs for AgileAP automation packages.",
        signoffText: "Apply for your government subsidies today!",
        primaryCtaText: "Check Eligibility Now",
        primaryCtaLink: "#government-funding"
      },
      {
        id: 5,
        dateTag: "Mar 2025",
        category: "Award",
        title: "AgileAP Recognized as an Affordable e-Invoicing Solution by MDEC",
        bannerTitleHtml: 'AgileAP Recognized as an <span class="highlight-orange">Affordable e-Invoicing Leader</span> by MDEC',
        dateVal: "20 March 2025",
        locationVal: "Kuala Lumpur, Malaysia",
        presentationVal: "MDEC Digital Economy Summit",
        leadParagraph: "Malaysia Digital Economy Corporation (MDEC) has officially recognized AgileAP as an accredited, high-performance e-Invoicing solution for SMEs and enterprise corporations.",
        calloutText: "This recognition highlights AgileAP's commitment to delivering enterprise-class financial automation at accessible price points across Southeast Asia.",
        signoffText: "Empowering businesses across APAC!",
        primaryCtaText: "Learn More About AgileAP",
        primaryCtaLink: "#adopt-invoicenow"
      },
      {
        id: 6,
        dateTag: "Oct 2024",
        category: "Accreditation",
        title: "AgileAP Receives Peppol-Ready Solution Provider (PRSP) Accreditation from MDEC Malaysia",
        bannerTitleHtml: 'Official <span class="highlight-orange">Peppol-Ready (PRSP) Accreditation</span> from MDEC Malaysia',
        dateVal: "14 October 2024",
        locationVal: "MDEC Malaysia National Accreditation",
        presentationVal: "ISO & Peppol Certified",
        leadParagraph: "AgileAP has successfully earned the official Peppol-Ready Solution Provider (PRSP) accreditation from MDEC Malaysia.",
        calloutText: "Our platform complies fully with global Peppol standards, enabling seamless cross-border e-invoicing between Singapore, Malaysia, and worldwide trading partners.",
        signoffText: "Global connectivity built for modern finance!",
        primaryCtaText: "Start E-Invoicing Free",
        primaryCtaLink: "#cta-banner"
      }
    ];

    const cards = Array.from(document.querySelectorAll<HTMLButtonElement>('.news-item-card'));
    const bannerTitle = document.getElementById('news-banner-title');
    const promoBadge = document.getElementById('news-promo-badge');
    const promoCode = document.getElementById('news-promo-code');
    const dateVal = document.getElementById('meta-date-val');
    const locationVal = document.getElementById('meta-location-val');
    const presentationVal = document.getElementById('meta-presentation-val');
    const articleBody = document.getElementById('news-article-body');

    if (cards.length === 0) return;

    cards.forEach((card, index) => {
      card.addEventListener('click', () => {
        const article = articles[index];
        if (!article) return;

        // Update active class
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        // Update banner title
        if (bannerTitle) bannerTitle.innerHTML = article.bannerTitleHtml;

        // Update promo code badge
        if (promoBadge && promoCode) {
          if (article.promoCode) {
            promoCode.textContent = article.promoCode;
            promoBadge.style.display = 'flex';
          } else {
            promoBadge.style.display = 'none';
          }
        }

        // Update meta fields
        if (dateVal) dateVal.textContent = article.dateVal;
        if (locationVal) locationVal.textContent = article.locationVal;
        if (presentationVal) presentationVal.textContent = article.presentationVal;

        // Update article body content
        if (articleBody) {
          articleBody.innerHTML = `
            <p class="lead-paragraph">${article.leadParagraph}</p>
            <div class="highlight-callout-box">
              <p>${article.calloutText}</p>
            </div>
            <p class="signoff-text"><em>${article.signoffText}</em></p>
          `;
        }

        // Update action CTAs
        const primaryCtaBtn = document.querySelector<HTMLAnchorElement>('.btn-news-primary');
        if (primaryCtaBtn) {
          primaryCtaBtn.setAttribute('href', article.primaryCtaLink);
          const span = primaryCtaBtn.querySelector('span');
          if (span) span.textContent = article.primaryCtaText;
        }
      });
    });
  };

  initNewsHub();

  // Multi-Page Tab Router System
  const initPageRouter = () => {
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('#main-nav a'));
    const logoLink = document.querySelector<HTMLAnchorElement>('.logo a');

    const removeAllPageModes = () => {
      document.body.classList.remove(
        'page-mode-home',
        'page-mode-pricing',
        'page-mode-invoicenow',
        'page-mode-news',
        'page-mode-foc',
        'page-mode-faq',
        'page-mode-contact',
        'page-mode-register',
        'page-mode-terms',
        'page-mode-privacy',
        'page-mode-platform',
        'page-mode-erp',
        'page-mode-api',
        'page-mode-ai',
        'news-page-mode'
      );
    };

    const setActiveNavLink = (targetHref: string) => {
      document.querySelectorAll('.nav-dropdown').forEach(dd => dd.classList.remove('has-active'));
      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === targetHref || (targetHref === '#news' && href === '#news-hub')) {
          link.classList.add('active');
          link.closest('.nav-dropdown')?.classList.add('has-active');
        } else {
          link.classList.remove('active');
        }
      });
    };

    const updateRouteState = () => {
      const hash = window.location.hash;
      removeAllPageModes();

      if (hash === '#pricing') {
        document.body.classList.add('page-mode-pricing');
        window.scrollTo(0, 0);
        setActiveNavLink('#pricing');
      } else if (hash === '#agileap-platform') {
        document.body.classList.add('page-mode-platform');
        window.scrollTo(0, 0);
        setActiveNavLink('#agileap-platform');
      } else if (hash === '#enterprise-erp-integration') {
        document.body.classList.add('page-mode-erp');
        window.scrollTo(0, 0);
        setActiveNavLink('#enterprise-erp-integration');
      } else if (hash === '#invoicenow-api') {
        document.body.classList.add('page-mode-api');
        window.scrollTo(0, 0);
        setActiveNavLink('#invoicenow-api');
      } else if (hash === '#ai-finance-automation') {
        document.body.classList.add('page-mode-ai');
        window.scrollTo(0, 0);
        setActiveNavLink('#ai-finance-automation');
      } else if (hash === '#invoicenow') {
        document.body.classList.add('page-mode-invoicenow');
        window.scrollTo(0, 0);
        setActiveNavLink('#invoicenow');
      } else if (hash === '#news' || hash === '#news-hub') {
        document.body.classList.add('page-mode-news');
        window.scrollTo(0, 0);
        setActiveNavLink('#news');
      } else if (hash === '#foc-package' || hash === '#government-funding') {
        document.body.classList.add('page-mode-foc');
        window.scrollTo(0, 0);
        setActiveNavLink('#foc-package');
      } else if (hash === '#faq') {
        document.body.classList.add('page-mode-faq');
        window.scrollTo(0, 0);
        setActiveNavLink('#faq');
      } else if (hash === '#contact' || hash === '#contact-us') {
        document.body.classList.add('page-mode-contact');
        window.scrollTo(0, 0);
        setActiveNavLink('#contact');
      } else if (hash === '#register') {
        document.body.classList.add('page-mode-register');
        window.scrollTo(0, 0);
        // Prefill plan info from sessionStorage
        const planName  = sessionStorage.getItem('reg-plan')  || 'FOC Package';
        const planPrice = sessionStorage.getItem('reg-price') || 'SGD 0';
        const badge  = document.getElementById('reg-plan-badge');
        const price  = document.getElementById('reg-plan-price');
        const orig   = document.getElementById('reg-plan-original');
        if (badge)  badge.textContent  = planName === 'FOC Package' ? 'FREE PLAN' : planName.toUpperCase();
        if (price)  price.textContent  = planPrice;
        if (orig)   orig.style.display = planName === 'FOC Package' ? '' : 'none';
      } else if (hash === '#terms' || hash === '#terms-and-conditions') {
        document.body.classList.add('page-mode-terms');
        window.scrollTo(0, 0);
      } else if (hash === '#privacy' || hash === '#privacy-policy') {
        document.body.classList.add('page-mode-privacy');
        window.scrollTo(0, 0);
      } else {
        // Homepage Mode (1 continuous page showing Unlock Business Efficiency + all sections!)
        document.body.classList.add('page-mode-home');
        setActiveNavLink('#home');
      }

      // Refresh GSAP ScrollTrigger so hidden sections don't calculate triggers
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 50);
    };

    // Pricing Toggle Handler (Monthly vs Annual 20% Discount)
    const initPricingToggle = () => {
      const toggleBtn = document.getElementById('pricing-toggle-btn');
      const monthlyLabel = document.getElementById('billing-monthly-label');
      const annualLabel = document.getElementById('billing-annual-label');
      const priceAmounts = document.querySelectorAll<HTMLElement>('.price-amount[data-monthly]');

      if (!toggleBtn) return;

      let isAnnual = false;

      toggleBtn.addEventListener('click', () => {
        isAnnual = !isAnnual;

        if (isAnnual) {
          toggleBtn.classList.add('annual');
          annualLabel?.classList.add('active');
          monthlyLabel?.classList.remove('active');

          priceAmounts.forEach(el => {
            const annualVal = el.getAttribute('data-annual');
            if (annualVal) el.textContent = annualVal;
          });
        } else {
          toggleBtn.classList.remove('annual');
          monthlyLabel?.classList.add('active');
          annualLabel?.classList.remove('active');

          priceAmounts.forEach(el => {
            const monthlyVal = el.getAttribute('data-monthly');
            if (monthlyVal) el.textContent = monthlyVal;
          });
        }
      });
    };

    initPricingToggle();

    // FAQ Accordion & Category Filter Handler
    const initFAQAccordion = () => {
      const catBtns = document.querySelectorAll<HTMLButtonElement>('.faq-cat-btn');
      const faqItems = document.querySelectorAll<HTMLElement>('.faq-item');
      const questionBtns = document.querySelectorAll<HTMLButtonElement>('.faq-question-btn');

      catBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const cat = btn.getAttribute('data-faq-category');
          catBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          faqItems.forEach(item => {
            const itemCat = item.getAttribute('data-category');
            if (cat === 'all' || itemCat === cat) {
              item.style.display = 'block';
            } else {
              item.style.display = 'none';
            }
          });
        });
      });

      questionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.faq-item');
          const isExpanded = btn.getAttribute('aria-expanded') === 'true';

          if (isExpanded) {
            btn.setAttribute('aria-expanded', 'false');
            item?.classList.remove('active');
          } else {
            questionBtns.forEach(b => {
              b.setAttribute('aria-expanded', 'false');
              b.closest('.faq-item')?.classList.remove('active');
            });
            btn.setAttribute('aria-expanded', 'true');
            item?.classList.add('active');
          }
        });
      });
    };

    initFAQAccordion();

    // InvoiceNow Page Scroll Reveal Observer
    const initInvoiceNowScrollObserver = () => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('inv-revealed');
          }
        });
      }, { threshold: 0.08 });

      document.querySelectorAll('.invoicenow-what-is-section, .invoicenow-mandate-split, .invoicenow-why-section, .why-card, .why-tax-compliance-card').forEach(el => {
        observer.observe(el);
      });
    };

    initInvoiceNowScrollObserver();

    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          window.location.hash = href;
          updateRouteState();
        }
      });
    });

    if (logoLink) {
      logoLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.hash = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        updateRouteState();
      });
    }

    window.addEventListener('hashchange', updateRouteState);
    window.addEventListener('load', updateRouteState);
    updateRouteState();
  };

  // Legal Pages Navigation Handler
  const initLegalLinks = () => {
    const footerTermsLink = document.querySelector<HTMLElement>('#footer-terms-link');
    const footerPrivacyLink = document.querySelector<HTMLElement>('#footer-privacy-link');

    if (footerTermsLink) {
      footerTermsLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.hash = '#terms';
        window.scrollTo(0, 0);
      });
    }

    if (footerPrivacyLink) {
      footerPrivacyLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.hash = '#privacy';
        window.scrollTo(0, 0);
      });
    }
  };

  // Contact Us Form Handler
  const initContactForm = () => {
    const contactForm = document.getElementById('contact-form') as HTMLFormElement | null;
    const successCard = document.getElementById('contact-success-card');
    const resetBtn = document.getElementById('contact-reset-btn');
    const submitBtn = document.getElementById('contact-submit-btn') as HTMLButtonElement | null;
    const nameInput = document.getElementById('contact-name') as HTMLInputElement | null;
    const emailInput = document.getElementById('contact-email') as HTMLInputElement | null;
    const messageInput = document.getElementById('contact-message') as HTMLTextAreaElement | null;
    const emailTarget = document.getElementById('success-email-target');

    if (!contactForm || !submitBtn) return;

    // Real-time error clearing
    [nameInput, emailInput, messageInput].forEach(input => {
      if (!input) return;
      input.addEventListener('input', () => {
        const group = input.closest('.contact-simple-group') || input.closest('.contact-form-group');
        if (group) group.classList.remove('has-error');
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let hasError = false;

      // Validate Name
      if (!nameInput || !nameInput.value.trim()) {
        const group = nameInput?.closest('.contact-simple-group') || nameInput?.closest('.contact-form-group');
        if (group) group.classList.add('has-error');
        hasError = true;
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput || !emailRegex.test(emailInput.value.trim())) {
        const group = emailInput?.closest('.contact-simple-group') || emailInput?.closest('.contact-form-group');
        if (group) group.classList.add('has-error');
        hasError = true;
      }

      if (hasError) return;

      // Submission State
      submitBtn.disabled = true;
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.innerHTML = `<span>Sending message...</span>`;

      setTimeout(() => {
        // Show success state
        if (emailTarget && emailInput) {
          emailTarget.textContent = emailInput.value.trim();
        }
        contactForm.style.display = 'none';
        if (successCard) {
          successCard.style.display = 'block';
        }
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }, 600);
    });

    // Reset button
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        contactForm.reset();
        contactForm.style.display = 'flex';
        if (successCard) successCard.style.display = 'none';
        const errorGroups = contactForm.querySelectorAll('.contact-simple-group.has-error, .contact-form-group.has-error');
        errorGroups.forEach(g => g.classList.remove('has-error'));
      });
    }
  };

  // Navigation Bar Dropdown Controller (Desktop click/keyboard & Mobile accordion)
  const initNavDropdowns = () => {
    const dropdowns = Array.from(document.querySelectorAll<HTMLElement>('.nav-dropdown'));
    if (!dropdowns.length) return;

    const closeAll = (except?: HTMLElement) => {
      dropdowns.forEach(dd => {
        if (dd !== except) {
          dd.classList.remove('open');
          dd.querySelector('.nav-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
        }
      });
    };

    dropdowns.forEach(dd => {
      const trigger = dd.querySelector<HTMLButtonElement>('.nav-dropdown-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const willOpen = !dd.classList.contains('open');
        closeAll(dd);
        dd.classList.toggle('open', willOpen);
        trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!(e.target as HTMLElement).closest('.nav-dropdown')) {
        closeAll();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAll();
    });
  };

  // Homepage Section 9: Customer Testimonials Carousel (Single slide, manual arrows)
  const initTestimonialsCarousel = () => {
    const quoteEl = document.getElementById('testimonial-quote');
    const nameEl = document.getElementById('testimonial-name');
    const companyEl = document.getElementById('testimonial-company');
    const cardEl = document.getElementById('testimonial-active-card');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    const dotsEl = document.getElementById('testimonial-dots');
    const counterEl = document.getElementById('testimonial-counter');

    if (!quoteEl || !nameEl || !companyEl || !cardEl || !prevBtn || !nextBtn) return;

    // Placeholder customer testimonials — swap with approved customer quotes when ready
    const testimonials = [
      {
        quote: "AgileAP transformed how our finance team handles supplier invoices and GST InvoiceNow compliance. What used to take days of manual matching and data entry is now completed in minutes with complete visibility.",
        name: "Rachel Tan",
        company: "Finance Director, Pacific Horizon Logistics Pte Ltd"
      },
      {
        quote: "We wanted to comply with Singapore's GST InvoiceNow requirements without replacing our existing SAP environment. AgileAP's ERP integration layer connected cleanly with zero disruption to our established workflows.",
        name: "Kenneth Lim",
        company: "Head of Enterprise IT, Meridian Industrial Holdings"
      },
      {
        quote: "Bringing both Accounts Payable and Accounts Receivable onto one platform gave our management real-time cash flow visibility. Automated approval routing eliminated bottlenecks across all departments.",
        name: "Sharon Ng",
        company: "Financial Controller, Summit Precision Engineering"
      },
      {
        quote: "Integrating AgileAP's InvoiceNow API-as-a-Service took a fraction of the time we expected. Real-time webhook status updates for Peppol delivery and IRAS filing give our operations team total confidence.",
        name: "David Koh",
        company: "VP of Engineering, Straits Commerce Group"
      }
    ];

    let currentIdx = 0;

    const renderDots = () => {
      if (!dotsEl) return;
      dotsEl.innerHTML = testimonials
        .map((_, idx) => `<button type="button" class="testimonial-dot ${idx === currentIdx ? 'active' : ''}" data-t-idx="${idx}" aria-label="View testimonial ${idx + 1}" aria-selected="${idx === currentIdx}"></button>`)
        .join('');

      dotsEl.querySelectorAll<HTMLButtonElement>('.testimonial-dot').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = Number(btn.dataset.tIdx);
          if (!Number.isNaN(target) && target !== currentIdx) {
            goTo(target);
          }
        });
      });
    };

    const updateContent = () => {
      const item = testimonials[currentIdx];
      quoteEl.textContent = item.quote;
      nameEl.textContent = item.name;
      companyEl.textContent = item.company;
      if (counterEl) {
        const cur = String(currentIdx + 1).padStart(2, '0');
        const tot = String(testimonials.length).padStart(2, '0');
        counterEl.textContent = `${cur} / ${tot}`;
      }
      renderDots();
    };

    const goTo = (nextIdx: number) => {
      cardEl.classList.add('switching');
      setTimeout(() => {
        currentIdx = (nextIdx + testimonials.length) % testimonials.length;
        updateContent();
        cardEl.classList.remove('switching');
      }, 170);
    };

    prevBtn.addEventListener('click', () => goTo(currentIdx - 1));
    nextBtn.addEventListener('click', () => goTo(currentIdx + 1));

    updateContent();
  };

  // New Page 1 (AgileAP Platform): Interactive AP & AR Visual Workflows
  const initPlatformWorkflows = () => {
    interface WorkflowModule {
      id: string;
      name: string;
      description: string;
      imagePath: string;
    }

    const platformApModules: WorkflowModule[] = apItems.map(item => ({
      id: item.id,
      name: item.name,
      description: item.description,
      imagePath: item.imagePath
    }));

    const platformArModules: WorkflowModule[] = [
      {
        id: "quotations-orders",
        name: "Quotations & Customer Orders",
        description: "Generate professional quotations and convert approved customer orders seamlessly into downstream fulfillment and billing records without manual re-entry.",
        imagePath: "/highlights/media__1785138276091.png"
      },
      {
        id: "delivery-orders",
        name: "Delivery Orders",
        description: "Create and track customer delivery orders directly from sales orders, ensuring accurate fulfillment records prior to customer invoicing.",
        imagePath: "/highlights/media__1785138030897.png"
      },
      {
        id: "ar-invoices",
        name: "Invoices",
        description: "Create and dispatch professional e-invoices via InvoiceNow/Peppol or email, automate recurring billing cycles, and track invoice statuses in real time.",
        imagePath: "/highlights/media__1785138033416.png"
      },
      {
        id: "credit-notes",
        name: "Credit Notes",
        description: "Issue and transmit structured credit notes linked directly to original customer invoices, keeping adjustments compliant with GST InvoiceNow reporting.",
        imagePath: "/highlights/media__1785138038411.png"
      },
      {
        id: "ar-customers",
        name: "Customers",
        description: "Manage customer profiles, track outstanding balances, set credit limits, and connect trading partners on the Peppol/InvoiceNow network.",
        imagePath: "/highlights/media__1785138289974.png"
      },
      {
        id: "collections-recon",
        name: "Collections & Reconciliation",
        description: "Automate payment follow-up reminders and instantly match received customer payments against open invoices for faster cash collection.",
        imagePath: "/highlights/media__1785138019990.png"
      }
    ];

    const mountWorkflow = (
      stepsContainerId: string,
      detailContainerId: string,
      modules: WorkflowModule[]
    ) => {
      const stepsEl = document.getElementById(stepsContainerId);
      const detailEl = document.getElementById(detailContainerId);
      if (!stepsEl || !detailEl || !modules.length) return;

      let activeIdx = 0;

      const render = () => {
        stepsEl.innerHTML = modules
          .map((mod, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const isActive = idx === activeIdx;
            return `
              <div class="wf-rail-item ${isActive ? 'active' : ''}">
                <button type="button" class="wf-rail-trigger" data-wf-idx="${idx}" role="tab" aria-selected="${isActive}">
                  <span class="wf-rail-num">${num}</span>
                  <span class="wf-rail-title">${mod.name}</span>
                  <span class="wf-rail-plus" aria-hidden="true">${isActive ? '−' : '+'}</span>
                </button>
                <div class="wf-rail-panel">
                  <p>${mod.description}</p>
                </div>
              </div>
            `;
          })
          .join('');

        const activeMod = modules[activeIdx];
        const stepNum = String(activeIdx + 1).padStart(2, '0');

        detailEl.innerHTML = `
          <div class="wf-editorial-stage">
            <img src="${activeMod.imagePath}" alt="AgileAP ${activeMod.name} Screen" class="wf-editorial-img" />
            <div class="wf-editorial-caption">
              <span class="wf-cap-num">${stepNum}</span>
              <span class="wf-cap-name">${activeMod.name}</span>
            </div>
          </div>
        `;

        stepsEl.querySelectorAll<HTMLButtonElement>('.wf-rail-trigger').forEach(btn => {
          btn.addEventListener('click', () => {
            const nextIdx = Number(btn.dataset.wfIdx) || 0;
            if (nextIdx !== activeIdx) {
              activeIdx = nextIdx;
              render();
            }
          });
        });
      };

      render();
    };

    mountWorkflow('platform-ap-steps', 'platform-ap-detail', platformApModules);
    mountWorkflow('platform-ar-steps', 'platform-ar-detail', platformArModules);
  };

  initNavDropdowns();
  initTestimonialsCarousel();
  initPlatformWorkflows();
  initPageRouter();
  initLegalLinks();
  initContactForm();
});
