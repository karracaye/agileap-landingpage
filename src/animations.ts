import gsap from 'gsap';

const SUBPAGE_HASHES = new Set([
  '#pricing',
  '#invoicenow',
  '#news',
  '#news-hub',
  '#foc-package',
  '#government-funding',
  '#faq',
  '#contact',
  '#contact-us',
  '#register',
  '#terms',
  '#terms-and-conditions',
  '#privacy',
  '#privacy-policy',
  '#agileap-platform',
  '#enterprise-erp-integration',
  '#invoicenow-api',
  '#ai-finance-automation',
]);

export function initAnimations() {
  const splashEl = document.getElementById('agileap-intro-splash');
  const browserFrame = document.querySelector<HTMLElement>('.sincra-browser-frame');
  const heroCtas = document.querySelector<HTMLElement>('.sincra-hero-ctas');
  const mainHeader = document.getElementById('main-header');
  const topAdsBar = document.getElementById('top-ads-bar');
  const refreshBtn = document.querySelector<HTMLButtonElement>('.sincra-icon-btn[title="Refresh"]');

  if (!browserFrame) return;

  const triggerDashboardAssembly = () => {
    // Re-trigger CSS assembly animation for dashboard cards
    browserFrame.classList.remove('animate-dashboard-active');
    // Force reflow
    void browserFrame.offsetWidth;
    browserFrame.classList.add('animate-dashboard-active');
  };

  const isSubpageEntry = SUBPAGE_HASHES.has(window.location.hash);

  // If landing directly on a dedicated subpage (e.g. #pricing, #agileap-platform),
  // skip the homepage splash/dashboard entry sequence so header & subpage appear immediately.
  if (isSubpageEntry) {
    if (splashEl) {
      splashEl.classList.add('splash-hidden');
      splashEl.style.display = 'none';
    }
    const heroIntroBadge = document.getElementById('dashboard-intro-badge');
    if (heroIntroBadge) {
      heroIntroBadge.style.display = 'none';
    }
    triggerDashboardAssembly();
    return;
  }

  // Site Entry Sequence (Homepage):
  // 1. AgileAP Logo Splash overlay in center of screen (~1.85s)
  // 2. Splash screen fades out -> Entire group (Intro Badge + Dashboard) appears perfectly centered on screen
  // 3. Intro badge fades out & hides completely, main header & headline ("Automate Finance. Simplify Every Transaction.") slide in -> Dashboard moves down into hero bottom position
  // 4. Sequential 5-box assembly pop-in inside the dashboard
  if (splashEl) {
    const heroTitle = document.querySelector<HTMLElement>('.sincra-hero-title');
    const heroSub = document.querySelector<HTMLElement>('.sincra-hero-sub');
    const heroAccred = document.getElementById('hero-accreditation-strip');
    const heroIntroBadge = document.getElementById('dashboard-intro-badge');
    const finalElements = [topAdsBar, mainHeader, heroTitle, heroSub, heroCtas, heroAccred].filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const isMobile = window.innerWidth <= 768;

    // Ensure viewport starts cleanly at top so centering math is exact
    window.scrollTo(0, 0);

    // Hide final header & hero elements while splash + centered dashboard intro play
    if (isMobile) {
      finalElements.forEach(el => {
        el.style.display = 'none';
      });
    } else {
      gsap.set(finalElements, {
        opacity: 0,
        y: -40
      });
    }

    // Intro badge & dashboard start hidden beneath splash
    if (heroIntroBadge) {
      gsap.set(heroIntroBadge, {
        opacity: 0,
        scale: 0.95
      });
    }

    gsap.set(browserFrame, {
      opacity: 0,
      scale: 0.94
    });

    // Helper: compute exact vertical offset AFTER fonts & accreditation logos have loaded
    const computeCenteredOffset = (): number => {
      if (isMobile) return 0;

      // Reset any prior transform to measure natural layout positions accurately
      if (heroIntroBadge) gsap.set(heroIntroBadge, { y: 0 });
      gsap.set(browserFrame, { y: 0 });
      window.scrollTo(0, 0);

      const viewportCenterY = window.innerHeight / 2;
      if (heroIntroBadge) {
        const badgeRect = heroIntroBadge.getBoundingClientRect();
        const dashRect = browserFrame.getBoundingClientRect();
        const groupTop = badgeRect.top;
        const groupBottom = dashRect.bottom;
        const groupCenterY = (groupTop + groupBottom) / 2;
        const rawOffset = viewportCenterY - groupCenterY;
        // Never push the intro badge above the top of the viewport
        const minTopPadding = 24;
        return Math.max(rawOffset, minTopPadding - groupTop);
      } else {
        const dashRect = browserFrame.getBoundingClientRect();
        const dashCenterY = dashRect.top + dashRect.height / 2;
        return viewportCenterY - dashCenterY;
      }
    };

    // Step 1: Logo Splash overlay displays spinning icon -> full logo reveal (~1.85s) then fades out
    setTimeout(() => {
      const initialYOffset = computeCenteredOffset();

      if (heroIntroBadge) {
        gsap.set(heroIntroBadge, { y: initialYOffset, scale: 0.95, opacity: 0 });
      }
      gsap.set(browserFrame, { y: initialYOffset, scale: 0.94, opacity: 0 });

      splashEl.classList.add('splash-hidden');

      // Step 2: Reveal Intro Badge & Dashboard together perfectly centered on screen
      if (heroIntroBadge) {
        gsap.to(heroIntroBadge, {
          opacity: 1,
          y: initialYOffset,
          scale: 1,
          duration: 0.7,
          ease: 'power2.out'
        });
      }

      gsap.to(browserFrame, {
        opacity: 1,
        y: initialYOffset,
        scale: 1,
        duration: 0.75,
        ease: 'power2.out'
      });

      // Step 3: After showing centered intro badge & dashboard (~1850ms display):
      // Fade out and hide intro badge completely, reveal main header & hero headline above, and move dashboard down
      setTimeout(() => {
        if (heroIntroBadge) {
          gsap.to(heroIntroBadge, {
            opacity: 0,
            y: isMobile ? -10 : initialYOffset - 25,
            scale: 0.9,
            duration: 0.45,
            ease: 'power2.in',
            onComplete: () => {
              heroIntroBadge.style.display = 'none';
            }
          });
        }

        // Reveal Top Ads Bar, Main Header, Main Hero Title, Subtitle, CTAs, and Accreditation Logos
        if (isMobile) {
          finalElements.forEach(el => {
            el.style.display = '';
          });
          gsap.fromTo(finalElements, {
            opacity: 0,
            y: -15
          }, {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform'
          });
        } else {
          gsap.to(finalElements, {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform'
          });
        }

        // Move Dashboard down to natural layout position below hero headline
        gsap.to(browserFrame, {
          y: 0,
          duration: 0.95,
          ease: 'power3.inOut',
          onComplete: () => {
            // Step 4: Trigger 5-box assembly pop-in inside dashboard
            triggerDashboardAssembly();
          }
        });
      }, 1850);
    }, 1850);
  } else {
    triggerDashboardAssembly();
  }

  // Refresh Button Re-trigger Handler
  if (refreshBtn) {
    refreshBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const icon = refreshBtn.querySelector('iconify-icon, svg');
      if (icon) {
        gsap.fromTo(icon, { rotate: 0 }, { rotate: 360, duration: 0.6, ease: 'power2.inOut' });
      }
      triggerDashboardAssembly();
    });
  }
}
