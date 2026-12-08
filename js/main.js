(function () {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Hydrate personal text & links from js/config.js
  function hydrateProfile() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (config[key]) {
        el.textContent = config[key];
      }
    });

    const links = config.links || {};
    const formatDisplayUrl = (url) =>
      url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

    document.querySelectorAll("[data-link]").forEach((el) => {
      const key = el.getAttribute("data-link");
      if (!links[key]) return;
      if (key === "gmail") {
        el.setAttribute("href", `mailto:${links.gmail}`);
      } else {
        el.setAttribute("href", links[key]);
      }
    });

    document.querySelectorAll("[data-text]").forEach((el) => {
      const key = el.getAttribute("data-text");
      if (!links[key]) return;
      el.textContent = key === "gmail" ? links.gmail : formatDisplayUrl(links[key]);
    });

    if (config.name && config.name !== "Your Name") {
      document.title = `${config.name} — Backend & Aspiring AI/ML Engineer`;
    }
  }

  // 2. Render Projects dynamically from js/config.js with staggered reveal
  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    if (!grid || !Array.isArray(config.projects)) return;

    grid.innerHTML = "";
    grid.classList.toggle("single-project", config.projects.length === 1);
    config.projects.forEach((project, idx) => {
      const card = document.createElement("article");
      card.className = "project-card glass-card tilt-card reveal reveal-up";
      card.style.setProperty("--delay", `${idx * 0.1}s`);

      const meta = document.createElement("div");
      meta.className = "project-meta";

      const category = document.createElement("span");
      category.className = "project-category";
      category.textContent = project.category;

      const status = document.createElement("span");
      status.className = "project-status";
      status.textContent = project.status;

      meta.append(category, status);

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = project.title;

      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = project.description;

      const techWrap = document.createElement("div");
      techWrap.className = "project-tech";
      (project.tech || []).forEach((item) => {
        const pill = document.createElement("span");
        pill.className = "tech-pill";
        pill.textContent = item;
        techWrap.appendChild(pill);
      });

      const link = document.createElement("a");
      link.className = "project-link";
      link.href = project.repoUrl || (config.links && config.links.github) || "#";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "View on GitHub ↗";

      card.append(meta, title, desc, techWrap, link);
      grid.appendChild(card);
    });
  }

  // 3. Typing Role Animation
  function initTypingEffect() {
    const target = document.getElementById("typingRole");
    const roles = Array.isArray(config.roles) && config.roles.length
      ? config.roles
      : ["Backend Engineer", "Aspiring AI / ML Engineer", "Technical Student"];

    if (!target) return;
    if (reducedMotion) {
      target.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function tick() {
      const current = roles[roleIndex];
      if (isDeleting) {
        charIndex -= 1;
        target.textContent = current.slice(0, charIndex);
        if (charIndex <= 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 42);
      } else {
        charIndex += 1;
        target.textContent = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          isDeleting = true;
          setTimeout(tick, 1750);
          return;
        }
        setTimeout(tick, 70);
      }
    }

    setTimeout(tick, 1400);
  }

  // 4. Live Terminal Telemetry Cycling
  function initTerminalTelemetry() {
    const logEl = document.getElementById("terminalLog");
    if (!logEl || reducedMotion) return;

    const messages = [
      ["DB", "MySQL pool active • indexed queries ready"],
      ["SYS", "C / C++ / Java core algorithms compiled"],
      ["ML", "Python ML study pipeline • training loop queued"],
      ["GIT", "Git & GitHub origin synced • clean working tree"]
    ];

    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % messages.length;
      const [tag, text] = messages[idx];
      logEl.innerHTML = `<span class="log-badge">${tag}</span> ${text}`;
    }, 2600);
  }

  // 5. Skill Category Filter
  function initSkillFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".skill-card");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        cards.forEach((card) => {
          const categories = (card.getAttribute("data-category") || "").split(" ");
          const match = filter === "all" || categories.includes(filter);
          card.classList.toggle("hidden", !match);
          if (match) {
            card.classList.remove("visible");
            requestAnimationFrame(() => card.classList.add("visible"));
          }
        });
      });
    });
  }

  // 6. Scroll Reveal, Counters, Parallax, Timeline Laser & Nav Highlight
  function initScrollEffects() {
    const progressEl = document.getElementById("scrollProgress");
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");
    const timeline = document.getElementById("timeline");
    const timelineBeam = document.getElementById("timelineBeam");
    const timelineItems = document.querySelectorAll(".timeline-item");
    const parallaxItems = document.querySelectorAll("[data-parallax]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    // Animated Number Counters
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.target.dataset.counted) return;
          entry.target.dataset.counted = "1";
          const targetNum = parseInt(entry.target.dataset.target || "0", 10);
          if (reducedMotion) {
            entry.target.textContent = String(targetNum);
            return;
          }
          let current = 0;
          const step = () => {
            current += 1;
            entry.target.textContent = String(current);
            if (current < targetNum) {
              setTimeout(step, 90);
            }
          };
          step();
        });
      },
      { threshold: 0.4 }
    );

    document.querySelectorAll(".count-up").forEach((el) => counterObserver.observe(el));

    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      document.documentElement.style.setProperty("--scroll-y", `${scrollTop}px`);

      if (navbar) {
        navbar.classList.toggle("scrolled", scrollTop > 20);
      }

      if (progressEl && docHeight > 0) {
        progressEl.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
      }

      // Subtle scroll parallax on hero visual
      if (!reducedMotion) {
        parallaxItems.forEach((el) => {
          const factor = parseFloat(el.dataset.parallax || "0.05");
          el.style.transform = `translate3d(0, ${Math.min(48, scrollTop * factor)}px, 0)`;
        });
      }

      // Scroll-scrubbed Timeline Laser Beam
      if (timeline && timelineBeam) {
        const rect = timeline.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.65;
        const rawProgress = (triggerY - rect.top) / Math.max(1, rect.height);
        const clamped = Math.max(0, Math.min(1, rawProgress));
        timelineBeam.style.height = `${clamped * 100}%`;

        timelineItems.forEach((item) => {
          const itemTop = item.getBoundingClientRect().top;
          item.classList.toggle("lit", itemTop < triggerY);
        });
      }

      // Active navigation highlight
      let currentId = "";
      sections.forEach((sec) => {
        if (scrollTop >= sec.offsetTop - 180) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 7. Interactive 3D Tilt + Cursor Spotlight + Magnetic Buttons
  function initPointerMotion() {
    if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;

    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

        const rotateY = ((x / rect.width) - 0.5) * 9;
        const rotateX = ((y / rect.height) - 0.5) * -9;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });

    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });

      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // 8. Mobile Menu & Gmail Copy Toast
  function initInteractions() {
    const toggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    if (toggle && mobileMenu) {
      toggle.addEventListener("click", () => {
        const isOpen = mobileMenu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      mobileMenu.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          mobileMenu.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const copyBtn = document.getElementById("copyEmailBtn");
    const toast = document.getElementById("toast");
    let toastTimer;

    function showToast(msg) {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = (config.links && config.links.gmail) || "shubhojeetghosh60@gmail.com";
        try {
          await navigator.clipboard.writeText(email);
          showToast(`Copied ${email} to clipboard`);
        } catch {
          showToast(`Email: ${email}`);
        }
      });
    }
  }

  // 9. Interactive Neural / Node Canvas Background (reacts to mouse & scroll)
  function initNeuralCanvas() {
    const canvas = document.getElementById("neuralCanvas");
    if (!canvas || reducedMotion) return;

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let lastScroll = window.scrollY;

    const pointer = { x: null, y: null, radius: 165 };
    const nodeCount = Math.min(84, Math.max(38, Math.floor((width * height) / 19000)));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.58,
      vy: (Math.random() - 0.5) * 0.58,
      r: Math.random() * 2.1 + 1.1
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener("mousemove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }, { passive: true });

    window.addEventListener("mouseout", () => {
      pointer.x = null;
      pointer.y = null;
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);

      const scrollDelta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy - scrollDelta * 0.14;

        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(34, 211, 238, 0.65)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - dist / 140) * 0.24})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (pointer.x !== null && pointer.y !== null) {
          const pdx = n.x - pointer.x;
          const pdy = n.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < pointer.radius) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - pdist / pointer.radius) * 0.42})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    }

    animate();
  }

  // Initialize everything
  hydrateProfile();
  renderProjects();
  initTypingEffect();
  initTerminalTelemetry();
  initSkillFilters();
  initScrollEffects();
  initPointerMotion();
  initInteractions();
  initNeuralCanvas();
})();
