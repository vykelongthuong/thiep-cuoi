(function () {
  "use strict";

  const CFG = window.WEDDING_CONFIG || {};

  // =========================================================
  // 1. PERSONALIZE FROM URL PARAMS (?guest=..., ?h=..., ?m=...)
  // =========================================================
  const params = new URLSearchParams(window.location.search);
  const rawGuest =
    params.get("guest") || params.get("to") || params.get("khach") || params.get("name") || "";
  const guestName = rawGuest.trim() ? rawGuest.trim().slice(0, 80) : "Quý Khách & Gia Đình";

  const customHour = (params.get("h") || CFG.schedule?.partyHour || "11").trim();
  const customMinute = (params.get("m") || CFG.schedule?.partyMinute || "00").trim();
  const skipEnvelope = params.get("open") === "1";

  document.querySelectorAll("[data-guest-name]").forEach((el) => {
    el.textContent = guestName;
  });

  // Pre-fill RSVP name if personalized
  const guestNameInput = document.getElementById("guestNameInput");
  if (guestNameInput && rawGuest.trim()) {
    guestNameInput.value = guestName;
  }

  // Apply schedule & venue config to DOM
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) el.textContent = val;
  };

  setText("groomFather", CFG.families?.groom?.father);
  setText("groomMother", CFG.families?.groom?.mother);
  setText("groomAddress", CFG.families?.groom?.address);
  setText("brideFather", CFG.families?.bride?.father);
  setText("brideMother", CFG.families?.bride?.mother);
  setText("brideAddress", CFG.families?.bride?.address);

  setText("ceremonyTimeDisplay", CFG.schedule?.ceremonyTime || "09 giờ 00 phút");
  setText("partyHourDisplay", customHour);
  setText("partyMinuteDisplay", customMinute);
  setText("tlCeremonyTime", `${(CFG.schedule?.ceremonyTime || "09:00").replace(/\s*giờ\s*/i, ":").replace(/\s*phút/i, "")} · 17.01.2027`);
  setText("tlPartyTime", `${customHour}:${customMinute} · 17.01.2027`);

  const openMapsBtn = document.getElementById("openMapsBtn");
  if (openMapsBtn && CFG.venue?.mapsUrl) {
    openMapsBtn.href = CFG.venue.mapsUrl;
  }
  const mapIframe = document.getElementById("googleMapIframe");
  if (mapIframe && CFG.venue?.mapsEmbedUrl) {
    mapIframe.src = CFG.venue.mapsEmbedUrl;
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
  // 3. BACKGROUND MUSIC CONTROLLER (SMOOTH FADE-IN/OUT)
  // =========================================================
  const bgMusic = document.getElementById("bgMusic");
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const musicStatusText = document.getElementById("musicStatusText");
  let isPlaying = false;
  let fadeInterval = null;

  if (bgMusic && CFG.music?.src) {
    const srcEl = bgMusic.querySelector("source");
    if (srcEl) {
      srcEl.src = CFG.music.src;
      bgMusic.load();
    }
  }

  function updateMusicUI(playing) {
    isPlaying = playing;
    if (!musicToggleBtn) return;
    musicToggleBtn.classList.toggle("is-playing", playing);
    musicToggleBtn.setAttribute("aria-pressed", String(playing));
    if (musicStatusText) {
      musicStatusText.textContent = playing ? "Đang phát nhạc" : "Bật nhạc";
    }
  }

  function fadeVolume(target, durationMs, onComplete) {
    if (!bgMusic) return;
    clearInterval(fadeInterval);
    const steps = 20;
    const stepTime = Math.max(20, durationMs / steps);
    const startVol = bgMusic.volume;
    const delta = (target - startVol) / steps;
    let currentStep = 0;

    fadeInterval = setInterval(() => {
      currentStep++;
      const nextVol = Math.min(1, Math.max(0, startVol + delta * currentStep));
      bgMusic.volume = nextVol;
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
    bgMusic.volume = 0.05;
    const promise = bgMusic.play();
    if (promise && typeof promise.then === "function") {
      promise
        .then(() => {
          updateMusicUI(true);
          fadeVolume(targetVol, 1200);
        })
        .catch(() => {
          updateMusicUI(false);
        });
    } else {
      updateMusicUI(true);
      fadeVolume(targetVol, 1200);
    }
  }

  function pauseMusic() {
    if (!bgMusic) return;
    fadeVolume(0, 420, () => {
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
        showToast(`Đang phát: ${CFG.music?.title || "Canon in D"}`);
      }
    });
  }

  // =========================================================
  // 4. INTERACTIVE OPENING ENVELOPE CURTAIN
  // =========================================================
  const envelopeOverlay = document.getElementById("envelopeOverlay");
  const openInvitationBtn = document.getElementById("openInvitationBtn");

  function openEnvelope(autoStartAudio = true) {
    if (!envelopeOverlay || envelopeOverlay.classList.contains("is-opening")) return;
    envelopeOverlay.classList.add("is-opening");
    document.body.classList.remove("envelope-locked");

    if (autoStartAudio) {
      playMusic();
    }

    setTimeout(() => {
      envelopeOverlay.classList.add("is-opened");
      envelopeOverlay.setAttribute("aria-hidden", "true");
    }, 820);
  }

  if (skipEnvelope && envelopeOverlay) {
    envelopeOverlay.classList.add("is-opened");
    envelopeOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("envelope-locked");
  } else if (openInvitationBtn) {
    openInvitationBtn.addEventListener("click", () => openEnvelope(true));
  }

  // =========================================================
  // 5. LIVE COUNTDOWN TIMER & CALENDAR EXPORTS
  // =========================================================
  const targetTimestamp = new Date(CFG.schedule?.weddingDateISO || "2027-01-17T11:00:00+07:00").getTime();

  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, targetTimestamp - now);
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

  // Build Google Calendar Link & .ics Download
  const googleCalLink = document.getElementById("googleCalLink");
  const eventTitle = "Lễ Tân Hôn · Đức Phương & Khánh Huyền";
  const eventLocation = "Roza Palace - Nhà Khách Thành Cổ, Số 01 đường Lý Thái Tổ, phường Quảng Trị, tỉnh Quảng Trị";
  const eventDesc = "Trân trọng kính mời bạn đến dự buổi tiệc chung vui Lễ Tân Hôn của Đức Phương & Khánh Huyền (nhằm ngày 10 tháng 12 năm Bính Ngọ).";

  // 2027-01-17 11:00 ICT (UTC+7) = 04:00Z -> 07:00Z
  const hNum = parseInt(customHour, 10) || 11;
  const mNum = parseInt(customMinute, 10) || 0;
  const startUtc = new Date(Date.UTC(2027, 0, 17, hNum - 7, mNum, 0));
  const endUtc = new Date(startUtc.getTime() + 3 * 60 * 60 * 1000);
  const fmtICS = (d) =>
    d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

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
        "PRODID:-//Thiep Cuoi Duc Phuong Khanh Huyen//VI",
        "BEGIN:VEVENT",
        `DTSTART:${fmtICS(startUtc)}`,
        `DTEND:${fmtICS(endUtc)}`,
        `SUMMARY:${eventTitle}`,
        `DESCRIPTION:${eventDesc}`,
        `LOCATION:${eventLocation}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Le-Tan-Hon-Duc-Phuong-Khanh-Huyen-17012027.ics";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Đã tải tệp sự kiện lịch (.ics)!");
    });
  }

  // =========================================================
  // 6. GENERATE JANUARY 2027 CALENDAR (MON-FIRST)
  // =========================================================
  const calContainer = document.getElementById("weddingCalendarDays");
  if (calContainer) {
    // Jan 1, 2027 -> getDay() is 5 (Friday). Monday-first index = (5 + 6) % 7 = 4 empty slots
    const firstDayIndex = (new Date(2027, 0, 1).getDay() + 6) % 7;
    const daysInJan = 31;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < firstDayIndex; i++) {
      const empty = document.createElement("span");
      empty.className = "cal-day is-empty";
      frag.appendChild(empty);
    }

    for (let d = 1; d <= daysInJan; d++) {
      const cell = document.createElement("span");
      const dow = new Date(2027, 0, d).getDay(); // 0 = Sunday
      cell.className = "cal-day";
      if (dow === 0) cell.classList.add("is-sunday");
      if (d === 17) {
        cell.classList.add("is-wedding-day");
        cell.setAttribute("title", "Ngày Cưới · 17/01/2027");
      }
      cell.textContent = String(d);
      frag.appendChild(cell);
    }
    calContainer.appendChild(frag);
  }

  // =========================================================
  // 7. SCROLL REVEAL & FLOATING NAV ACTIVE STATE
  // =========================================================
  const revealEls = document.querySelectorAll(".reveal");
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
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-revealed"));
  }

  const floatingNav = document.getElementById("floatingNav");
  const navLinks = document.querySelectorAll(".floating-nav .nav-link");
  const trackedSections = ["hero", "announcement", "invitation", "map", "rsvp"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (floatingNav) {
        floatingNav.classList.toggle("is-visible", y > 260);
      }
      let currentId = "hero";
      for (const sec of trackedSections) {
        if (sec.offsetTop - 160 <= y) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${currentId}`);
      });
    },
    { passive: true }
  );

  // =========================================================
  // 8. DELICATE FALLING WILDFLOWER PETALS CANVAS
  // =========================================================
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.getElementById("petalsCanvas");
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
      "rgba(244, 214, 134, 0.38)",
      "rgba(210, 140, 145, 0.24)",
      "rgba(155, 169, 130, 0.28)",
    ];
    const petalCount = width < 640 ? 12 : 20;
    const petals = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 4 + Math.random() * 5.5,
      vy: 0.35 + Math.random() * 0.55,
      vx: -0.25 + Math.random() * 0.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      swayOffset: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    function drawPetals(time) {
      ctx.clearRect(0, 0, width, height);
      for (const p of petals) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(time * 0.0008 + p.swayOffset) * 0.35;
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
      requestAnimationFrame(drawPetals);
    }
    requestAnimationFrame(drawPetals);
  }

  // =========================================================
  // 9. MODALS: LIGHTBOX, GIFT BOX, PERSONALIZED LINK GENERATOR
  // =========================================================
  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
    if (!document.body.classList.contains("envelope-locked")) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop || e.target.hasAttribute("data-close-modal")) {
        closeModal(backdrop);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop:not([hidden])").forEach(closeModal);
    }
  });

  // Lightbox
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (lightboxImg) {
        lightboxImg.src = btn.getAttribute("data-lightbox") || "";
        lightboxImg.alt = btn.getAttribute("data-caption") || "";
      }
      if (lightboxCaption) {
        lightboxCaption.textContent = btn.getAttribute("data-caption") || "";
      }
      openModal(lightboxModal);
    });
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
    const accounts = [CFG.giftBox.groomBank, CFG.giftBox.brideBank].filter(Boolean);
    accounts.forEach((acc) => {
      const card = document.createElement("div");
      card.className = "gift-account-card";
      card.innerHTML = `
        <h4></h4>
        <p class="gift-bank-name"></p>
        <p class="gift-holder"></p>
        <p class="gift-number"></p>
        <button type="button" class="btn btn-soft btn-full copy-acc-btn">Sao chép STK</button>
      `;
      card.querySelector("h4").textContent = acc.label || "";
      card.querySelector(".gift-bank-name").textContent = acc.bankName || "";
      card.querySelector(".gift-holder").textContent = acc.accountHolder || "";
      card.querySelector(".gift-number").textContent = acc.accountNumber || "";
      card.querySelector(".copy-acc-btn").addEventListener("click", () => {
        copyToClipboard((acc.accountNumber || "").replace(/\s+/g, ""), "Đã sao chép số tài khoản!");
      });
      giftAccountsGrid.appendChild(card);
    });

    if (openGiftModalBtn) {
      openGiftModalBtn.addEventListener("click", () => openModal(giftModal));
    }
  }

  // Personalized Link Generator Modal (for Couple)
  const linkGenModal = document.getElementById("linkGenModal");
  const openLinkGenBtn = document.getElementById("openLinkGenBtn");
  const genGuestInput = document.getElementById("genGuestInput");
  const genHourInput = document.getElementById("genHourInput");
  const genMinuteInput = document.getElementById("genMinuteInput");
  const generatedUrlOutput = document.getElementById("generatedUrlOutput");
  const copyGenUrlBtn = document.getElementById("copyGenUrlBtn");

  function refreshGeneratedLink() {
    if (!generatedUrlOutput) return;
    const base = window.location.origin === "null"
      ? window.location.href.split("?")[0]
      : `${window.location.origin}${window.location.pathname}`;
    const q = new URLSearchParams();
    const gVal = (genGuestInput?.value || "").trim();
    const hVal = (genHourInput?.value || "").trim();
    const mVal = (genMinuteInput?.value || "").trim();
    if (gVal) q.set("guest", gVal);
    if (hVal) q.set("h", hVal);
    if (mVal) q.set("m", mVal);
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
  // 10. RSVP & GUESTBOOK (LOCALSTORAGE + OPTIONAL WEBHOOK)
  // =========================================================
  const STORAGE_KEY = "wedding_wishes_ducphuong_khanhhuyen_v1";
  const rsvpForm = document.getElementById("rsvpForm");
  const wishesList = document.getElementById("wishesList");
  const wishCountBadge = document.getElementById("wishCountBadge");
  const wishTextarea = document.getElementById("wishTextarea");

  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {
      // ignore storage errors
    }
    return Array.isArray(CFG.initialWishes) ? [...CFG.initialWishes] : [];
  }

  function saveWishes(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore quota errors
    }
  }

  let wishes = loadWishes();

  function renderWishes() {
    if (!wishesList) return;
    wishesList.innerHTML = "";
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
    if (wishCountBadge) {
      wishCountBadge.textContent = `${wishes.length} lời chúc`;
    }
  }

  renderWishes();

  // Quick Wish Chips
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

      // Optional remote Google Sheets webhook
      if (CFG.rsvpEndpoint) {
        try {
          await fetch(CFG.rsvpEndpoint, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(entry),
          });
        } catch {
          // Local save already succeeded
        }
      }

      if (wishTextarea) wishTextarea.value = "";
      showToast("Cảm ơn bạn đã gửi lời chúc thật ngọt ngào! ♥");
    });
  }
})();
