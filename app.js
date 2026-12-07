(() => {
  'use strict';

  const EMAIL = 'royaldeadshotgamer@gmail.com';

  const PROJECTS = [
    {
      id: 'fitnessbox',
      flagship: true,
      title: 'FitnessBox — Cloud Gym SaaS',
      subtitle: 'Multi-Tenant Operations, Thermal POS & Biometric IoT Control Plane',
      date: 'Nov 2026',
      badge: { label: 'Live on Vercel', type: 'live' },
      categories: ['web', 'iot'],
      image: 'assets/fitnessbox-hero.jpg',
      alt: 'FitnessBox cloud gym SaaS and biometric access core artwork',
      shortDesc:
        'Multi-tenant gym management SaaS built with React 19, Vite 8, Tailwind v4, and Firebase. Combines real-time revenue & expiry analytics, PWA offline persistence, WebBLE/USB ESC-POS thermal receipts, WhatsApp billing automation, and 6-digit ESP32 scanner pairing.',
      summary:
        'FitnessBox replaces error-prone spreadsheets with an isolated multi-tenant SaaS control plane (/gyms/{gymId}). Gym owners manage memberships, renewals, dues, digital receipts, and physical door-access hardware from one installable Progressive Web App.',
      highlights: [
        'Multi-tenant Firestore architecture with persistentLocalCache and multi-tab offline sync.',
        'Browser-native Web Serial, Web Bluetooth (BLE GATT), and WebUSB ESC/POS driver for 58mm & 80mm thermal receipt printers.',
        'Zero-cost WhatsApp receipt & expiry reminder workflows plus Firebase Cloud Functions support.',
        'Zero-touch 6-digit linking keys that pair physical ESP32 biometric scanners directly to a gym tenant.'
      ],
      tags: ['React 19', 'Vite 8', 'Tailwind CSS v4', 'Firebase v12', 'WebBLE / ESC-POS', 'PWA'],
      links: [
        { label: 'Live App', url: 'https://fitnessbox.vercel.app', primary: true, icon: 'ti-external-link' },
        { label: 'GitHub Repo', url: 'https://github.com/Royaldeadshot/gym-management', primary: false, icon: 'ti-brand-github' }
      ]
    },
    {
      id: 'biometric-lock',
      flagship: true,
      title: 'ESP32 Biometric Access Door Lock',
      subtitle: 'Edge Fingerprint Turnstile Hardware, CAD Enclosure & C++ Firmware',
      date: 'Dec 2026',
      badge: { label: 'Hardware + Firmware', type: 'hardware' },
      categories: ['iot'],
      image: 'assets/biometric-render.png',
      alt: 'ESP32 Biometric Access Door Lock 3D render with glowing SK6812 ring',
      gallery: [
        { label: '3D Studio Render', src: 'assets/biometric-render.png', alt: '3D Fusion render of The Fitness Box biometric enclosure' },
        { label: 'Real Desk Build', src: 'assets/biometric-build.jpg', alt: 'Physical 3D-printed ESP32 biometric door lock prototype with glowing LED ring' }
      ],
      shortDesc:
        'Custom 3D-printed biometric access controller powered by an ESP32-WROOM-32, R307S optical fingerprint sensor, SK6812 8-LED ring, and 12V fail-secure solenoid lock. Runs 2,290+ lines of C++ firmware with <15ms offline caching, captive Wi-Fi setup, and OTA updates.',
      summary:
        'Engineered from PCB wiring and Fusion 360 enclosure modeling to production C++ firmware (v1.3.0) to pair directly with FitnessBox Cloud. Members scan a finger at the gym entrance, triggering sub-second membership verification, LED/audio feedback, and solenoid release.',
      highlights: [
        'Local MemberCacheEntry table delivers <15ms offline verification even if gym Wi-Fi drops.',
        'Captive Wi-Fi setup AP ("FitnessBox-Scanner") provisions SSID, password, and 6-digit gym pairing key via smartphone.',
        'Remote cloud enrollment writes fingerprint template IDs straight back to Firestore member profiles.',
        'Includes fail-secure 12V solenoid relay control, interior push-to-exit override, and automatic OTA firmware checks.'
      ],
      tags: ['ESP32 C++', 'R307S Optical', 'SK6812 LEDs', 'Fusion 360', 'KiCad', 'Firebase REST'],
      links: [
        { label: 'Watch Demo Video', url: 'https://youtu.be/H55YamFqnyw', primary: true, icon: 'ti-brand-youtube' },
        { label: 'GitHub Repo', url: 'https://github.com/Royaldeadshot/biometric-access-door-lock-system', primary: false, icon: 'ti-brand-github' }
      ]
    },
    {
      id: 'saffron-hearth',
      flagship: false,
      title: 'Saffron & Hearth — Wood-Fired Bistro',
      subtitle: 'Interactive Ordering, Delivery Zones & Live Kitchen Tracker',
      date: 'Dec 2026',
      badge: { label: 'Newest Web App', type: 'default' },
      categories: ['web'],
      image: 'assets/saffron-dining.jpg',
      alt: 'Saffron and Hearth wood-fired bistro dining scene',
      shortDesc:
        'Artisanal restaurant ordering and reservation platform built in React 19 and TypeScript. Features customizable dish modals, persistent cart drawer, delivery zone fee/ETA validation, and a live kitchen-to-courier tracker.',
      summary:
        'A full-featured hospitality web experience for a seasonal wood-fired kitchen. Designed with warm editorial typography, instant fulfillment switching (Delivery vs. Pickup), and state persisted seamlessly in localStorage.',
      highlights: [
        'Dynamic dish customization modal calculating per-option pricing and cart item deduplication keys.',
        'Zip-code delivery zone engine resolving express, core, and extended ETAs and free-delivery thresholds.',
        'Interactive Order Tracker modal stepping orders from Wood Hearth prep to thermal e-bike delivery.'
      ],
      tags: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite 8'],
      links: [
        { label: 'GitHub Repo', url: 'https://github.com/Royaldeadshot/restaurant', primary: false, icon: 'ti-brand-github' }
      ]
    },
    {
      id: 'hotel-suite',
      flagship: false,
      title: 'Hotel Vijay Grand — Booking & Staff Suite',
      subtitle: 'Luxury Hospitality Portal, Stripe Checkout & Automated Allocation',
      date: 'Sep 2026',
      badge: { label: 'Live on Vercel', type: 'live' },
      categories: ['web', 'healthcare'],
      image: 'assets/hotel-hero.png',
      alt: 'Luxury illuminated hotel exterior for Hotel Management Software',
      shortDesc:
        'Full-stack hotel management template featuring a luxury booking portal, live room tier vacancy counts, Stripe Checkout via Vercel serverless functions, automated room allocation, and white-label config.',
      summary:
        'Built with React 19, Firebase, and Stripe to serve both hotel guests and front-desk administrators. Rebranding an entire deployment requires editing a single configuration module (hotelConfig.js).',
      highlights: [
        'Vercel serverless API routes handle Stripe Checkout session creation and payment verification.',
        'Automated room allocator assigns available units by tier on booking confirmation with walk-in reallocation.',
        'Lazy-loaded admin panel displays real-time occupancy KPIs, arrivals/departures, and searchable guest logs.'
      ],
      tags: ['React 19', 'Firebase', 'Stripe API', 'Vercel Functions', 'Nodemailer'],
      links: [
        { label: 'Live Demo', url: 'https://hotel-management-software-eight.vercel.app', primary: true, icon: 'ti-external-link' },
        { label: 'GitHub Repo', url: 'https://github.com/Royaldeadshot/hotel-management-software', primary: false, icon: 'ti-brand-github' }
      ]
    },
    {
      id: 'room-crafter',
      flagship: false,
      title: 'Room Crafter — Whop Edge Storefront',
      subtitle: 'Digital Playbook Funnel Deployed on TanStack Start & Cloudflare',
      date: 'Nov 2026',
      badge: { label: 'Whop + Cloudflare', type: 'default' },
      categories: ['web'],
      mockup: 'room-crafter',
      alt: 'Room Crafter digital playbook editorial UI preview',
      shortDesc:
        'High-converting digital product storefront built for Whop using TanStack Start, TanStack Router, and Cloudflare Workers. Features interactive chapter previews and full-stack edge routing.',
      summary:
        'An opinionated creator commerce storefront built with modern edge primitives—combining TanStack Start server rendering, Tailwind CSS v4, and Wrangler deployment for Cloudflare Workers and Whop Apps.',
      highlights: [
        'File-based type-safe routing via TanStack Router and React 19 server entry via Cloudflare Vite plugin.',
        'Editorial product showcase presenting structured multi-chapter room makeover curriculum and pricing tiers.',
        'Configured for seamless publishing through the Whop Apps CLI (@whop/cli) and Wrangler.'
      ],
      tags: ['TanStack Start', 'React 19', 'Cloudflare Workers', 'Tailwind v4', 'Whop CLI'],
      links: []
    },
    {
      id: 'anagenix',
      flagship: false,
      title: 'Anagenix Clinic — Dermatology Portal',
      subtitle: 'Animated Aesthetic Clinic Showcase & Firestore Admin Dashboard',
      date: 'Aug 2026',
      badge: { label: 'React + Framer', type: 'default' },
      categories: ['web', 'healthcare'],
      image: 'assets/dermat-hero.jpg',
      alt: 'Anagenix Dermatology Clinic consultation interior',
      shortDesc:
        'Modern dermatology clinic platform built for Dr. Bhanu Bakshi Skin & Hair Clinic. Combines Framer Motion transitions, Swiper carousels, consultation booking, and a protected Firebase admin console.',
      summary:
        'Designed to turn prospective dermatology clinic visitors into booked consultations with smooth choreographed motion, service breakdowns, patient testimonials, and a Firebase-backed admin panel.',
      highlights: [
        'Staggered Framer Motion hero choreography, interactive FAQ/process flows, and Swiper treatment carousels.',
        'Consultation requests persist directly into Cloud Firestore for front-desk triage.',
        'Protected /admin route powered by Firebase Email/Password authentication.'
      ],
      tags: ['React 19', 'Framer Motion', 'Firebase', 'Swiper', 'React Router'],
      links: [
        { label: 'GitHub Repo', url: 'https://github.com/Royaldeadshot/dermat-proposal-website', primary: false, icon: 'ti-brand-github' }
      ]
    },
    {
      id: 'line-follower',
      flagship: false,
      title: 'PID Line Follower Robot',
      subtitle: 'ESP32 Autonomous Rover with 5-Channel IR Array & Fusion CAD',
      date: 'Oct 2026',
      badge: { label: 'Robotics + PID', type: 'hardware' },
      categories: ['iot'],
      image: 'assets/line-follower.png',
      alt: '3D CAD model of JSumo-style skeleton chassis for PID line follower robot',
      shortDesc:
        'Autonomous high-speed line-following rover driven by an ESP32 NodeMCU, SmartElex 5-channel analog IR tracker, and L298N dual H-bridge. Features weighted sensor interpolation and a custom 3D-printed JSumo skeleton chassis.',
      summary:
        'Engineered to eliminate oscillation and overshoot on tight curves by combining 5-channel analog IR calibration with a tuned PID feedback controller and lightweight 3D-printed mechanical geometry.',
      highlights: [
        'Maps 5 analog IR channels into a continuous -2000 to +2000 weighted track-position error signal.',
        'Includes an automated 4-second serial calibration mode (RUN_CALIBRATION) for tuning surface reflectance.',
        'Tuned PID loop (Kp = 18.0, Kd = 10.0) driving dual 300 RPM BO motors via 2x 18650 Li-ion cells.'
      ],
      tags: ['ESP32', 'PID Control', 'C++ / Arduino', 'L298N', 'Fusion 360'],
      links: [
        { label: 'GitHub Repo', url: 'https://github.com/Royaldeadshot/line-follower-robo-car', primary: false, icon: 'ti-brand-github' }
      ]
    },
    {
      id: 'aarogya-hospital',
      flagship: false,
      title: 'Aarogya Multispecialty Hospital',
      subtitle: 'Multi-Page Clinical Web Platform & Firebase Phone OTP Auth',
      date: 'Jun 2026',
      badge: { label: 'Healthcare Web', type: 'default' },
      categories: ['healthcare'],
      image: 'assets/hospital-hero.png',
      alt: 'Aarogya Multispecialty Hospital architectural exterior',
      shortDesc:
        'Comprehensive multi-page hospital portal featuring a 20-specialty mega-menu, doctor directory, preventive health packages, emergency info, and a Patient Portal secured with Firebase Phone OTP.',
      summary:
        'A full-scale digital presence for a 150+ bed multispecialty hospital, structured across dedicated pages for departments, doctors, facilities, insurance, appointments, and authenticated patient access.',
      highlights: [
        'Firebase Phone Number Authentication (+91 OTP flow) guarded by invisible RecaptchaVerifier.',
        '20-department navigation mega-menu linking dynamically to department detail views.',
        'Print-ready stylesheets, animated hero/stats counters, and appointment booking flows.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Firebase Phone Auth', 'Lucide'],
      links: [
        { label: 'GitHub Repo', url: 'https://github.com/Royaldeadshot/Hospital-management-Website', primary: false, icon: 'ti-brand-github' }
      ]
    },
    {
      id: 'sharma-clinic',
      flagship: false,
      title: 'Sharma Clinic Website & Admin Portal',
      subtitle: 'Appointment Platform with Hybrid Firestore / LocalStorage Driver',
      date: 'Jun 2026',
      badge: { label: 'Hybrid Storage', type: 'default' },
      categories: ['healthcare'],
      image: 'assets/clinic-reception.png',
      alt: 'Sharma Clinic reception interior',
      shortDesc:
        'Patient scheduling website and live admin console for Dr. Priya Sharma. Combines automated calendar/Sunday validation with an onSnapshot Firestore portal and automatic LocalStorage demo fallback.',
      summary:
        'Built with a hybrid storage driver that seamlessly runs offline using browser LocalStorage (seeded with realistic bookings) when Firebase credentials are absent, and promotes to live Firestore cloud sync when configured.',
      highlights: [
        'Automated booking validation prevents invalid inputs and Sunday scheduling conflicts.',
        'Real-time Firestore onSnapshot listener pushes new patient requests into the admin dashboard instantly.',
        'Status controls (Pending, Confirmed, Completed), live KPI totals, search, and status filter pills.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Firebase Firestore', 'LocalStorage'],
      links: [
        { label: 'GitHub Repo', url: 'https://github.com/Royaldeadshot/clinic-website', primary: false, icon: 'ti-brand-github' }
      ]
    },
    {
      id: 'hackpad',
      flagship: false,
      title: "Ayush's Hackpad — Macro Controller",
      subtitle: 'Custom KiCad PCB, Fusion 360 Enclosure & KMK OLED Firmware',
      date: 'Jan 2026',
      badge: { label: 'PCB + CAD + KMK', type: 'hardware' },
      categories: ['iot'],
      image: 'assets/hackpad.png',
      alt: 'Exploded CAD assembly and custom PCB render of Ayush Hackpad macro controller',
      shortDesc:
        'Custom under-desk USB HID macro and volume controller built for Hack Club Blueprint. Combines a custom KiCad PCB, Seeed XIAO RP2040, EC11 rotary encoder, SSD1306 OLED animations, and SK6812 RGB.',
      summary:
        'Designed end-to-end across schematic capture, 2-layer PCB routing, Fusion 360 3D-printable enclosure modeling with M3 heat-set inserts, and CircuitPython KMK firmware.',
      highlights: [
        '4 mechanical MX switches with 1N4148 diodes plus push-button EC11 rotary encoder for volume & play/pause.',
        '0.91" I2C SSD1306 OLED displays idle animations and real-time volume overlays.',
        '8x SK6812 MINI-E addressable RGB underglow LEDs with key-triggered preset switching.'
      ],
      tags: ['KiCad PCB', 'Fusion 360', 'XIAO RP2040', 'KMK / Python', 'OLED'],
      links: []
    },
    {
      id: 'skyforge-drone',
      flagship: false,
      title: 'Skyforge Drone — Frame & Flight PCB',
      subtitle: 'Custom Quadcopter Airframe CAD & KiCad Power/Flight Electronics',
      date: 'Jan 2026',
      badge: { label: 'KiCad + CAD', type: 'hardware' },
      categories: ['iot'],
      image: 'assets/skyforge-drone.png',
      alt: '3D Fusion CAD render of Skyforge quadcopter frame and standoffs',
      shortDesc:
        'Custom quadcopter hardware engineering project combining a lightweight dual-deck 3D-printed airframe in Fusion 360 with custom flight & power distribution schematics and PCB layout in KiCad.',
      summary:
        'An early embedded hardware engineering build exploring multi-rotor structural CAD, motor mount geometry, standoff stack clearances, and custom PCB design in KiCad.',
      highlights: [
        'Dual-plate standoff frame geometry with integrated motor mount cradles modeled in Fusion 360.',
        'Custom schematic capture and PCB layout authored directly in KiCad.',
        'Laid the hardware and CAD foundation for later ESP32 robotics and IoT builds.'
      ],
      tags: ['KiCad', 'Fusion 360', 'Quadcopter CAD', 'PCB Layout'],
      links: []
    }
  ];

  // --------------------------------------------------------------------------
  // Helpers & DOM Refs
  // --------------------------------------------------------------------------

  const flagshipGrid = document.getElementById('flagshipGrid');
  const projectsGrid = document.getElementById('projectsGrid');
  const archiveSubhead = document.getElementById('archiveSubhead');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));

  const modalEl = document.getElementById('projectModal');
  const modalPanel = modalEl?.querySelector('.modal-panel');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalMedia = document.getElementById('modalMedia');
  const modalBadges = document.getElementById('modalBadges');
  const modalTitle = document.getElementById('modalTitle');
  const modalTagline = document.getElementById('modalTagline');
  const modalSummary = document.getElementById('modalSummary');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalActions = document.getElementById('modalActions');

  const cmdModal = document.getElementById('cmdModal');
  const cmdInput = document.getElementById('cmdInput');
  const cmdResults = document.getElementById('cmdResults');
  const cmdOpenBtn = document.getElementById('cmdOpenBtn');
  const cmdCloseBtn = document.getElementById('cmdCloseBtn');
  const mobileCmdBtn = document.getElementById('mobileCmdBtn');

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const toastEl = document.getElementById('toast');

  let activeFilter = 'all';
  let lastFocusedEl = null;
  let toastTimer = null;
  let cmdIndex = 0;
  let cmdItems = [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.innerHTML = `<i class="ti ti-check" style="color: var(--emerald);"></i> <span>${escapeHtml(message)}</span>`;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  async function copyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const ta = document.createElement('textarea');
        ta.value = EMAIL;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(`Copied ${EMAIL}`);
    } catch {
      showToast(`Email: ${EMAIL}`);
    }
  }

  // --------------------------------------------------------------------------
  // Card Rendering
  // --------------------------------------------------------------------------

  function renderMockupHtml() {
    return `
      <div class="ui-mockup-preview" aria-label="Room Crafter editorial preview">
        <div class="mockup-bar">
          <span>roomcrafter.whop.site</span>
          <span class="mockup-pill">Vol. 01 &middot; Edge</span>
        </div>
        <div class="mockup-body">
          <div>
            <div class="mockup-heading">Transform your space into your dream room.</div>
            <div class="mockup-sub">128-page interior lighting, layout &amp; budget playbook.</div>
          </div>
          <div class="mockup-book">
            <span class="mockup-book-tag">Playbook</span>
            <span class="mockup-book-title">Room Makeover Vol. 01</span>
            <span class="mockup-book-price">$19 &middot; Instant</span>
          </div>
        </div>
      </div>
    `;
  }

  function getBadgeClass(type) {
    if (type === 'live') return 'card-badge card-badge-live';
    if (type === 'hardware') return 'card-badge card-badge-hardware';
    return 'card-badge card-badge-default';
  }

  function createProjectCard(project, isFlagshipSlot) {
    const card = document.createElement('article');
    card.className = `project-card spotlight-card${isFlagshipSlot ? ' is-flagship' : ''}`;
    card.dataset.projectId = project.id;

    const mediaHtml = project.mockup
      ? renderMockupHtml()
      : `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.alt)}" loading="lazy" />`;

    const linksHtml = (project.links || [])
      .map(
        (lnk) => `
          <a
            class="card-link${lnk.primary ? ' card-link-live' : ''}"
            href="${escapeHtml(lnk.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i class="ti ${escapeHtml(lnk.icon)}" aria-hidden="true"></i>
            <span>${escapeHtml(lnk.label)}</span>
          </a>
        `
      )
      .join('');

    const tagsHtml = project.tags
      .slice(0, isFlagshipSlot ? 5 : 4)
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join('');

    card.innerHTML = `
      <div class="project-media">
        ${mediaHtml}
        <div class="media-top-badges">
          <span class="${getBadgeClass(project.badge.type)}">${escapeHtml(project.badge.label)}</span>
          <span class="card-date">${escapeHtml(project.date)}</span>
        </div>
      </div>
      <div class="project-body">
        <div class="project-title-row">
          <h3 class="project-title">
            <button type="button" class="project-title-trigger" data-open-project="${escapeHtml(project.id)}">
              ${escapeHtml(project.title)}
            </button>
          </h3>
        </div>
        <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
        <p class="project-desc">${escapeHtml(project.shortDesc)}</p>
        <div class="project-tags">${tagsHtml}</div>
        <div class="project-footer">
          <div class="project-links">${linksHtml}</div>
          <button type="button" class="card-details-btn" data-open-project="${escapeHtml(project.id)}">
            <span>Architecture</span>
            <i class="ti ti-arrow-up-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `;

    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      openProjectModal(project.id);
    });

    return card;
  }

  function updateFilterCounts() {
    filterBtns.forEach((btn) => {
      const cat = btn.dataset.filter;
      const count = cat === 'all'
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.categories.includes(cat)).length;
      const span = btn.querySelector('.filter-count');
      if (span) span.textContent = String(count);
    });
  }

  function renderProjects() {
    if (!flagshipGrid || !projectsGrid || !archiveSubhead) return;

    flagshipGrid.innerHTML = '';
    projectsGrid.innerHTML = '';

    if (activeFilter === 'all') {
      const flagships = PROJECTS.filter((p) => p.flagship);
      const others = PROJECTS.filter((p) => !p.flagship);

      flagshipGrid.hidden = false;
      archiveSubhead.hidden = false;

      flagships.forEach((p) => flagshipGrid.appendChild(createProjectCard(p, true)));
      others.forEach((p) => projectsGrid.appendChild(createProjectCard(p, false)));
    } else {
      flagshipGrid.hidden = true;
      archiveSubhead.hidden = true;

      const matched = PROJECTS.filter((p) => p.categories.includes(activeFilter));
      matched.forEach((p) => projectsGrid.appendChild(createProjectCard(p, false)));
    }
  }

  // --------------------------------------------------------------------------
  // Hero Dual-Craft Deck
  // --------------------------------------------------------------------------

  const deckTabs = Array.from(document.querySelectorAll('[data-deck-mode]'));
  const deckPanels = Array.from(document.querySelectorAll('[data-deck-panel]'));
  const deckPhotoToggle = document.getElementById('deckPhotoToggle');
  const deckHwImage = document.getElementById('deckHwImage');
  let hwShowsReal = false;

  deckTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.deckMode;
      deckTabs.forEach((t) => {
        const active = t.dataset.deckMode === mode;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      deckPanels.forEach((panel) => {
        const active = panel.dataset.deckPanel === mode;
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      });
    });
  });

  if (deckPhotoToggle && deckHwImage) {
    deckPhotoToggle.addEventListener('click', () => {
      hwShowsReal = !hwShowsReal;
      if (hwShowsReal) {
        deckHwImage.src = 'assets/biometric-build.jpg';
        deckHwImage.style.objectPosition = 'center 42%';
        deckHwImage.alt = 'Physical 3D-printed ESP32 biometric door lock on desk';
        deckPhotoToggle.innerHTML = '<i class="ti ti-3d-cube-sphere" aria-hidden="true"></i> 3D Render';
      } else {
        deckHwImage.src = 'assets/biometric-render.png';
        deckHwImage.style.objectPosition = 'center center';
        deckHwImage.alt = 'ESP32 Biometric Access Door Lock 3D CAD render';
        deckPhotoToggle.innerHTML = '<i class="ti ti-camera" aria-hidden="true"></i> Real Build';
      }
    });
  }

  // --------------------------------------------------------------------------
  // Project Case-Study Modal
  // --------------------------------------------------------------------------

  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !modalEl) return;

    lastFocusedEl = document.activeElement;

    // Render media (or gallery switcher)
    modalMedia.innerHTML = '';
    if (project.mockup) {
      modalMedia.innerHTML = renderMockupHtml();
    } else if (project.gallery && project.gallery.length > 0) {
      const img = document.createElement('img');
      img.src = project.gallery[0].src;
      img.alt = project.gallery[0].alt;
      modalMedia.appendChild(img);

      const switcher = document.createElement('div');
      switcher.className = 'modal-gallery-switcher';
      project.gallery.forEach((item, idx) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `gallery-pill${idx === 0 ? ' is-active' : ''}`;
        pill.textContent = item.label;
        pill.addEventListener('click', () => {
          img.src = item.src;
          img.alt = item.alt;
          img.style.objectPosition = item.src.includes('biometric-build') ? 'center 42%' : 'center center';
          switcher.querySelectorAll('.gallery-pill').forEach((p, i) => {
            p.classList.toggle('is-active', i === idx);
          });
        });
        switcher.appendChild(pill);
      });
      modalMedia.appendChild(switcher);
    } else {
      const img = document.createElement('img');
      img.src = project.image;
      img.alt = project.alt;
      modalMedia.appendChild(img);
    }

    modalBadges.innerHTML = `
      <span class="${getBadgeClass(project.badge.type)}">${escapeHtml(project.badge.label)}</span>
      <span class="card-date">${escapeHtml(project.date)}</span>
    `;
    modalTitle.textContent = project.title;
    modalTagline.textContent = project.subtitle;
    modalSummary.textContent = project.summary;

    modalHighlights.innerHTML = project.highlights
      .map(
        (item) => `
          <li>
            <i class="ti ti-circle-check" aria-hidden="true"></i>
            <span>${escapeHtml(item)}</span>
          </li>
        `
      )
      .join('');

    modalTags.innerHTML = project.tags
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join('');

    if (project.links && project.links.length > 0) {
      modalActions.innerHTML = project.links
        .map(
          (lnk) => `
            <a
              class="btn ${lnk.primary ? 'btn-primary' : 'btn-secondary'}"
              href="${escapeHtml(lnk.url)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i class="ti ${escapeHtml(lnk.icon)}" aria-hidden="true"></i>
              <span>${escapeHtml(lnk.label)}</span>
            </a>
          `
        )
        .join('');
    } else {
      modalActions.innerHTML = `<span class="tag">Local Hardware / Edge Build</span>`;
    }

    modalEl.hidden = false;
    document.body.classList.add('modal-open');
    modalPanel?.focus();
  }

  function closeProjectModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  modalCloseBtn?.addEventListener('click', closeProjectModal);
  modalEl?.addEventListener('click', (e) => {
    if (e.target === modalEl) closeProjectModal();
  });

  // Wire all [data-open-project] triggers
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (trigger) {
      openProjectModal(trigger.dataset.openProject);
    }
  });

  // --------------------------------------------------------------------------
  // Category Filters
  // --------------------------------------------------------------------------

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderProjects();
    });
  });

  // --------------------------------------------------------------------------
  // Command Palette (Ctrl+K / Cmd+K)
  // --------------------------------------------------------------------------

  const COMMANDS = [
    ...PROJECTS.map((p) => ({
      title: p.title,
      subtitle: p.subtitle,
      type: p.date,
      icon: p.categories.includes('iot') ? 'ti-cpu' : 'ti-code',
      action: () => openProjectModal(p.id)
    })),
    {
      title: 'Copy Email Address',
      subtitle: EMAIL,
      type: 'Action',
      icon: 'ti-copy',
      action: () => copyEmail()
    },
    {
      title: 'Open GitHub Profile',
      subtitle: 'github.com/Royaldeadshot',
      type: 'Link',
      icon: 'ti-brand-github',
      action: () => window.open('https://github.com/Royaldeadshot', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'Open FitnessBox Live SaaS',
      subtitle: 'fitnessbox.vercel.app',
      type: 'Live',
      icon: 'ti-external-link',
      action: () => window.open('https://fitnessbox.vercel.app', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'Open Hotel Suite Live Demo',
      subtitle: 'hotel-management-software-eight.vercel.app',
      type: 'Live',
      icon: 'ti-external-link',
      action: () => window.open('https://hotel-management-software-eight.vercel.app', '_blank', 'noopener,noreferrer')
    },
    {
      title: 'Jump to Capabilities',
      subtitle: 'Frontend, Cloud, Embedded IoT & KiCad CAD',
      type: 'Section',
      icon: 'ti-stack-2',
      action: () => document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      title: 'Jump to Contact',
      subtitle: 'Email, GitHub & Hardware Demo',
      type: 'Section',
      icon: 'ti-mail',
      action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }
  ];

  function renderCmdResults(query) {
    if (!cmdResults) return;
    const q = query.trim().toLowerCase();
    cmdItems = q
      ? COMMANDS.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.subtitle.toLowerCase().includes(q) ||
            item.type.toLowerCase().includes(q)
        )
      : COMMANDS;

    cmdIndex = 0;

    if (cmdItems.length === 0) {
      cmdResults.innerHTML = `<div class="cmd-empty">No matching projects or actions for &ldquo;${escapeHtml(query)}&rdquo;</div>`;
      return;
    }

    cmdResults.innerHTML = cmdItems
      .map(
        (item, idx) => `
          <button type="button" class="cmd-item${idx === 0 ? ' is-selected' : ''}" role="option" data-cmd-idx="${idx}">
            <div class="cmd-item-left">
              <i class="ti ${escapeHtml(item.icon)}" aria-hidden="true"></i>
              <div style="min-width:0;">
                <div class="cmd-item-title">${escapeHtml(item.title)}</div>
                <div class="cmd-item-sub">${escapeHtml(item.subtitle)}</div>
              </div>
            </div>
            <span class="cmd-item-type">${escapeHtml(item.type)}</span>
          </button>
        `
      )
      .join('');

    cmdResults.querySelectorAll('.cmd-item').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.cmdIdx);
        executeCmd(idx);
      });
    });
  }

  function executeCmd(idx) {
    const item = cmdItems[idx];
    if (!item) return;
    closeCmdModal();
    item.action();
  }

  function openCmdModal() {
    if (!cmdModal) return;
    lastFocusedEl = document.activeElement;
    cmdModal.hidden = false;
    document.body.classList.add('modal-open');
    if (cmdInput) {
      cmdInput.value = '';
      renderCmdResults('');
      cmdInput.focus();
    }
  }

  function closeCmdModal() {
    if (!cmdModal || cmdModal.hidden) return;
    cmdModal.hidden = true;
    if (modalEl?.hidden) {
      document.body.classList.remove('modal-open');
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  cmdOpenBtn?.addEventListener('click', openCmdModal);
  mobileCmdBtn?.addEventListener('click', () => {
    toggleMobileNav(false);
    openCmdModal();
  });
  cmdCloseBtn?.addEventListener('click', closeCmdModal);
  cmdModal?.addEventListener('click', (e) => {
    if (e.target === cmdModal) closeCmdModal();
  });

  cmdInput?.addEventListener('input', (e) => {
    renderCmdResults(e.target.value);
  });

  cmdInput?.addEventListener('keydown', (e) => {
    if (cmdItems.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmdIndex = (cmdIndex + 1) % cmdItems.length;
      updateCmdSelection();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmdIndex = (cmdIndex - 1 + cmdItems.length) % cmdItems.length;
      updateCmdSelection();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeCmd(cmdIndex);
    }
  });

  function updateCmdSelection() {
    const els = cmdResults?.querySelectorAll('.cmd-item') || [];
    els.forEach((el, idx) => {
      el.classList.toggle('is-selected', idx === cmdIndex);
      if (idx === cmdIndex) el.scrollIntoView({ block: 'nearest' });
    });
  }

  // Global Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal && !cmdModal.hidden) {
        closeCmdModal();
      } else {
        openCmdModal();
      }
      return;
    }

    if (e.key === 'Escape') {
      if (cmdModal && !cmdModal.hidden) closeCmdModal();
      else if (modalEl && !modalEl.hidden) closeProjectModal();
    }
  });

  // --------------------------------------------------------------------------
  // Mobile Navigation & Email Copy Buttons
  // --------------------------------------------------------------------------

  function toggleMobileNav(forceState) {
    if (!mobileNav || !mobileMenuBtn) return;
    const isOpen = typeof forceState === 'boolean' ? forceState : mobileNav.hidden;
    mobileNav.hidden = !isOpen;
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  }

  mobileMenuBtn?.addEventListener('click', () => toggleMobileNav());
  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMobileNav(false));
  });

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', copyEmail);
  });

  // --------------------------------------------------------------------------
  // Pointer Spotlight Tracking (Delegated)
  // --------------------------------------------------------------------------

  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.spotlight-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });

  // --------------------------------------------------------------------------
  // Init
  // --------------------------------------------------------------------------

  updateFilterCounts();
  renderProjects();
})();
