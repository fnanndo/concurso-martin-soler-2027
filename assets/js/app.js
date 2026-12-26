/* ==========================================================================
   X CONCURSO INTERNACIONAL DE CANTO «MARTÍN Y SOLER» (2027)
   Lógica de idiomas automáticos, navegación accesible, archivo y modales
   ========================================================================== */

(() => {
  const DATA = window.SITE_DATA;
  const LANGS = window.I18N_LANGS;
  const DICT = window.I18N;

  // Feature-detect native Popover API and load polyfill ONLY when missing
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    const s = document.createElement("script");
    s.src = "https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js";
    s.defer = true;
    document.head.appendChild(s);
  }

  let currentLang = detectInitialLang();
  let activeEditionYear = "2026";
  let showJornadasArchive = false;

  function normalizeLangCode(raw) {
    if (!raw) return null;
    const lc = raw.toLowerCase();
    if (lc.startsWith("ca") || lc.startsWith("val")) return "val";
    if (lc.startsWith("es")) return "es";
    if (lc.startsWith("en")) return "en";
    if (lc.startsWith("pt")) return "pt";
    if (lc.startsWith("fr")) return "fr";
    if (lc.startsWith("de")) return "de";
    if (/^(ru|uk|be|bg|sr|mk|kk)/.test(lc)) return "ru";
    return null;
  }

  function detectInitialLang() {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (urlLang && DICT[urlLang]) return urlLang;
    try {
      const saved = localStorage.getItem("ms2027_lang");
      if (saved && DICT[saved]) return saved;
    } catch {}
    const browserList = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "es"];
    for (const candidate of browserList) {
      const mapped = normalizeLangCode(candidate);
      if (mapped && DICT[mapped]) return mapped;
    }
    return "es";
  }

  function getLangMeta(code) {
    return LANGS.find(l => l.code === code) || LANGS[0];
  }

  function setLanguage(code, persist = true) {
    if (!DICT[code]) code = "es";
    currentLang = code;
    const meta = getLangMeta(code);
    document.documentElement.lang = meta.htmlLang;
    document.title = DICT[code].pageTitle;

    if (persist) {
      try { localStorage.setItem("ms2027_lang", code); } catch {}
    }

    renderLanguageBar();
    renderAllSections();
    measureNavbar();
  }

  function renderLanguageBar() {
    const t = DICT[currentLang];
    const bar = document.getElementById("langBar");
    if (!bar) return;
    bar.innerHTML = `<span class="lang-bar-label">${t.langLabel}:</span>` +
      LANGS.map(l => `
        <button type="button" class="lang-btn" data-lang="${l.code}" title="${l.label}" aria-pressed="${l.code === currentLang}">
          ${l.short}
        </button>
      `).join("");

    bar.querySelectorAll("[data-lang]").forEach(btn => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang, true));
    });
  }

  function renderAllSections() {
    const t = DICT[currentLang];
    const meta = getLangMeta(currentLang);

    // Top bar & Nav
    document.getElementById("topBarDates").textContent = t.topBarDates;
    const menuLbl = document.getElementById("menuBtnLabel");
    if (menuLbl) menuLbl.textContent = t.nav.menu || "Menú";
    document.getElementById("nav-home").textContent = t.nav.home;
    document.getElementById("nav-prizes").textContent = t.nav.prizes;
    document.getElementById("nav-bases").textContent = t.nav.bases;
    document.getElementById("nav-program").textContent = t.nav.program;
    document.getElementById("nav-jornadas").textContent = t.nav.jornadas;
    document.getElementById("nav-news").textContent = t.nav.news;
    document.getElementById("nav-history").textContent = t.nav.history;
    document.getElementById("nav-videos").textContent = t.nav.videos;
    document.getElementById("nav-contact").textContent = t.nav.contact;
    document.getElementById("nav-cta").textContent = t.nav.cta;

    // Hero
    const heroKickerEl = document.getElementById("heroKicker");
    if (heroKickerEl) heroKickerEl.textContent = t.hero.kicker;
    document.getElementById("heroLine1").textContent = t.hero.line1;
    document.getElementById("heroComposer").textContent = t.hero.composer;
    document.getElementById("heroSubtitle").textContent = t.hero.subtitle;
    document.getElementById("heroDates").textContent = t.hero.dates;
    document.getElementById("heroVenue").textContent = t.hero.venue;
    document.getElementById("heroCtaPrimary").textContent = t.hero.ctaPrimary;
    document.getElementById("heroCtaSecondary").textContent = t.hero.ctaSecondary;
    document.getElementById("heroStatusPill").textContent = t.hero.statusPill;
    document.getElementById("cdDaysLbl").textContent = t.hero.days;
    document.getElementById("cdHoursLbl").textContent = t.hero.hours;
    document.getElementById("cdMinsLbl").textContent = t.hero.mins;

    // Stats strip (using validated 2017-2027 milestone instead of unconfirmed prize figure)
    const ex = (window.I18N_EXTRA && window.I18N_EXTRA[currentLang]) || window.I18N_EXTRA.es;
    const statsList = t.stats.map((s, idx) => idx === 2 ? { value: ex.stat3Val, label: ex.stat3Lbl } : s);
    document.getElementById("statsGrid").innerHTML = statsList.map(s => `
      <div class="stat-item">
        <span class="stat-val">${s.value}</span>
        <span class="stat-label">${s.label}</span>
      </div>
    `).join("");

    // Fixed Stay Informed 2027 section & discreet floating pill
    document.getElementById("alertKicker").textContent = ex.alert.kicker;
    document.getElementById("alertTitle").textContent = ex.alert.title;
    document.getElementById("alertText").textContent = ex.alert.text;
    document.getElementById("alertPerks").innerHTML = ex.alert.perks.map(p => `<li>${p}</li>`).join("");
    document.getElementById("aLblName").textContent = ex.alert.fName;
    document.getElementById("aLblEmail").textContent = ex.alert.fEmail;
    document.getElementById("aLblVoice").textContent = ex.alert.fVoice;
    document.getElementById("aVoice").placeholder = ex.alert.fVoicePh;
    document.getElementById("aLblCountry").textContent = ex.alert.fCountry;
    document.getElementById("aCountry").placeholder = ex.alert.fCountryPh;
    document.getElementById("alertSubmitBtn").textContent = ex.alert.btn;
    document.getElementById("floatingAlertText").textContent = ex.floatingPill;
    const heroRibbon = document.getElementById("heroRibbon");
    if (heroRibbon) heroRibbon.textContent = ex.heroRibbon;
    const footerBasesLink = document.getElementById("footerBasesLink");
    if (footerBasesLink) footerBasesLink.textContent = ex.footerBasesLink;

    // Stage Callout + Poster
    document.getElementById("stageEyebrow").textContent = t.stageCallout.eyebrow;
    document.getElementById("stageTitle").textContent = t.stageCallout.title;
    document.getElementById("stageText").textContent = t.stageCallout.text;
    document.getElementById("stageBtnNotify").textContent = t.stageCallout.btnNotify;
    document.getElementById("stageBtnPoster").textContent = t.stageCallout.btnPoster;
    document.getElementById("stageAgeNote").textContent = t.stageCallout.ageNote;
    const posterThumb = document.getElementById("stagePosterImg");
    posterThumb.src = meta.poster;
    posterThumb.alt = `${t.hero.line1} ${t.hero.composer}`;
    const posterCap = document.getElementById("stagePosterCaption");
    if (posterCap) posterCap.textContent = ex.posterCaption;
    const posterZoomBtn = document.getElementById("stagePosterZoomBtn");
    if (posterZoomBtn) posterZoomBtn.textContent = ex.posterZoom;
    const posterBtn = document.getElementById("stagePosterBtn");
    if (posterBtn) posterBtn.setAttribute("aria-label", ex.posterAria);

    // Prizes (with transparent 2026 reference banner)
    document.getElementById("prizesEyebrow").textContent = t.prizes.eyebrow;
    document.getElementById("prizesTitle").textContent = t.prizes.title;
    document.getElementById("prizesSub").textContent = t.prizes.subtitle;
    document.getElementById("prizesRefBadge").textContent = t.prizes.refBadge;
    document.getElementById("prizesBannerTitle").textContent = ex.prizesBanner.title;
    document.getElementById("prizesBannerText").textContent = ex.prizesBanner.text;
    document.getElementById("prizesBannerBtn").textContent = ex.prizesBanner.btn;
    document.getElementById("prizesMainLabel").textContent = t.prizes.mainTitle;
    document.getElementById("prizesSpecialLabel").textContent = t.prizes.specialTitle;

    document.getElementById("prizesMainGrid").innerHTML = t.prizes.main.map((p, idx) => `
      <article class="prize-card ${idx === 0 ? 'is-first' : ''}">
        <span class="prize-rank">${p.rank}</span>
        <strong class="prize-amount">${p.amount}</strong>
        <p class="prize-detail">${p.detail}</p>
      </article>
    `).join("");

    const spNotice = document.getElementById("prizesSpecialNotice");
    if (spNotice) {
      spNotice.innerHTML = `
        <div class="prizes-special-notice-copy">
          <h4>${ex.specialNotice.title}</h4>
          <p>${ex.specialNotice.text}</p>
        </div>
        <button type="button" class="btn btn-outline-cobalt" id="specialRef2026Btn">${ex.specialNotice.btn}</button>
      `;
      document.getElementById("specialRef2026Btn").addEventListener("click", () => {
        activeEditionYear = "2026";
        renderHistoryTabs();
        renderEditionDetail();
        const hist = document.getElementById("historico");
        if (hist) hist.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    // Program & Jury 2027
    document.getElementById("progEyebrow").textContent = t.program.eyebrow;
    document.getElementById("progTitle").textContent = t.program.title;
    document.getElementById("progSub").textContent = t.program.subtitle;
    document.getElementById("scheduleList").innerHTML = t.program.days.map(d => `
      <article class="schedule-row">
        <div class="day-badge"><strong>${d.day}</strong><span>${d.month}</span></div>
        <div>
          <h3>${d.title}</h3>
          <p>${d.desc}</p>
        </div>
      </article>
    `).join("");
    document.getElementById("jury2027Badge").textContent = t.program.jury2027Badge;
    document.getElementById("jury2027Title").textContent = t.program.jury2027Title;
    document.getElementById("jury2027Text").textContent = t.program.jury2027Text;
    document.getElementById("jury2027Btn").textContent = t.program.jury2027Btn;

    // Bases & PDFs
    document.getElementById("basesEyebrow").textContent = t.bases.eyebrow;
    document.getElementById("basesTitle").textContent = t.bases.title;
    document.getElementById("basesNoticeTitle").textContent = t.bases.noticeTitle;
    document.getElementById("basesNoticeText").textContent = t.bases.noticeText;
    document.getElementById("basesQuickTitle").textContent = t.bases.quickTitle;
    document.getElementById("basesQuickList").innerHTML = t.bases.quickItems.map(i => `<li>${i}</li>`).join("");
    document.getElementById("basesPdfTitle").textContent = t.bases.pdfTitle;
    document.getElementById("pdfList").innerHTML = DATA.pdfs.map(pdf => `
      <a class="pdf-item" href="${pdf.file}" target="_blank" rel="noopener">
        <span class="pdf-meta">
          <span class="pdf-badge">${pdf.langTag}</span>
          <span>
            <span class="pdf-title">${pdf.title}</span>
            <span class="pdf-size">PDF · ${pdf.size}</span>
          </span>
        </span>
        <span class="pdf-dl">${t.bases.downloadBtn} ↗</span>
      </a>
    `).join("");

    // Jornadas
    document.getElementById("jornadasEyebrow").textContent = t.jornadas.eyebrow;
    document.getElementById("jornadasTitle").textContent = t.jornadas.title;
    document.getElementById("jornadasDatesBadge").textContent = t.jornadas.datesBadge;
    document.getElementById("jornadasStatusNote").textContent = t.jornadas.statusNote;
    document.getElementById("jornadasIntro").textContent = t.jornadas.intro;
    document.getElementById("jornadasPrelimTitle").textContent = t.jornadas.prelimTitle;
    document.getElementById("jornadasPrelimList").innerHTML = t.jornadas.prelimItems.map(x => `<li>${x}</li>`).join("");
    document.getElementById("jornadasArchiveBtn").textContent = t.jornadas.archiveSummaryBtn;
    const jBox = document.getElementById("jornadasArchiveBox");
    jBox.textContent = t.jornadas.archiveText;
    jBox.hidden = !showJornadasArchive;

    // News
    document.getElementById("newsEyebrow").textContent = t.news.eyebrow;
    document.getElementById("newsTitle").textContent = t.news.title;
    document.getElementById("newsSub").textContent = t.news.subtitle;
    document.getElementById("newsGrid").innerHTML = DATA.news.map(n => `
      <article class="news-card">
        <img class="news-img${n.isPoster ? ' is-poster' : ''}" src="${n.image}" alt="${n.title}" loading="lazy" />
        <div class="news-body">
          <div class="news-meta">
            <span>${n.tag}</span>
            <span>${n.date}</span>
          </div>
          <h3>${n.title}</h3>
          <p>${n.excerpt}</p>
          <button type="button" class="news-read-btn" data-news-id="${n.id}">${t.news.readMore} →</button>
        </div>
      </article>
    `).join("");
    document.querySelectorAll("[data-news-id]").forEach(btn => {
      btn.addEventListener("click", () => openNewsModal(btn.dataset.newsId));
    });

    // History (2026 -> 2017)
    document.getElementById("histEyebrow").textContent = t.history.eyebrow;
    document.getElementById("histTitle").textContent = t.history.title;
    document.getElementById("histAbout").textContent = t.history.about;
    renderHistoryTabs();
    renderEditionDetail();

    // Videos (All 7 YouTube videos)
    document.getElementById("vidEyebrow").textContent = t.videos.eyebrow;
    document.getElementById("vidTitle").textContent = t.videos.title;
    document.getElementById("vidSub").textContent = t.videos.subtitle;
    document.getElementById("videosGrid").innerHTML = DATA.youtubeVideos.map(v => `
      <article class="video-card">
        <div class="video-player-box" data-yt-box="${v.id}">
          <button type="button" class="video-facade" data-yt-play="${v.id}" aria-label="${t.videos.watchLabel}: ${v.title}">
            <img src="${v.thumb}" alt="${v.title}" loading="lazy" />
            <span class="video-play-circle" aria-hidden="true">▶</span>
          </button>
        </div>
        <div class="video-info">
          <span class="video-ed">${v.edition}</span>
          <h3>${v.title}</h3>
          <span class="video-channel">${v.channel}</span>
        </div>
      </article>
    `).join("");
    document.querySelectorAll("[data-yt-play]").forEach(btn => {
      btn.addEventListener("click", () => {
        const vid = btn.dataset.ytPlay;
        const box = btn.closest(".video-player-box");
        if (!box) return;
        box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      });
    });

    // Testimonials
    document.getElementById("testEyebrow").textContent = t.testimonials.eyebrow;
    document.getElementById("testTitle").textContent = t.testimonials.title;
    document.getElementById("testimonialsGrid").innerHTML = DATA.testimonials.map(item => `
      <blockquote class="testimonial-card">
        <p>«${item.quote}»</p>
        <footer class="testimonial-author">
          <strong>${item.author}</strong>
          <span>${item.role}</span>
        </footer>
      </blockquote>
    `).join("");

    // Apoyos
    document.getElementById("apoyosEyebrow").textContent = t.apoyos.eyebrow;
    document.getElementById("apoyosTitle").textContent = t.apoyos.title;
    document.getElementById("apoyosIvcNote").textContent = t.apoyos.ivcNote;

    // Contact
    document.getElementById("contactEyebrow").textContent = t.contact.eyebrow;
    document.getElementById("contactTitle").textContent = t.contact.title;
    document.getElementById("contactSub").textContent = t.contact.subtitle;
    document.getElementById("contactVenueLabel").textContent = t.contact.venueLabel;
    document.getElementById("contactVenueText").textContent = t.contact.venueText;
    document.getElementById("contactEmailLabel").textContent = t.contact.emailLabel;
    document.getElementById("contactSocialLabel").textContent = t.contact.socialLabel;
    document.getElementById("contactFormTitle").textContent = t.contact.formTitle;
    document.getElementById("lblName").textContent = t.contact.fName;
    document.getElementById("lblEmail").textContent = t.contact.fEmail;
    document.getElementById("lblTopic").textContent = t.contact.fTopic;
    document.getElementById("lblMsg").textContent = t.contact.fMsg;
    document.getElementById("contactSubmitBtn").textContent = t.contact.fSubmit;
    document.getElementById("contactCopyBtn").textContent = t.contact.fCopy;
    const topicSel = document.getElementById("cTopic");
    const prevIdx = Math.max(0, topicSel.selectedIndex);
    topicSel.innerHTML = t.contact.topics.map(opt => `<option>${opt}</option>`).join("");
    if (prevIdx < t.contact.topics.length) topicSel.selectedIndex = prevIdx;

    // Footer & Modal Close Labels
    document.getElementById("footerRights").textContent = t.footer.rights;
    document.getElementById("footerOrg").textContent = t.footer.org;
    document.querySelectorAll(".modal-close-text").forEach(el => { el.textContent = `${t.close} ✕`; });
  }

  function renderHistoryTabs() {
    const tablist = document.getElementById("yearTablist");
    tablist.innerHTML = DATA.editions.map(ed => `
      <button type="button" role="tab" class="year-tab" data-year="${ed.year}" aria-selected="${ed.year === activeEditionYear}">
        ${ed.year} · ${ed.roman}
      </button>
    `).join("");
    tablist.querySelectorAll(".year-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        activeEditionYear = btn.dataset.year;
        renderHistoryTabs();
        renderEditionDetail();
      });
    });
  }

  function renderEditionDetail() {
    const t = DICT[currentLang];
    const ed = DATA.editions.find(e => e.year === activeEditionYear) || DATA.editions[0];
    const panel = document.getElementById("editionDetail");

    let html = `
      <div class="edition-header-card">
        <div class="edition-dates">${ed.dates}</div>
        <h3>${ed.roman} · ${ed.year}</h3>
        <p style="margin:0;color:var(--ink-soft);font-size:0.92rem">${ed.summary}</p>
      </div>
      <p class="subsection-label">${t.history.winnersLabel} · ${ed.year}</p>
      <div class="winners-grid">
        ${ed.winners.map(w => `
          <article class="winner-card">
            ${w.photo ? `<img class="winner-photo" src="${w.photo}" alt="${w.name}" loading="lazy" />` : ''}
            <div class="winner-body">
              <h4>${w.name}</h4>
              ${w.voice ? `<span class="winner-voice">${w.voice}</span>` : ''}
              <p>${w.award}</p>
            </div>
          </article>
        `).join("")}
      </div>
    `;

    if (ed.finalists) {
      html += `<div class="finalists-note"><strong>${t.history.finalistsLabel}:</strong> ${ed.finalists}</div>`;
    }

    if (ed.hasGallery2026) {
      html += `
        <p class="subsection-label">${t.history.gallery2026Title}</p>
        <div class="photo-mosaic">
          ${DATA.final2026Photos.map((src, i) => `
            <button type="button" class="mosaic-btn" data-zoom-src="${src}" data-zoom-title="${t.history.gallery2026Title} (${i + 1}/12)">
              <img src="${src}" alt="Final IX Edición 2026 — Foto ${i + 1}" loading="lazy" />
            </button>
          `).join("")}
        </div>
      `;
    }

    if (ed.hasJury2026) {
      html += `
        <p class="subsection-label" id="jurado-2026">${t.history.jury2026Title}</p>
        <div class="jury-grid">
          ${DATA.jury2026.map(j => `
            <article class="jury-card">
              <div class="jury-card-top">
                <img class="jury-portrait" src="${j.photo}" alt="${j.name}" loading="lazy" />
                <div>
                  <h4>${j.name}</h4>
                  <span class="jury-country">${j.country}</span>
                </div>
              </div>
              <p class="jury-role-txt">${j.role}</p>
              <p class="jury-bio-txt">${j.bio}</p>
            </article>
          `).join("")}
        </div>
      `;
    }

    panel.innerHTML = html;

    panel.querySelectorAll("[data-zoom-src]").forEach(btn => {
      btn.addEventListener("click", () => openImageModal(btn.dataset.zoomSrc, btn.dataset.zoomTitle));
    });
  }

  // ================= MODALS (with Safari closedby light-dismiss fallback) =================
  const imgModal = document.getElementById("imageModal");
  const newsModal = document.getElementById("newsModal");

  function attachBackdropFallback(dialog) {
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("click", (ev) => {
        if (ev.target !== dialog) return;
        const r = dialog.getBoundingClientRect();
        const inside = r.top <= ev.clientY && ev.clientY <= r.top + r.height &&
                       r.left <= ev.clientX && ev.clientX <= r.left + r.width;
        if (!inside) dialog.close();
      });
    }
  }
  attachBackdropFallback(imgModal);
  attachBackdropFallback(newsModal);

  function openImageModal(src, title) {
    document.getElementById("imageModalTitle").textContent = title || "X Concurso Martín y Soler";
    const im = document.getElementById("imageModalImg");
    im.src = src;
    im.alt = title || "";
    imgModal.showModal();
  }

  function openNewsModal(id) {
    const item = DATA.news.find(n => n.id === id);
    if (!item) return;
    document.getElementById("newsModalTitle").textContent = item.title;
    document.getElementById("newsModalBody").innerHTML = `
      <img class="article-cover${item.isPoster ? ' is-poster' : ''}" src="${item.image}" alt="${item.title}" />
      <p style="font-size:0.74rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--crimson);margin:0 0 1rem">
        ${item.tag} · ${item.date}
      </p>
      <div class="article-body">
        ${item.paragraphs.map(p => `<p>${p}</p>`).join("")}
      </div>
    `;
    newsModal.showModal();
  }

  document.getElementById("imageModalClose").addEventListener("click", () => imgModal.close());
  document.getElementById("newsModalClose").addEventListener("click", () => newsModal.close());

  // Poster modal triggers
  ["stagePosterBtn", "stageBtnPoster", "stagePosterZoomBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", () => {
        const meta = getLangMeta(currentLang);
        openImageModal(meta.poster, `${DICT[currentLang].hero.line1} ${DICT[currentLang].hero.composer} (2027)`);
      });
    }
  });

  // Jump directly to Jury 2026 inside Historical Archive
  document.getElementById("jury2027Btn").addEventListener("click", () => {
    activeEditionYear = "2026";
    renderHistoryTabs();
    renderEditionDetail();
    const target = document.getElementById("jurado-2026");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Jornadas 2026 archive toggle
  document.getElementById("jornadasArchiveBtn").addEventListener("click", () => {
    showJornadasArchive = !showJornadasArchive;
    const box = document.getElementById("jornadasArchiveBox");
    box.hidden = !showJornadasArchive;
    document.getElementById("jornadasArchiveBtn").setAttribute("aria-expanded", String(showJornadasArchive));
  });

  // ================= RESPONSIVE POPOVER NAVBAR (Modern Web Guidance) =================
  const header = document.getElementById("siteHeader");
  const headerInner = document.getElementById("headerInner");
  const siteMenu = document.getElementById("site-menu");
  let lastCollapsedWidth = 0;

  function measureNavbar() {
    const wasOpen = siteMenu.matches && siteMenu.matches(":popover-open");
    header.classList.add("is-measuring");
    header.classList.add("is-wide");
    siteMenu.removeAttribute("popover");

    const fits = headerInner.scrollWidth <= headerInner.clientWidth + 2;
    if (!fits) {
      header.classList.remove("is-wide");
      siteMenu.setAttribute("popover", "auto");
      lastCollapsedWidth = header.clientWidth;
      if (wasOpen && typeof siteMenu.showPopover === "function") {
        try { siteMenu.showPopover(); } catch {}
      }
    }
    requestAnimationFrame(() => header.classList.remove("is-measuring"));
  }

  // Close mobile popover when clicking any nav link
  siteMenu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      if (!header.classList.contains("is-wide") && typeof siteMenu.hidePopover === "function") {
        try { siteMenu.hidePopover(); } catch {}
      }
    });
  });

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      if (header.classList.contains("is-wide") || header.clientWidth > lastCollapsedWidth) {
        measureNavbar();
      }
    });
    ro.observe(header);
  }
  window.addEventListener("resize", measureNavbar);

  // ================= COUNTDOWN TO MARCH 5, 2027 =================
  function updateCountdown() {
    const target = new Date("2027-03-05T09:00:00+01:00").getTime();
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    document.getElementById("cdDays").textContent = String(days);
    document.getElementById("cdHours").textContent = String(hours).padStart(2, "0");
    document.getElementById("cdMins").textContent = String(mins).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 60000);

  // ================= FORMSUBMIT HELPER (Alert email + full transcription) =================
  const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/concurscantpx@gmail.com";

  async function sendViaFormSubmit(payload) {
    const res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        ...payload,
        _template: "table",
        _captcha: "false"
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  // 1. Stay Informed 2027 Form
  const alertForm = document.getElementById("alertForm");
  const alertFeedback = document.getElementById("alertFeedback");
  const alertSubmitBtn = document.getElementById("alertSubmitBtn");

  alertForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const ex = (window.I18N_EXTRA && window.I18N_EXTRA[currentLang]) || window.I18N_EXTRA.es;
    const name = document.getElementById("aName").value.trim();
    const email = document.getElementById("aEmail").value.trim();
    const voice = document.getElementById("aVoice").value.trim() || "No indicado";
    const country = document.getElementById("aCountry").value.trim() || "No indicado";
    const honey = alertForm.querySelector('input[name="_honey"]').value;
    if (honey) return;

    alertSubmitBtn.disabled = true;
    alertSubmitBtn.textContent = ex.alert.sending;
    alertFeedback.className = "alert-feedback";
    alertFeedback.textContent = "";

    try {
      await sendViaFormSubmit({
        _subject: `[ALERTA NUEVO REGISTRO 2027] ${name} solicita aviso de inscripciones`,
        _replyto: email,
        "Tipo de registro": "MANTENTE INFORMADO — Solicitud de aviso apertura X Edición 2027",
        "Nombre completo": name,
        "Correo electrónico": email,
        "Cuerda / Perfil": voice,
        "País": country,
        "Idioma del visitante": currentLang.toUpperCase(),
        "Fecha y hora": new Date().toLocaleString("es-ES")
      });
      alertFeedback.className = "alert-feedback is-ok";
      alertFeedback.textContent = ex.alert.ok;
      alertForm.reset();
    } catch {
      alertFeedback.className = "alert-feedback is-err";
      alertFeedback.textContent = ex.alert.err;
    } finally {
      alertSubmitBtn.disabled = false;
      alertSubmitBtn.textContent = ex.alert.btn;
    }
  });

  // 2. Contact Form (also sends via FormSubmit with full transcription + copy button)
  function composeInquiry() {
    const name = document.getElementById("cName").value.trim() || "-";
    const email = document.getElementById("cEmail").value.trim() || "-";
    const topic = document.getElementById("cTopic").value;
    const msg = document.getElementById("cMsg").value.trim() || "-";
    return {
      name, email, topic, msg,
      subject: `[ALERTA CONSULTA WEB 2027] ${topic} — ${name}`,
      body: `Nombre: ${name}\nEmail: ${email}\nMotivo: ${topic}\nIdioma: ${currentLang.toUpperCase()}\n\nMensaje:\n${msg}`
    };
  }

  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");
  const contactSubmitBtn = document.getElementById("contactSubmitBtn");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const honeyEl = contactForm.querySelector('input[name="_honey"]');
    if (honeyEl && honeyEl.value) return;
    const ex = (window.I18N_EXTRA && window.I18N_EXTRA[currentLang]) || window.I18N_EXTRA.es;
    const inq = composeInquiry();

    contactSubmitBtn.disabled = true;
    contactSubmitBtn.textContent = ex.contactSending;
    contactFeedback.className = "alert-feedback";
    contactFeedback.textContent = "";

    try {
      await sendViaFormSubmit({
        _subject: inq.subject,
        _replyto: inq.email,
        "Tipo de registro": "CONSULTA / CONTACTO WEB — X Edición 2027",
        "Nombre completo": inq.name,
        "Correo electrónico": inq.email,
        "Motivo": inq.topic,
        "Mensaje transcrito": inq.msg,
        "Idioma del visitante": currentLang.toUpperCase(),
        "Fecha y hora": new Date().toLocaleString("es-ES")
      });
      contactFeedback.className = "alert-feedback is-ok";
      contactFeedback.textContent = ex.contactSent;
      contactForm.reset();
    } catch {
      window.location.href = `mailto:concurscantpx@gmail.com?subject=${encodeURIComponent(inq.subject)}&body=${encodeURIComponent(inq.body)}`;
    } finally {
      contactSubmitBtn.disabled = false;
      contactSubmitBtn.textContent = DICT[currentLang].contact.fSubmit;
    }
  });

  document.getElementById("contactCopyBtn").addEventListener("click", async () => {
    const { subject, body } = composeInquiry();
    const full = `${subject}\n\n${body}`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(full);
      } else {
        const ta = document.createElement("textarea");
        ta.value = full;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      contactFeedback.className = "alert-feedback is-ok";
      contactFeedback.textContent = DICT[currentLang].contact.copied;
    } catch {
      contactFeedback.className = "alert-feedback is-ok";
      contactFeedback.textContent = "concurscantpx@gmail.com";
    }
  });

  // Show floating pill cleanly after scrolling past hero (avoids crowding mobile countdown)
  const floatingPill = document.getElementById("floatingAlertPill");
  const heroSection = document.getElementById("inicio");
  if (floatingPill && heroSection && "IntersectionObserver" in window) {
    floatingPill.classList.add("is-hidden");
    const heroObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        floatingPill.classList.toggle("is-hidden", entry.isIntersecting);
      });
    }, { threshold: 0.25 });
    heroObs.observe(heroSection);
  }

  // Boot
  setLanguage(currentLang, false);
})();
