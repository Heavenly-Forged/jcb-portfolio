const PROJECTS = [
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
        alt: "SyncIn coordinator dashboard",
        caption: "Coordinator & adviser monitoring dashboard"
      },
      {
        src: "assets/images/syncin-1.png",
        alt: "SyncIn QR document verification",
        caption: "QR-based document verification workflow"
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
    repoUrl: "https://github.com/Heavenly-Forged",
    images: [
      {
        src: "assets/images/dtrlog-login.png",
        alt: "DTRLog daily time entry view",
        caption: "Login with your Google account and track your time-in/out"
      },
      {
        src: "assets/images/dtrlog-dashboard.png",
        alt: "DTRLog daily time entry view",
        caption: "Time-in/out logs and shift tracking"
      },
      {
        src: "assets/images/dtrlog-profile.png",
        alt: "DTRLog daily time entry view",
        caption: "Set your shift schedule and grace period rules for accurate time tracking"
      },
      {
        src: "assets/images/dtrlog-schedule.png",
        alt: "DTRLog daily time entry view",
        caption: "Set your shift schedule and grace period rules for accurate time tracking"
      },
      {
        src: "assets/images/dtrlog-daily.png",
        alt: "DTRLog daily time entry view",
        caption: "Set your daily logs"
      },
      {
        src: "assets/images/dtrlog-batch.png",
        alt: "DTRLog daily time entry view",
        caption: "Set a week batch logs"
      },
      {
        src: "assets/images/dtrlog-print.png",
        alt: "DTRLog daily time entry view",
        caption: "Print or save a pdf of your weekly logs"
      },
      {
        src: "assets/images/dtrlog-track-weekly.png",
        alt: "DTRLog daily time entry view",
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
    repoUrl: "https://github.com/Heavenly-Forged",
    images: [
      {
        src: "assets/images/carpeso-1.png",
        alt: "Carpeso catalog interface",
        caption: "Catalog and role-based access views"
      },
      {
        src: "assets/images/carpeso-2.png",
        alt: "Carpeso catalog interface",
        caption: "Catalog and role-based access views"
      }
    ]
  },
  {
    id: "bang-sak",
    title: "Bang-Sak",
    category: "systems",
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
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {
    rootEl.setAttribute("data-theme", "dark");
    if (toggleBtn) toggleBtn.textContent = "Light Mode";
  }

  if (!toggleBtn) return;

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

    if (project.repoUrl) {
      const linkWrap = document.createElement("p");
      const link = document.createElement("a");
      link.href = project.repoUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Source Code";
      linkWrap.appendChild(link);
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

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove("is-active"));
      button.classList.add("is-active");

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