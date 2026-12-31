/* ==========================================================================
   KEVEN PADILLA — PORTFOLIO INTERACTIVITY & EASY CONFIGURATION
   ========================================================================== */

/**
 * --------------------------------------------------------------------------
 * EASY EDIT: PAST & UPCOMING PERFORMANCE VENUES
 * --------------------------------------------------------------------------
 * Add, remove, or edit venues below — the infinite scrolling marquee updates
 * automatically!
 *
 * Fields:
 *   name        : Venue or event name
 *   tag         : City, year, or short label (e.g., "NYC", "2026", "Sold Out")
 *   featured    : Set to true to highlight in burnished gold
 *   placeholder : Set to true for subtle italic upcoming/placeholder slots
 */
const PERFORMANCE_VENUES = [
  { name: "Radio City Music Hall", tag: "NYC", featured: true, placeholder: false },
  { name: "Upcoming Stage · Slot 02", tag: "New York", featured: false, placeholder: true },
  { name: "Upcoming Stage · Slot 03", tag: "Live", featured: false, placeholder: true },
  { name: "Upcoming Stage · Slot 04", tag: "NYC", featured: false, placeholder: true },
  { name: "Upcoming Stage · Slot 05", tag: "Coming Soon", featured: false, placeholder: true },
];

document.addEventListener("DOMContentLoaded", () => {
  initVenueMarquee();
  initScrollReveal();
  initHeaderAndProgress();
  initParallax();
  initMobileMenu();
  initVideoPlayers();
  initMagneticButtons();
  initCurrentYear();
});

/* --------------------------------------------------------------------------
   1. INFINITE PERFORMANCE VENUE MARQUEE
   -------------------------------------------------------------------------- */
function initVenueMarquee() {
  const track = document.getElementById("venueMarqueeTrack");
  if (!track || !PERFORMANCE_VENUES.length) return;

  const createGroup = (isDuplicate = false) => {
    const group = document.createElement("div");
    group.className = "marquee-group";
    if (isDuplicate) {
      group.setAttribute("aria-hidden", "true");
    }

    // Repeat items twice per group so even ultra-wide screens never show a gap
    const repeated = [...PERFORMANCE_VENUES, ...PERFORMANCE_VENUES];
    repeated.forEach((venue) => {
      const item = document.createElement("span");
      item.className = "venue-item";
      if (venue.featured) item.classList.add("venue-item--featured");
      if (venue.placeholder) item.classList.add("venue-item--placeholder");

      const nameEl = document.createElement("span");
      nameEl.className = "venue-name";
      nameEl.textContent = venue.name;
      item.appendChild(nameEl);

      if (venue.tag) {
        const tagEl = document.createElement("span");
        tagEl.className = "venue-tag";
        tagEl.textContent = venue.tag;
        item.appendChild(tagEl);
      }

      const sep = document.createElement("span");
      sep.className = "venue-sep";
      sep.setAttribute("aria-hidden", "true");
      sep.textContent = "✦";

      group.appendChild(item);
      group.appendChild(sep);
    });

    return group;
  };

  track.innerHTML = "";
  track.appendChild(createGroup(false));
  track.appendChild(createGroup(true));
}

/* --------------------------------------------------------------------------
   2. SCROLL-TRIGGERED REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll("[data-reveal]");
  if (!elements.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = Number(el.dataset.delay || 0);
        if (delay > 0) {
          el.style.transitionDelay = `${delay}ms`;
        }
        el.classList.add("is-visible");
        observer.unobserve(el);
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   3. HEADER GLASS STATE, SCROLL PROGRESS & ACTIVE NAV LINKS
   -------------------------------------------------------------------------- */
function initHeaderAndProgress() {
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgress");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = ["about", "performances", "connect"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let ticking = false;

  const update = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 36);
    }

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress})`;
    }

    // Highlight active section in desktop nav
    let activeId = "";
    const offset = window.innerHeight * 0.35;
    sections.forEach((sec) => {
      const top = sec.offsetTop - offset;
      if (scrollY >= top) {
        activeId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("is-active", Boolean(activeId && targetId === activeId));
    });

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  update();
}

/* --------------------------------------------------------------------------
   4. SUBTLE GPU PARALLAX ON HERO & ABOUT IMAGERY
   -------------------------------------------------------------------------- */
function initParallax() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const heroImg = document.getElementById("heroBgImg");
  const aboutImg = document.getElementById("aboutParallaxImg");
  if (!heroImg && !aboutImg) return;

  let ticking = false;

  const updateParallax = () => {
    const scrollY = window.scrollY;

    if (heroImg && scrollY < window.innerHeight * 1.4) {
      const heroShift = scrollY * 0.18;
      heroImg.style.transform = `translate3d(0, ${heroShift.toFixed(1)}px, 0) scale(1.04)`;
    }

    if (aboutImg) {
      const frame = aboutImg.parentElement;
      if (frame) {
        const rect = frame.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom > 0 && rect.top < vh) {
          const ratio = (rect.top + rect.height / 2 - vh / 2) / vh;
          const shift = Math.max(-28, Math.min(28, ratio * -36));
          aboutImg.style.transform = `translate3d(0, calc(-4% + ${shift.toFixed(1)}px), 0)`;
        }
      }
    }

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateParallax();
}

/* --------------------------------------------------------------------------
   5. MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  if (!toggle || !menu) return;

  const links = menu.querySelectorAll("a");

  const setOpen = (isOpen) => {
    toggle.classList.toggle("is-open", isOpen);
    menu.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    menu.setAttribute("aria-hidden", String(!isOpen));
  };

  toggle.addEventListener("click", () => {
    const isOpen = !menu.classList.contains("is-open");
    setOpen(isOpen);
  });

  links.forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   6. CLICK-TO-PLAY INLINE YOUTUBE VIDEO CARDS + THUMBNAIL FALLBACK
   -------------------------------------------------------------------------- */
function initVideoPlayers() {
  const stages = document.querySelectorAll(".video-stage[data-youtube-id]");

  stages.forEach((stage) => {
    // Graceful fallback if maxresdefault.jpg is unavailable (YouTube serves a 120px placeholder)
    const img = stage.querySelector(".video-thumb");
    if (img && img.dataset.fallback) {
      const applyFallbackIfLowRes = () => {
        if (img.naturalWidth > 0 && img.naturalWidth <= 120) {
          img.src = img.dataset.fallback;
        }
      };
      img.addEventListener("load", applyFallbackIfLowRes);
      img.addEventListener("error", () => {
        if (img.src !== img.dataset.fallback) {
          img.src = img.dataset.fallback;
        }
      });
      if (img.complete) applyFallbackIfLowRes();
    }

    const activateVideo = () => {
      if (stage.classList.contains("is-playing")) return;
      const videoId = stage.dataset.youtubeId;
      const title = stage.dataset.videoTitle || "Keven Padilla Performance";

      const iframe = document.createElement("iframe");
      iframe.className = "video-iframe";
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&modestbranding=1`;
      iframe.title = title;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;

      stage.classList.add("is-playing");
      stage.innerHTML = "";
      stage.appendChild(iframe);
    };

    stage.addEventListener("click", activateVideo);
    const btn = stage.querySelector(".play-trigger");
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        activateVideo();
      });
    }
  });
}

/* --------------------------------------------------------------------------
   7. SUBTLE MAGNETIC HOVER FOR DESKTOP POINTERS
   -------------------------------------------------------------------------- */
function initMagneticButtons() {
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!isFinePointer || prefersReduced) return;

  const targets = document.querySelectorAll(".magnetic");
  targets.forEach((el) => {
    const isPlay = el.classList.contains("play-trigger");

    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.18;

      if (isPlay) {
        el.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(1.08)`;
      } else {
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* --------------------------------------------------------------------------
   8. DYNAMIC COPYRIGHT YEAR
   -------------------------------------------------------------------------- */
function initCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
