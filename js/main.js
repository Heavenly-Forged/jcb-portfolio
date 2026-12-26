const PROJECTS = [
  {
    id: "bente-uno",
    title: "BENTE UNO",
    category: "games",
    featured: true,
    status: "In development",
    description:
      "A 21-player Roblox tag game based on the Filipino street game. One Taya chases 20 Runners, and everyone caught joins the hunt. It has five maps with voting, and the server decides every catch so clients can't cheat a tag.",
    tech: ["Luau", "Roblox Studio", "Server-authoritative"],
    images: [
      {
        src: "assets/images/bente-uno-1.jpg",
        alt: "Two billboards in the BENTE UNO lobby, one reading 1 Taya, 20 Runners, one chaotic game",
        caption: "Lobby billboards: 1 Taya, 20 Runners"
      },
      {
        src: "assets/images/bente-uno-2.jpg",
        alt: "BENTE UNO lobby plaza with fiesta banners",
        caption: "Fiesta-style lobby plaza"
      },
      {
        src: "assets/images/bente-uno-3.jpg",
        alt: "Aerial view of the Barangay map",
        caption: "Barangay: eskinitas, sari-sari stores, and a basketball court"
      },
      {
        src: "assets/images/bente-uno-4.jpg",
        alt: "Aerial view of the School map",
        caption: "School: classrooms, hallways, and a covered court"
      },
      {
        src: "assets/images/bente-uno-5.jpg",
        alt: "Aerial view of the Subdivision map",
        caption: "Subdivision: houses, gardens, and shortcuts between fences"
      },
      {
        src: "assets/images/bente-uno-6.jpg",
        alt: "Aerial view of the Perya map with a Ferris wheel and hedge maze",
        caption: "Perya: rides, booths, and a hedge maze"
      },
      {
        src: "assets/images/bente-uno-7.jpg",
        alt: "Aerial view of the Construction Site map with a crane",
        caption: "Construction Site: scaffolds, ramps, and unfinished floors"
      },
      {
        src: "assets/images/bente-uno-8.jpg",
        alt: "BENTE UNO in-game shop window with sample data",
        caption: "Tindahan, the cosmetics shop (sample data)"
      }
    ]
  },
  {
    id: "syncin",
    title: "SyncIn",
    category: "web",
    description:
      "Web-based OJT placement, QR-verified document tracking, and internship monitoring portal for university coordinators, advisers, and students.",
    tech: ["React", "FastAPI", "PostgreSQL"],
    repoUrl: "https://github.com/Heavenly-Forged",
    images: [
      {
        src: "assets/images/syncin-1.png",
        alt: "SyncIn student dashboard",
        caption: "Student dashboard with OJT status, hours, and next steps"
      }
    ]
  },
  {
    id: "dtrlog",
    title: "DTRLog",
    category: "web",
    description:
      "Daily time record web tracker supporting compressed shift schedules, grace-period rules, weekly archiving, and PDF export.",
    tech: ["Python", "FastAPI", "Neon PostgreSQL"],
    liveUrl: "https://dtrlog.onrender.com",
    repoUrl: "https://github.com/Heavenly-Forged/DTRLog",
    images: [
      {
        src: "assets/images/dtrlog-login.png",
        alt: "DTRLog login page",
        caption: "Login with your Google account and track your time-in/out"
      },
      {
        src: "assets/images/dtrlog-dashboard.png",
        alt: "DTRLog dashboard with time-in and time-out logs",
        caption: "Time-in/out logs and shift tracking"
      },
      {
        src: "assets/images/dtrlog-profile.png",
        alt: "DTRLog profile settings",
        caption: "Set your shift schedule and grace period rules for accurate time tracking"
      },
      {
        src: "assets/images/dtrlog-schedule.png",
        alt: "DTRLog shift schedule settings",
        caption: "Set your shift schedule and grace period rules for accurate time tracking"
      },
      {
        src: "assets/images/dtrlog-daily.png",
        alt: "DTRLog daily log form",
        caption: "Set your daily logs"
      },
      {
        src: "assets/images/dtrlog-batch.png",
        alt: "DTRLog weekly batch log form",
        caption: "Set a week batch logs"
      },
      {
        src: "assets/images/dtrlog-print.png",
        alt: "DTRLog printable weekly report",
        caption: "Print or save a pdf of your weekly logs"
      },
      {
        src: "assets/images/dtrlog-track-weekly.png",
        alt: "DTRLog weekly log tracker",
        caption: "Track your weekly logs"
      }
    ]
  },
  {
    id: "carpeso",
    title: "Carpeso",
    category: "web",
    description:
      "Automotive e-commerce platform featuring role-based access control, JWT authentication, and inventory management.",
    tech: ["React", "Spring Boot", "PostgreSQL"],
    liveUrl: "https://carpeso-automotive.vercel.app",
    repoUrl: "https://github.com/Heavenly-Forged",
    images: [
      {
        src: "assets/images/carpeso-1.png",
        alt: "Carpeso sign-in page",
        caption: "Sign-in page"
      },
      {
        src: "assets/images/carpeso-2.png",
        alt: "Carpeso landing page with a featured vehicle",
        caption: "Landing page with featured vehicles"
      }
    ]
  },
  {
    id: "bang-sak",
    title: "Bang-Sak",
    category: "games",
    description:
      "Multiplayer arena game inspired by traditional Filipino street games, built with custom combat mechanics, grappling traversal, and proximity alerts.",
    tech: ["Luau", "Roblox Studio", "Game Systems"],
    repoUrl: "https://github.com/Heavenly-Forged",
    images: [
      {
        src: "assets/images/bangsak-1.png",
        alt: "Bang-Sak arena gameplay",
        caption: "Multiplayer arena and grappling traversal"
      },
      {
        src: "assets/images/bangsak-2.png",
        alt: "Bang-Sak arena gameplay",
        caption: "Pick a map and play with friends"
      },
      {
        src: "assets/images/bangsak-3.png",
        alt: "Bang-Sak arena gameplay",
        caption: "Be the Taya (Barangay Map)"
      },
      {
        src: "assets/images/bangsak-4.png",
        alt: "Bang-Sak arena gameplay",
        caption: "Be a Hider that will Sak (saksak) the Taya (Neon Map)"
      }
    ]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initActiveNav();
  initSubnetCalculator();
  renderProjects();
  initProjectFilters();
  initProjectGallery();
  initMobileProfileModal();
  initCopyEmail();
});

/* 1. Theme Toggle */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const rootEl = document.documentElement;

  if (!toggleBtn) return;

  // The saved theme itself is applied by the inline script in <head>.
  if (rootEl.getAttribute("data-theme") === "dark") toggleBtn.textContent = "Light Mode";

  toggleBtn.addEventListener("click", () => {
    const isDark = rootEl.getAttribute("data-theme") === "dark";

    if (isDark) {
      rootEl.removeAttribute("data-theme");
      localStorage.setItem("portfolio-theme", "light");
      toggleBtn.textContent = "Dark Mode";
    } else {
      rootEl.setAttribute("data-theme", "dark");
      localStorage.setItem("portfolio-theme", "dark");
      toggleBtn.textContent = "Light Mode";
    }
  });
}

/* 2. Render Project Cards from PROJECTS Array */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = "";

  PROJECTS.forEach((project) => {
    const article = document.createElement("article");
    article.setAttribute("role", "listitem");
    article.dataset.category = project.category;
    article.dataset.projectId = project.id;
    if (project.featured) article.classList.add("is-featured");

    const firstImg = project.images?.[0];
    if (firstImg) {
      const figure = document.createElement("figure");
      figure.className = "card-preview";

      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "open-gallery";
      openBtn.setAttribute("aria-label", `View ${project.title} project screenshots`);

      const img = document.createElement("img");
      img.src = firstImg.src;
      img.loading = "lazy";
      img.alt = firstImg.alt || `${project.title} preview`;

      const figcaption = document.createElement("figcaption");
      figcaption.textContent =
        project.images.length > 1
          ? `Click to view all ${project.images.length} screenshots`
          : "Click to view screenshot";

      openBtn.appendChild(img);
      figure.append(openBtn, figcaption);
      article.appendChild(figure);
    }

    const contentBox = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = project.title;
    if (project.status) {
      const status = document.createElement("span");
      status.className = "status";
      status.textContent = project.status;
      title.append(" ", status);
    }

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const techList = document.createElement("ul");
    (project.tech || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      techList.appendChild(li);
    });

    contentBox.append(title, desc, techList);
    article.appendChild(contentBox);

    const links = [
      ["Live Site", project.liveUrl],
      ["Source Code", project.repoUrl]
    ].filter(([, url]) => url);

    if (links.length > 0) {
      const linkWrap = document.createElement("p");
      links.forEach(([label, url]) => {
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = label;
        link.setAttribute("aria-label", `${project.title}: ${label}`);
        linkWrap.appendChild(link);
      });
      article.appendChild(linkWrap);
    }

    grid.appendChild(article);
  });
}

/* 3. Project Category Filtering */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll("#projects fieldset button[data-filter]");
  const projectCards = document.querySelectorAll("#projects-grid article[data-category]");

  if (filterButtons.length === 0 || projectCards.length === 0) return;

  const defaultBtn = document.querySelector('#projects fieldset button[data-filter="all"]');
  if (defaultBtn) defaultBtn.classList.add("is-active");
  filterButtons.forEach((btn) => btn.setAttribute("aria-pressed", String(btn === defaultBtn)));

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.toggle("is-active", btn === button);
        btn.setAttribute("aria-pressed", String(btn === button));
      });

      projectCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        const shouldShow = selectedCategory === "all" || cardCategory === selectedCategory;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}

/* 4. Project Gallery Modal */
function initProjectGallery() {
  const dialog = document.getElementById("project-gallery");
  const openButtons = document.querySelectorAll("#projects-grid .open-gallery");
  const closeBtn = document.getElementById("close-gallery");
  const prevBtn = document.getElementById("prev-image");
  const nextBtn = document.getElementById("next-image");
  const titleEl = document.getElementById("gallery-title");
  const imgEl = document.getElementById("gallery-image");
  const captionEl = document.getElementById("gallery-caption");
  const counterEl = document.getElementById("gallery-counter");

  if (!dialog || openButtons.length === 0) return;

  let currentImages = [];
  let currentIndex = 0;

  function renderSlide() {
    const item = currentImages[currentIndex];
    if (!item) return;

    imgEl.src = item.src;
    imgEl.alt = item.alt || "";
    captionEl.textContent = item.caption || "";
    counterEl.textContent = `${currentIndex + 1} / ${currentImages.length}`;

    prevBtn.disabled = currentImages.length <= 1;
    nextBtn.disabled = currentImages.length <= 1;
  }

  openButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest("article[data-project-id]");
      const project = PROJECTS.find((p) => p.id === card?.dataset.projectId);
      if (!project || !project.images || project.images.length === 0) return;

      currentImages = project.images;
      currentIndex = 0;
      titleEl.textContent = project.title;
      renderSlide();
      dialog.showModal();
    });
  });

  prevBtn?.addEventListener("click", () => {
    if (currentImages.length === 0) return;
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    renderSlide();
  });

  nextBtn?.addEventListener("click", () => {
    if (currentImages.length === 0) return;
    currentIndex = (currentIndex + 1) % currentImages.length;
    renderSlide();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") prevBtn?.click();
    if (event.key === "ArrowRight") nextBtn?.click();
  });

  closeBtn?.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

/* 5. Mobile Avatar Profile Modal */
function initMobileProfileModal() {
  const openBtn = document.getElementById("mobile-avatar-btn");
  const dialog = document.getElementById("profile-modal");
  const closeBtn = document.getElementById("close-profile-modal");
  const contactLink = document.getElementById("profile-contact-link");

  if (!openBtn || !dialog) return;

  openBtn.addEventListener("click", () => dialog.showModal());
  closeBtn?.addEventListener("click", () => dialog.close());
  contactLink?.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

/* 6. Copy Email to Clipboard */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email");
  const emailLink = document.getElementById("email-link");

  if (!copyBtn || !emailLink) return;

  copyBtn.addEventListener("click", async () => {
    const emailText = emailLink.textContent.trim();

    try {
      await navigator.clipboard.writeText(emailText);
      const originalLabel = copyBtn.textContent;
      copyBtn.textContent = "Copied!";

      setTimeout(() => {
        copyBtn.textContent = originalLabel;
      }, 1800);
    } catch {
      copyBtn.textContent = "Copy failed";
    }
  });
}

/* 7. Highlight the current section in the nav */
function initActiveNav() {
  const links = [...document.querySelectorAll("header nav ul a")];
  const sections = links.map((link) => document.querySelector(link.getAttribute("href")));

  function update() {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    let current = sections.findLastIndex((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.35);
    if (atBottom) current = sections.length - 1;

    links.forEach((link, i) => {
      if (i === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* 8. Subnet Calculator */
function parseIPv4(text) {
  const parts = text.trim().split(".");
  if (parts.length !== 4 || !parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) <= 255)) return null;
  return parts.reduce((acc, p) => acc * 256 + Number(p), 0);
}

function formatIPv4(value) {
  return [24, 16, 8, 0].map((shift) => (value >>> shift) & 255).join(".");
}

function calculateSubnet(ip, prefix) {
  // A shift by 32 is a no-op in JavaScript, so /0 needs its own case.
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const wildcard = ~mask >>> 0;
  const network = (ip & mask) >>> 0;
  const last = (network | wildcard) >>> 0;
  const result = {
    network: `${formatIPv4(network)}/${prefix}`,
    mask: formatIPv4(mask),
    wildcard: formatIPv4(wildcard)
  };

  if (prefix === 32) {
    return { ...result, broadcast: "None (single host)", range: formatIPv4(network), hosts: "1" };
  }
  if (prefix === 31) {
    // RFC 3021: both addresses are usable on point-to-point links.
    return {
      ...result,
      broadcast: "None (point-to-point)",
      range: `${formatIPv4(network)} – ${formatIPv4(last)}`,
      hosts: "2"
    };
  }
  return {
    ...result,
    broadcast: formatIPv4(last),
    range: `${formatIPv4(network + 1)} – ${formatIPv4(last - 1)}`,
    hosts: (2 ** (32 - prefix) - 2).toLocaleString("en-US")
  };
}

function initSubnetCalculator() {
  const form = document.getElementById("subnet-calc");
  if (!form) return;

  const ipInput = document.getElementById("calc-ip");
  const prefixInput = document.getElementById("calc-prefix");
  const prefixValue = document.getElementById("calc-prefix-value");
  const errorEl = document.getElementById("calc-error");
  const bitsEl = document.getElementById("calc-bits");
  const bits = [];

  for (let octet = 0; octet < 4; octet++) {
    const group = document.createElement("div");
    for (let i = 0; i < 8; i++) {
      const bit = document.createElement("span");
      bit.className = "bit";
      bits.push(bit);
      group.appendChild(bit);
    }
    bitsEl.appendChild(group);
  }

  function update() {
    const prefix = Number(prefixInput.value);
    const ip = parseIPv4(ipInput.value);
    prefixValue.textContent = `/${prefix}`;
    prefixInput.setAttribute("aria-valuetext", `/${prefix}`);
    ipInput.setAttribute("aria-invalid", String(ip === null));
    errorEl.textContent = ip === null ? "Enter four numbers from 0 to 255, like 192.168.10.75." : "";

    const result = ip === null ? {} : calculateSubnet(ip, prefix);
    form.querySelectorAll("[data-out]").forEach((el) => {
      el.textContent = result[el.dataset.out] ?? "–";
    });
    bits.forEach((bit, i) => {
      bit.textContent = ip === null ? "" : (ip >>> (31 - i)) & 1;
      bit.classList.toggle("is-network", i < prefix);
    });
  }

  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("input", update);
  update();
}
