(function () {
  "use strict";

  const CFG = window.WEDDING_CONFIG || {};
  const couple = CFG.couple || {};
  const groomName = couple.groomFirstName || "Đức Phương";
  const brideName = couple.brideFirstName || "Khánh Huyền";
  const coupleNames = `${groomName} & ${brideName}`;
  const fallbackWeddingDateISO = "2027-01-17T11:30:00+07:00";
  const configuredWeddingDate = new Date(CFG.schedule?.weddingDateISO || fallbackWeddingDateISO);
  const weddingDate = Number.isNaN(configuredWeddingDate.getTime())
    ? new Date(fallbackWeddingDateISO)
    : configuredWeddingDate;
  const weddingDateInVietnam = new Date(weddingDate.getTime() + 7 * 60 * 60 * 1000);
  const weddingYear = weddingDateInVietnam.getUTCFullYear();
  const weddingMonthNumber = weddingDateInVietnam.getUTCMonth() + 1;
  const weddingDayNumber = weddingDateInVietnam.getUTCDate();
  const pad2 = (value) => String(value).padStart(2, "0");
  const weddingDateShort = `${pad2(weddingDayNumber)}.${pad2(weddingMonthNumber)}.${weddingYear}`;
  const weddingDateSlash = `${pad2(weddingDayNumber)}/${pad2(weddingMonthNumber)}/${weddingYear}`;
  const weddingWeekday = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
    timeZone: "Asia/Ho_Chi_Minh",
  })
    .format(weddingDate)
    .toLocaleUpperCase("vi-VN");
  const weddingWeekdayTitle = weddingWeekday.charAt(0) + weddingWeekday.slice(1).toLocaleLowerCase("vi-VN");
  const weddingDateLong = `${weddingWeekday} · NGÀY ${pad2(weddingDayNumber)} THÁNG ${pad2(weddingMonthNumber)} NĂM ${weddingYear}`;
  const weddingLunarDate = CFG.schedule?.lunarDate || "";

  function parseClockPart(value, fallback, maximum) {
    const numeric = Number(value);
    return Number.isInteger(numeric) && numeric >= 0 && numeric <= maximum ? numeric : fallback;
  }

  function formatDateOnly(isoDate) {
    const match = String(isoDate || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return match ? `${match[3]}.${match[2]}.${match[1]}` : "";
  }

  function formatDateLongOnly(isoDate) {
    const match = String(isoDate || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return match ? `${match[3]} tháng ${match[2]} năm ${match[1]}` : "";
  }

  const defaultPartyHour = parseClockPart(CFG.schedule?.partyHour, 11, 23);
  const defaultPartyMinute = parseClockPart(CFG.schedule?.partyMinute, 30, 59);

  // =========================================================
  // 1. PERSONALIZE FROM URL PARAMS (?guest=..., ?h=..., ?m=...)
  // =========================================================
  const params = new URLSearchParams(window.location.search);
  const rawGuest =
    params.get("guest") || params.get("to") || params.get("khach") || params.get("name") || "";
  const guestName = rawGuest.trim() ? rawGuest.trim().slice(0, 80) : "Quý Khách & Gia Đình";

  const customHour = pad2(parseClockPart(params.get("h") || defaultPartyHour, defaultPartyHour, 23));
  const customMinute = pad2(parseClockPart(params.get("m") || defaultPartyMinute, defaultPartyMinute, 59));
  const skipEnvelope = params.get("open") === "1";

  document.querySelectorAll("[data-guest-name]").forEach((el) => {
    el.textContent = guestName;
  });

  const guestNameInput = document.getElementById("guestNameInput");
  if (guestNameInput && rawGuest.trim()) {
    guestNameInput.value = guestName;
  }

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined && val !== null) el.textContent = val;
  };

  setText("blessingQuoteText", CFG.quote?.text);
  setText("blessingQuoteSource", CFG.quote?.source);
  setText("coverGroomName", groomName);
  setText("coverBrideName", brideName);
  setText("heroGroomName", groomName);
  setText("heroBrideName", brideName);
  setText("formalGroomName", groomName);
  setText("formalBrideName", brideName);
  setText("groomSaintName", couple.groomSaintName);
  setText("brideSaintName", couple.brideSaintName);
  setText("groomSurname", couple.groomFamilyName?.toLocaleUpperCase("vi-VN"));
  setText("brideSurname", couple.brideFamilyName?.toLocaleUpperCase("vi-VN"));
  setText("groomRole", couple.groomRole);
  setText("brideRole", couple.brideRole);
  setText("storyDescription", `Bốn dấu mốc ngọt ngào đưa ${groomName} & ${brideName} đến ngày chung đôi`);
  setText("footerGroomName", groomName);
  setText("footerBrideName", brideName);

  const pageTitle = `Thiệp cưới online · ${coupleNames} · ${weddingDateShort}`;
  document.title = pageTitle;
  const pageDescription = `Trân trọng kính mời bạn đến dự buổi tiệc chung vui Lễ Tân Hôn của ${coupleNames} vào ${weddingWeekdayTitle}, ngày ${weddingDateSlash} tại ${CFG.venue?.name || "địa điểm tổ chức"}.`;
  const pageDescriptionMeta = document.getElementById("pageDescription");
  const ogTitleMeta = document.getElementById("ogTitle");
  const ogDescriptionMeta = document.getElementById("ogDescription");
  if (pageDescriptionMeta) pageDescriptionMeta.content = pageDescription;
  if (ogTitleMeta) ogTitleMeta.content = `Thiệp cưới · ${coupleNames} (${weddingDateShort})`;
  if (ogDescriptionMeta) ogDescriptionMeta.content = pageDescription;

  setText("groomFather", CFG.families?.groom?.father);
  setText("groomMother", CFG.families?.groom?.mother);
  setText("groomAddress", CFG.families?.groom?.address);
  setText("brideFather", CFG.families?.bride?.father);
  setText("brideMother", CFG.families?.bride?.mother);
  setText("brideAddress", CFG.families?.bride?.address);

  setText("envelopeDay", pad2(weddingDayNumber));
  setText("envelopeMonth", pad2(weddingMonthNumber));
  setText("envelopeYear", String(weddingYear).slice(-2));
  setText("peekDay", pad2(weddingDayNumber));
  setText("peekMonth", pad2(weddingMonthNumber));
  setText("peekYear", String(weddingYear));
  const envelopeDateLabel = document.getElementById("envelopeDateLabel");
  if (envelopeDateLabel) {
    envelopeDateLabel.setAttribute(
      "aria-label",
      `Ngày ${pad2(weddingDayNumber)} tháng ${pad2(weddingMonthNumber)} năm ${weddingYear}`
    );
  }
  setText("heroWeekday", weddingWeekday);
  setText("heroDay", pad2(weddingDayNumber));
  setText("heroMonth", pad2(weddingMonthNumber));
  setText("heroYear", String(weddingYear));
  const heroDateMedallion = document.getElementById("heroDateMedallion");
  if (heroDateMedallion) {
    heroDateMedallion.setAttribute(
      "aria-label",
      `${weddingWeekdayTitle} ${pad2(weddingDayNumber)} tháng ${pad2(weddingMonthNumber)} năm ${weddingYear}`
    );
  }
  setText("heroDateFull", weddingDateLong);
  setText("heroLunar", weddingLunarDate ? `(${weddingLunarDate})` : "");
  setText("announcementWeekday", weddingWeekday);
  setText("announcementDay", pad2(weddingDayNumber));
  setText("announcementMonth", pad2(weddingMonthNumber));
  setText("announcementYear", String(weddingYear));
  setText("ceremonyDate", weddingDateLong);
  setText("ceremonyLunar", weddingLunarDate ? `(${weddingLunarDate})` : "");
  setText("partyDate", weddingDateShort);
  setText("partyLunar", weddingLunarDate ? `(${weddingLunarDate})` : "");
  setText("partyWeekday", weddingWeekday);
  setText("calendarMonthName", `Tháng ${pad2(weddingMonthNumber)}`);
  setText("calendarYear", String(weddingYear));
  setText("calendarCaption", `${weddingWeekdayTitle}, ${weddingDateSlash}${weddingLunarDate ? ` · Ngày ${weddingLunarDate.replace(/^Nhằm ngày\s*/i, "")}` : ""}`);
  const calendarDays = document.getElementById("weddingCalendarDays");
  if (calendarDays) {
    calendarDays.setAttribute(
      "aria-label",
      `Lịch tháng ${weddingMonthNumber} năm ${weddingYear}, ngày cưới là ${weddingWeekdayTitle} ngày ${weddingDayNumber}`
    );
  }

  setText("ceremonyTimeDisplay", CFG.schedule?.ceremonyTime || "09 giờ 00 phút");
  setText("partyHourDisplay", customHour);
  setText("partyMinuteDisplay", customMinute);
  setText("heroVenueShort", [CFG.venue?.name, CFG.venue?.subName, CFG.venue?.addressLine2]
    .filter(Boolean)
    .map((part) => part.replace(/^(tỉnh|thành phố)\s+/i, "").toLocaleUpperCase("vi-VN"))
    .join(" · "));
  setText("venueName", CFG.venue?.name?.toLocaleUpperCase("vi-VN"));
  setText("venueSubName", CFG.venue?.subName?.toLocaleUpperCase("vi-VN"));
  setText("venueAddressLine1", CFG.venue?.addressLine1?.toLocaleUpperCase("vi-VN"));
  setText("venueAddressLine2", CFG.venue?.addressLine2?.toLocaleUpperCase("vi-VN"));
  const churchCeremony = CFG.schedule?.churchCeremony || {};
  const churchDate = formatDateOnly(churchCeremony.dateISO);
  const churchDateLong = formatDateLongOnly(churchCeremony.dateISO);
  setText("churchTitle", churchCeremony.title);
  setText(
    "churchDetail",
    `${churchCeremony.location ? `Tại: ${churchCeremony.location}` : ""}${churchDateLong ? ` · Ngày ${churchDateLong}` : ""}`
  );
  setText("churchTimelineDetail", churchCeremony.location ? `Đã cử hành tại ${churchCeremony.location}` : "");
  setText("churchTimelineDate", churchDate);
  setText("tlCeremonyLocation", CFG.schedule?.ceremonyLocation);
  const engagementDate = formatDateOnly(CFG.schedule?.engagementDateISO);
  if (engagementDate) {
    setText("tlEngagementTime", `${CFG.schedule?.engagementTime || "09:00"} · ${engagementDate}`);
  }
  setText("tlEngagementLocation", CFG.schedule?.engagementLocation);
  setText(
    "tlCeremonyTime",
    `${(CFG.schedule?.ceremonyTime || "09:00")
      .replace(/\s*giờ\s*/i, ":")
      .replace(/\s*phút/i, "")} · ${weddingDateShort}`
  );
  setText("tlPartyTime", `${customHour}:${customMinute} · ${weddingDateShort}`);
  const venueFooter = [CFG.venue?.name, CFG.venue?.addressLine2]
    .filter(Boolean)
    .map((part) => part.replace(/^(tỉnh|thành phố)\s+/i, "").toLocaleUpperCase("vi-VN"))
    .join(" · ");
  setText("footerDate", `${pad2(weddingDayNumber)} · ${pad2(weddingMonthNumber)} · ${weddingYear}${venueFooter ? ` · ${venueFooter}` : ""}`);

  const openMapsBtn = document.getElementById("openMapsBtn");
  if (openMapsBtn && CFG.venue?.mapsUrl) openMapsBtn.href = CFG.venue.mapsUrl;
  const mapIframe = document.getElementById("googleMapIframe");
  if (mapIframe && CFG.venue?.mapsEmbedUrl) mapIframe.src = CFG.venue.mapsEmbedUrl;

  // Render Our Story chapters
  const storyGrid = document.getElementById("storyGrid");
  if (storyGrid && Array.isArray(CFG.story)) {
    const frag = document.createDocumentFragment();
    CFG.story.forEach((ch, idx) => {
      const card = document.createElement("article");
      card.className = "story-card reveal" + (idx >= 2 ? " is-milestone" : "");

      const num = document.createElement("span");
      num.className = "story-step-bg";
      num.setAttribute("aria-hidden", "true");
      num.textContent = ch.step || `0${idx + 1}`;

      const pill = document.createElement("span");
      pill.className = "story-date-pill";
      pill.textContent = ch.date || "";

      const title = document.createElement("h3");
      title.className = "story-title";
      title.textContent = ch.title || "";

      const desc = document.createElement("p");
      desc.className = "story-desc";
      desc.textContent = ch.desc || "";

      card.append(num, pill, title, desc);
      frag.appendChild(card);
    });
    storyGrid.appendChild(frag);
  }

  // Render Dress Code Swatches
  setText("dressCodeNote", CFG.dressCode?.note);
  const swatchesRow = document.getElementById("dressCodeSwatches");
  if (swatchesRow && Array.isArray(CFG.dressCode?.colors)) {
    const frag = document.createDocumentFragment();
    CFG.dressCode.colors.forEach((sw) => {
      const item = document.createElement("div");
      item.className = "swatch-item";

      const dot = document.createElement("span");
      dot.className = "swatch-dot";
      dot.style.backgroundColor = sw.hex;
      if (sw.border) dot.style.setProperty("--swatch-border", sw.border);
      dot.setAttribute("title", sw.name);

      const lbl = document.createElement("span");
      lbl.className = "swatch-label";
      lbl.textContent = sw.name;

      item.append(dot, lbl);
      frag.appendChild(item);
    });
    swatchesRow.appendChild(frag);
  }

  // =========================================================
  // 2. TOAST HELPER
  // =========================================================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-shown");
    }, 3400);
  }

  // =========================================================
  // 3. MULTI-TRACK ROMANTIC AUDIO PLAYER (SMOOTH FADE)
  // =========================================================
  const bgMusic = document.getElementById("bgMusic");
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const musicNextBtn = document.getElementById("musicNextBtn");
  const musicStatusText = document.getElementById("musicStatusText");
  const musicTrackName = document.getElementById("musicTrackName");

  const playlist =
    Array.isArray(CFG.music?.tracks) && CFG.music.tracks.length > 0
      ? CFG.music.tracks
      : [{ src: CFG.music?.src || "assets/audio/wedding-theme.mp3", title: CFG.music?.title || "A Thousand Years · Piano & Cello" }];

  let trackIndex = 0;
  let isPlaying = false;
  let fadeInterval = null;

  function loadTrack(idx, autoPlay) {
    trackIndex = (idx + playlist.length) % playlist.length;
    const track = playlist[trackIndex];
    if (musicTrackName) musicTrackName.textContent = track.title;
    if (!bgMusic) return;
    const srcEl = bgMusic.querySelector("source");
    if (srcEl) {
      srcEl.src = track.src;
    } else {
      bgMusic.src = track.src;
    }
    if (autoPlay) {
      bgMusic.load();
      playMusic();
    }
  }

  loadTrack(0, false);

  function updateMusicUI(playing) {
    isPlaying = playing;
    if (!musicToggleBtn) return;
    musicToggleBtn.classList.toggle("is-playing", playing);
    musicToggleBtn.setAttribute("aria-pressed", String(playing));
    if (musicStatusText) {
      musicStatusText.textContent = playing ? "Đang phát" : "Bật nhạc";
    }
  }

  function fadeVolume(target, durationMs, onComplete) {
    if (!bgMusic) return;
    clearInterval(fadeInterval);
    const steps = 20;
    const stepTime = Math.max(18, durationMs / steps);
    const startVol = bgMusic.volume;
    const delta = (target - startVol) / steps;
    let currentStep = 0;

    fadeInterval = setInterval(() => {
      currentStep++;
      bgMusic.volume = Math.min(1, Math.max(0, startVol + delta * currentStep));
      if (currentStep >= steps) {
        clearInterval(fadeInterval);
        bgMusic.volume = target;
        if (onComplete) onComplete();
      }
    }, stepTime);
  }

  function playMusic() {
    if (!bgMusic) return;
    const targetVol = CFG.music?.volume ?? 0.65;
    bgMusic.volume = 0.04;
    const p = bgMusic.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        updateMusicUI(true);
        fadeVolume(targetVol, 1200);
      }).catch(() => {
        updateMusicUI(false);
      });
    } else {
      updateMusicUI(true);
      fadeVolume(targetVol, 1200);
    }
  }

  function pauseMusic() {
    if (!bgMusic) return;
    fadeVolume(0, 380, () => {
      bgMusic.pause();
      updateMusicUI(false);
    });
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener("click", () => {
      if (isPlaying) {
        pauseMusic();
        showToast("Đã tạm dừng nhạc nền");
      } else {
        playMusic();
        showToast(`Đang phát: ${playlist[trackIndex].title}`);
      }
    });
  }

  if (musicNextBtn) {
    if (playlist.length <= 1) {
      musicNextBtn.style.display = "none";
    } else {
      musicNextBtn.addEventListener("click", () => {
        loadTrack(trackIndex + 1, true);
        showToast(`Chuyển sang: ${playlist[trackIndex].title}`);
      });
    }
  }

  // =========================================================
  // 4. PETALS & CELEBRATION BURST CANVAS
  // =========================================================
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.getElementById("petalsCanvas");
  let triggerCelebrationBurst = () => {};

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener(
      "resize",
      () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      },
      { passive: true }
    );

    const colors = [
      "rgba(232, 189, 88, 0.42)",
      "rgba(244, 214, 134, 0.36)",
      "rgba(204, 120, 128, 0.25)",
      "rgba(155, 169, 130, 0.26)",
    ];
    const petalCount = width < 640 ? 10 : 18;
    const petals = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 4 + Math.random() * 5,
      vy: 0.32 + Math.random() * 0.48,
      vx: -0.2 + Math.random() * 0.4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.016,
      swayOffset: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const burstParticles = [];
    triggerCelebrationBurst = (originX, originY, count = 28) => {
      const cx = originX ?? width * 0.5;
      const cy = originY ?? height * 0.52;
      const burstColors = ["#E4B84D", "#C4964C", "#D47A80", "#F3D792", "#9E2B32"];
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 2.2 + Math.random() * 4.5;
        burstParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 1.8,
          r: 3.5 + Math.random() * 4.2,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.14,
          life: 1.0,
          decay: 0.012 + Math.random() * 0.01,
          color: burstColors[Math.floor(Math.random() * burstColors.length)],
        });
      }
    };

    function drawPetals(time) {
      ctx.clearRect(0, 0, width, height);

      for (const p of petals) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(time * 0.0008 + p.swayOffset) * 0.32;
        p.angle += p.spin;
        if (p.y > height + 20) {
          p.y = -18;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -18;
        if (p.x < -20) p.x = width + 18;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const b = burstParticles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.085;
        b.vx *= 0.985;
        b.angle += b.spin;
        b.life -= b.decay;
        if (b.life <= 0) {
          burstParticles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, b.life);
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, b.r, b.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      requestAnimationFrame(drawPetals);
    }
    requestAnimationFrame(drawPetals);
  }

  // =========================================================
  // 5. SAFE PROGRESSIVE SCROLL REVEAL (ZERO BLANK SECTIONS!)
  // =========================================================
  const revealEls = Array.from(document.querySelectorAll(".reveal"));

  function sweepVisibleReveals() {
    const vh = window.innerHeight || 900;
    for (const el of revealEls) {
      if (el.classList.contains("is-revealed")) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 120) {
        el.classList.add("is-revealed");
      }
    }
  }

  if (!prefersReducedMotion && !skipEnvelope) {
    document.documentElement.classList.add("js-reveal-ready");
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.classList.add("will-reveal");
      } else {
        el.classList.add("is-revealed");
      }
    });

    if ("IntersectionObserver" in window) {
      const revObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              revObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
      );
      revealEls.forEach((el) => revObs.observe(el));
    }
  } else {
    revealEls.forEach((el) => el.classList.add("is-revealed"));
  }

  window.addEventListener("hashchange", () => setTimeout(sweepVisibleReveals, 80));

  // =========================================================
  // 6. CINEMATIC 3D OPENING ENVELOPE CURTAIN
  // =========================================================
  const envelopeOverlay = document.getElementById("envelopeOverlay");
  const openInvitationBtn = document.getElementById("openInvitationBtn");
  const weddingPage = document.getElementById("weddingPage");
  const floatingNav = document.getElementById("floatingNav");
  const musicWidget = document.getElementById("musicWidget");

  function setPageInert(isInert) {
    [weddingPage, floatingNav, musicWidget].forEach((element) => {
      if (element) element.inert = isInert;
    });
  }

  function openEnvelope(autoStartAudio = true) {
    if (!envelopeOverlay || envelopeOverlay.classList.contains("is-opening")) return;
    envelopeOverlay.classList.add("is-opening");
    document.body.classList.remove("envelope-locked");

    if (autoStartAudio) {
      playMusic();
    }

    if (!prefersReducedMotion) {
      setTimeout(() => {
        triggerCelebrationBurst(window.innerWidth * 0.5, window.innerHeight * 0.45, 32);
        sweepVisibleReveals();
      }, 300);
    }

    setTimeout(() => {
      envelopeOverlay.classList.add("is-opened");
      envelopeOverlay.setAttribute("aria-hidden", "true");
      envelopeOverlay.inert = true;
      setPageInert(false);
      if (!activeModal) document.getElementById("heroNames")?.focus({ preventScroll: true });
      sweepVisibleReveals();
    }, prefersReducedMotion ? 0 : 1150);
  }

  if (skipEnvelope && envelopeOverlay) {
    envelopeOverlay.classList.add("is-opened");
    envelopeOverlay.setAttribute("aria-hidden", "true");
    envelopeOverlay.inert = true;
    setPageInert(false);
    document.body.classList.remove("envelope-locked");
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "instant", block: "start" });
          sweepVisibleReveals();
        }, 50);
      }
    }
  } else if (openInvitationBtn) {
    openInvitationBtn.addEventListener("click", () => openEnvelope(true));
  }

  // =========================================================
  // 7. LIVE COUNTDOWN TIMER & CALENDAR EXPORTS
  // =========================================================
  const partyHourNumber = Number(customHour);
  const partyMinuteNumber = Number(customMinute);
  const targetTimestamp = Date.UTC(
    weddingYear,
    weddingMonthNumber - 1,
    weddingDayNumber,
    partyHourNumber - 7,
    partyMinuteNumber,
    0
  );

  function updateCountdown() {
    const remaining = targetTimestamp - Date.now();
    const diff = Math.max(0, remaining);
    const countdownGrid = document.getElementById("countdownGrid");
    const countdownStatus = document.getElementById("countdownStatus");
    if (countdownGrid) countdownGrid.hidden = remaining <= 0;
    if (countdownStatus) countdownStatus.hidden = remaining > 0;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    setText("cdDays", String(days).padStart(2, "0"));
    setText("cdHours", String(hours).padStart(2, "0"));
    setText("cdMinutes", String(minutes).padStart(2, "0"));
    setText("cdSeconds", String(seconds).padStart(2, "0"));
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  const googleCalLink = document.getElementById("googleCalLink");
  const eventTitle = `Lễ Tân Hôn · ${coupleNames}`;
  const eventLocation = [CFG.venue?.name, CFG.venue?.subName, CFG.venue?.addressLine1, CFG.venue?.addressLine2]
    .filter(Boolean)
    .join(", ");
  const eventDesc = `Trân trọng kính mời bạn đến dự buổi tiệc chung vui Lễ Tân Hôn của ${coupleNames}${weddingLunarDate ? ` (${weddingLunarDate.toLocaleLowerCase("vi-VN")})` : ""}.`;

  const startUtc = new Date(targetTimestamp);
  const endUtc = new Date(startUtc.getTime() + 3 * 60 * 60 * 1000);
  const fmtICS = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const escapeIcsText = (value) => String(value).replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");

  if (googleCalLink) {
    const gUrl = new URL("https://calendar.google.com/calendar/render");
    gUrl.searchParams.set("action", "TEMPLATE");
    gUrl.searchParams.set("text", eventTitle);
    gUrl.searchParams.set("dates", `${fmtICS(startUtc)}/${fmtICS(endUtc)}`);
    gUrl.searchParams.set("details", eventDesc);
    gUrl.searchParams.set("location", eventLocation);
    googleCalLink.href = gUrl.toString();
  }

  const downloadIcsBtn = document.getElementById("downloadIcsBtn");
  if (downloadIcsBtn) {
    downloadIcsBtn.addEventListener("click", () => {
      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Thiep Cuoi Online//VI",
        "BEGIN:VEVENT",
        `DTSTAMP:${fmtICS(new Date())}`,
        `UID:wedding-${weddingYear}${pad2(weddingMonthNumber)}${pad2(weddingDayNumber)}@thiep-cuoi.local`,
        `DTSTART:${fmtICS(startUtc)}`,
        `DTEND:${fmtICS(endUtc)}`,
        `SUMMARY:${escapeIcsText(eventTitle)}`,
        `DESCRIPTION:${escapeIcsText(eventDesc)}`,
        `LOCATION:${escapeIcsText(eventLocation)}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Le-Tan-Hon-${weddingDateShort.replace(/\./g, "")}.ics`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Đã tải tệp sự kiện lịch (.ics)!");
    });
  }

  // =========================================================
  // 8. WEDDING MONTH CALENDAR (MON-FIRST)
  // =========================================================
  const calContainer = document.getElementById("weddingCalendarDays");
  if (calContainer) {
    const firstDayIndex = (new Date(weddingYear, weddingMonthNumber - 1, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(weddingYear, weddingMonthNumber, 0).getDate();
    const frag = document.createDocumentFragment();
    for (let i = 0; i < firstDayIndex; i++) {
      const empty = document.createElement("span");
      empty.className = "cal-day is-empty";
      empty.setAttribute("aria-hidden", "true");
      frag.appendChild(empty);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const cell = document.createElement("span");
      const dow = new Date(weddingYear, weddingMonthNumber - 1, d).getDay();
      cell.className = "cal-day";
      if (dow === 0) cell.classList.add("is-sunday");
      if (d === weddingDayNumber) {
        cell.classList.add("is-wedding-day");
        cell.setAttribute("aria-current", "date");
        cell.setAttribute("title", `Ngày cưới · ${weddingDateSlash}`);
      }
      cell.textContent = String(d);
      frag.appendChild(cell);
    }
    calContainer.appendChild(frag);
  }

  // =========================================================
  // 9. SCROLL PROGRESS BAR & FLOATING NAV
  // =========================================================
  const scrollProgress = document.getElementById("scrollProgress");
  const navLinks = document.querySelectorAll(".floating-nav .nav-link");
  const trackedSections = ["hero", "story", "announcement", "invitation", "map", "album", "rsvp"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function handleScroll() {
    const y = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${Math.min(100, (y / docHeight) * 100)}%`;
    }
    if (floatingNav) {
      floatingNav.classList.toggle("is-visible", y > 240);
    }
    let currentId = "hero";
    for (const sec of trackedSections) {
      if (sec.offsetTop - 180 <= y) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isCurrent);
      if (isCurrent) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    sweepVisibleReveals();
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // =========================================================
  // 10. MODALS: LIGHTBOX (PREV/NEXT), GIFT BOX, LINK GENERATOR
  // =========================================================
  let activeModal = null;
  let modalReturnFocus = null;

  function openModal(modalEl) {
    if (!modalEl) return;
    activeModal = modalEl;
    modalReturnFocus = document.activeElement;
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    modalEl.querySelector(".modal-close-btn")?.focus({ preventScroll: true });
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
    const shouldRestoreFocus = activeModal === modalEl;
    if (shouldRestoreFocus) activeModal = null;
    if (!document.body.classList.contains("envelope-locked")) {
      document.body.style.overflow = "";
    }
    if (shouldRestoreFocus && modalReturnFocus instanceof HTMLElement && modalReturnFocus.isConnected) {
      modalReturnFocus.focus({ preventScroll: true });
    }
  }

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop || e.target.hasAttribute("data-close-modal")) {
        closeModal(backdrop);
      }
    });
  });

  // Wedding Photo Album & Lightbox
  const albumGrid = document.getElementById("albumGrid");
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxPrevBtn = document.getElementById("lightboxPrevBtn");
  const lightboxNextBtn = document.getElementById("lightboxNextBtn");
  const albumPhotos = Array.isArray(CFG.album) ? CFG.album : [];
  let currentPhotoIdx = 0;

  function showLightboxAt(index) {
    if (albumPhotos.length === 0) return;
    currentPhotoIdx = (index + albumPhotos.length) % albumPhotos.length;
    const photo = albumPhotos[currentPhotoIdx];
    if (lightboxImg) {
      lightboxImg.src = photo.src;
      lightboxImg.alt = photo.caption || "Ảnh cưới Đức Phương & Khánh Huyền";
    }
    if (lightboxCaption) lightboxCaption.textContent = photo.caption || "";
    if (lightboxCounter) lightboxCounter.textContent = `${currentPhotoIdx + 1} / ${albumPhotos.length}`;
  }

  if (albumGrid && albumPhotos.length > 0) {
    const frag = document.createDocumentFragment();
    albumPhotos.forEach((photo, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "album-photo-card";
      btn.setAttribute("aria-label", `Xem ảnh cưới ${idx + 1}: ${photo.caption || ""}`);

      const wrap = document.createElement("div");
      wrap.className = "album-img-wrap";

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption || `Ảnh cưới ${idx + 1}`;
      img.loading = "lazy";

      const overlay = document.createElement("span");
      overlay.className = "album-caption-overlay";
      overlay.textContent = photo.caption || "";

      wrap.append(img, overlay);
      btn.appendChild(wrap);
      btn.addEventListener("click", () => {
        showLightboxAt(idx);
        openModal(lightboxModal);
      });
      frag.appendChild(btn);
    });
    albumGrid.appendChild(frag);
  }

  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener("click", () => showLightboxAt(currentPhotoIdx - 1));
  if (lightboxNextBtn) lightboxNextBtn.addEventListener("click", () => showLightboxAt(currentPhotoIdx + 1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (activeModal) closeModal(activeModal);
    } else if (lightboxModal && !lightboxModal.hidden) {
      if (e.key === "ArrowLeft") showLightboxAt(currentPhotoIdx - 1);
      if (e.key === "ArrowRight") showLightboxAt(currentPhotoIdx + 1);
    }

    if (e.key === "Tab" && activeModal) {
      const focusable = Array.from(
        activeModal.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => !element.hidden && element.getClientRects().length > 0);
      if (focusable.length === 0) {
        e.preventDefault();
        activeModal.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !activeModal.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !activeModal.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Gift Box Modal
  const openGiftModalBtn = document.getElementById("openGiftModalBtn");
  const giftModal = document.getElementById("giftModal");
  const giftModalNote = document.getElementById("giftModalNote");
  const giftAccountsGrid = document.getElementById("giftAccountsGrid");

  if (CFG.giftBox && !CFG.giftBox.enabled && openGiftModalBtn) {
    openGiftModalBtn.style.display = "none";
  } else if (giftModal && giftAccountsGrid && CFG.giftBox) {
    if (giftModalNote) giftModalNote.textContent = CFG.giftBox.note || "";
    [CFG.giftBox.groomBank, CFG.giftBox.brideBank].filter(Boolean).forEach((acc) => {
      const card = document.createElement("div");
      card.className = "gift-account-card";
      card.innerHTML = `
        <h4></h4>
        <div class="gift-qr-wrap" hidden><img src="" alt="" loading="lazy" /></div>
        <p class="gift-bank-name"></p>
        <p class="gift-holder"></p>
        <p class="gift-number"></p>
        <button type="button" class="btn btn-soft btn-full copy-acc-btn">Sao chép STK</button>
      `;
      card.querySelector("h4").textContent = acc.label || "";
      if (acc.qrImage) {
        const qrWrap = card.querySelector(".gift-qr-wrap");
        const qrImg = qrWrap.querySelector("img");
        qrImg.src = acc.qrImage;
        qrImg.alt = `Mã QR ${acc.label || ""} - ${acc.accountHolder || ""}`.trim();
        qrWrap.hidden = false;
      }
      card.querySelector(".gift-bank-name").textContent = acc.bankName || "";
      card.querySelector(".gift-holder").textContent = acc.accountHolder || "";
      card.querySelector(".gift-number").textContent = acc.accountNumber || "";
      card.querySelector(".copy-acc-btn").addEventListener("click", () => {
        copyToClipboard((acc.accountNumber || "").replace(/\s+/g, ""), "Đã sao chép số tài khoản!");
      });
      giftAccountsGrid.appendChild(card);
    });
    if (openGiftModalBtn) openGiftModalBtn.addEventListener("click", () => openModal(giftModal));
  }

  // Personalized Link Generator Modal
  const linkGenModal = document.getElementById("linkGenModal");
  const openLinkGenBtn = document.getElementById("openLinkGenBtn");
  const genGuestInput = document.getElementById("genGuestInput");
  const genHourInput = document.getElementById("genHourInput");
  const genMinuteInput = document.getElementById("genMinuteInput");
  const generatedUrlOutput = document.getElementById("generatedUrlOutput");
  const copyGenUrlBtn = document.getElementById("copyGenUrlBtn");

  // Ẩn nút "Tạo link mời cá nhân hóa" khi đường dẫn đã có tham số ?guest=<tên>
  if (rawGuest.trim() && openLinkGenBtn) {
    const footerTools = openLinkGenBtn.closest(".footer-tools");
    if (footerTools) {
      footerTools.hidden = true;
      footerTools.style.display = "none";
    } else {
      openLinkGenBtn.hidden = true;
      openLinkGenBtn.style.display = "none";
    }
  }

  function refreshGeneratedLink() {
    if (!generatedUrlOutput) return;
    const base =
      window.location.origin === "null"
        ? window.location.href.split("?")[0]
        : `${window.location.origin}${window.location.pathname}`;
    const q = new URLSearchParams();
    const gVal = (genGuestInput?.value || "").trim();
    const hVal = (genHourInput?.value || "").trim();
    const mVal = (genMinuteInput?.value || "").trim();
    if (gVal) q.set("guest", gVal);
    const hour = hVal ? parseClockPart(hVal, -1, 23) : -1;
    const minute = mVal ? parseClockPart(mVal, -1, 59) : -1;
    if (hour >= 0) q.set("h", pad2(hour));
    if (minute >= 0) q.set("m", pad2(minute));
    const qs = q.toString();
    generatedUrlOutput.value = qs ? `${base}?${qs}` : base;
  }

  if (openLinkGenBtn && linkGenModal) {
    openLinkGenBtn.addEventListener("click", () => {
      refreshGeneratedLink();
      openModal(linkGenModal);
      if (genGuestInput) genGuestInput.focus();
    });
    [genGuestInput, genHourInput, genMinuteInput].forEach((inp) => {
      if (inp) inp.addEventListener("input", refreshGeneratedLink);
    });
    if (copyGenUrlBtn) {
      copyGenUrlBtn.addEventListener("click", () => {
        copyToClipboard(generatedUrlOutput.value, "Đã sao chép link thiệp mời cá nhân hóa!");
      });
    }
  }

  if (params.get("admin") === "1" && linkGenModal) {
    openEnvelope(false);
    refreshGeneratedLink();
    openModal(linkGenModal);
  }

  function copyToClipboard(text, successMsg) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast("Không thể sao chép tự động, vui lòng bôi đen để sao chép.");
    }
    document.body.removeChild(ta);
  }

  // =========================================================
  // 11. RSVP & GUESTBOOK + CELEBRATION BURST
  // =========================================================
  const STORAGE_KEY = "wedding_wishes_ducphuong_khanhhuyen_v1";
  const rsvpForm = document.getElementById("rsvpForm");
  const wishesList = document.getElementById("wishesList");
  const wishCountBadge = document.getElementById("wishCountBadge");
  const wishTextarea = document.getElementById("wishTextarea");
  const rsvpStorageNote = document.getElementById("rsvpStorageNote");

  if (rsvpStorageNote) {
    rsvpStorageNote.textContent = CFG.rsvpEndpoint
      ? "Thông tin xác nhận sẽ được chuyển đến gia đình."
      : "Lời chúc hiện chỉ được lưu trên thiết bị này, chưa gửi đến gia đình.";
  }

  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {
      // ignore
    }
    return Array.isArray(CFG.initialWishes) ? [...CFG.initialWishes] : [];
  }

  function saveWishes(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
  }

  let wishes = loadWishes();

  function renderWishes() {
    if (!wishesList) return;
    wishesList.innerHTML = "";
    if (wishes.length === 0) {
      const emptyMessage = document.createElement("p");
      emptyMessage.className = "wishes-empty-state";
      emptyMessage.textContent = "Hãy là người đầu tiên gửi lời chúc.";
      wishesList.appendChild(emptyMessage);
      if (wishCountBadge) wishCountBadge.textContent = "Chưa có lời chúc";
      return;
    }
    const frag = document.createDocumentFragment();
    wishes.forEach((item) => {
      const card = document.createElement("article");
      card.className = "wish-item";

      const top = document.createElement("div");
      top.className = "wish-item-top";

      const author = document.createElement("span");
      author.className = "wish-author";
      author.textContent = item.name;

      const tag = document.createElement("span");
      tag.className = "wish-tag";
      tag.textContent = item.attendance || "Chúc phúc";

      top.append(author, tag);

      const body = document.createElement("p");
      body.className = "wish-body";
      body.textContent = item.message;

      const meta = document.createElement("p");
      meta.className = "wish-meta";
      meta.textContent = item.time || "Vừa xong";

      card.append(top, body, meta);
      frag.appendChild(card);
    });
    wishesList.appendChild(frag);
    if (wishCountBadge) wishCountBadge.textContent = `${wishes.length} lời chúc`;
  }

  renderWishes();

  document.querySelectorAll(".wish-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (wishTextarea) {
        wishTextarea.value = chip.getAttribute("data-wish") || "";
        wishTextarea.focus();
      }
    });
  });

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameVal = (document.getElementById("guestNameInput")?.value || "").trim();
      const attendanceVal = document.getElementById("attendanceSelect")?.value || "Sẽ tham dự";
      const countVal = document.getElementById("guestCountSelect")?.value || "1 người";
      const msgVal = (wishTextarea?.value || "").trim();

      if (!nameVal || !msgVal) {
        showToast("Vui lòng nhập tên của bạn và lời chúc nhé!");
        return;
      }

      const nowStr = new Date().toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });

      const entry = {
        name: nameVal,
        attendance: attendanceVal,
        count: countVal,
        message: msgVal,
        time: `${nowStr} · ${countVal}`,
      };

      wishes.unshift(entry);
      saveWishes(wishes);
      renderWishes();

      triggerCelebrationBurst(window.innerWidth * 0.5, window.innerHeight * 0.65, 32);

      let sentToEndpoint = false;
      if (CFG.rsvpEndpoint) {
        try {
          await fetch(CFG.rsvpEndpoint, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=UTF-8" },
            body: JSON.stringify(entry),
          });
          sentToEndpoint = true;
        } catch {
          // Local save already succeeded
        }
      }

      if (wishTextarea) wishTextarea.value = "";
      if (sentToEndpoint) {
        showToast("Cảm ơn bạn đã gửi lời chúc thật ngọt ngào!");
      } else if (CFG.rsvpEndpoint) {
        showToast("Lời chúc đã lưu trên thiết bị; chưa thể gửi về gia đình.");
      } else {
        showToast("Lời chúc đã lưu trên thiết bị này. Cảm ơn bạn!");
      }
    });
  }
})();
