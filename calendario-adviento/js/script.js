/* ============================================================
   CALENDARIO DE ADVIENTO — lógica
   ============================================================ */

(function () {
  "use strict";

  const TIMEZONE = "Europe/Madrid";
  const YEAR = 2026; // ✏️ cambia aquí si reutilizas el calendario otro año
  const OPENED_KEY = "adviento_opened_days";
  const ADMIN_KEY = "adviento_admin_mode";

  // ---------- Fecha "de hoy" en la zona horaria correcta ----------
  function todayInMadrid() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: TIMEZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(now);
    const map = {};
    parts.forEach(p => (map[p.type] = p.value));
    return { year: Number(map.year), month: Number(map.month), day: Number(map.day) };
  }

  // ---------- Modo admin ----------
  function isAdmin() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("admin") === "1") {
      sessionStorage.setItem(ADMIN_KEY, "1");
    }
    return sessionStorage.getItem(ADMIN_KEY) === "1";
  }

  function exitAdmin() {
    sessionStorage.removeItem(ADMIN_KEY);
    location.href = location.pathname;
  }

  // secret: click the title 5 times to toggle admin mode
  (function setupSecretTitleClick() {
    let clicks = 0;
    let timer = null;
    document.addEventListener("DOMContentLoaded", () => {
      const title = document.getElementById("siteTitle");
      if (!title) return;
      title.addEventListener("click", () => {
        clicks++;
        clearTimeout(timer);
        timer = setTimeout(() => (clicks = 0), 1500);
        if (clicks >= 5) {
          clicks = 0;
          const current = sessionStorage.getItem(ADMIN_KEY) === "1";
          if (current) {
            sessionStorage.removeItem(ADMIN_KEY);
          } else {
            sessionStorage.setItem(ADMIN_KEY, "1");
          }
          location.reload();
        }
      });
    });
  })();

  // ---------- Días abiertos (persistido) ----------
  function getOpenedDays() {
    try {
      return JSON.parse(localStorage.getItem(OPENED_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }
  function markOpened(day) {
    const opened = getOpenedDays();
    if (!opened.includes(day)) {
      opened.push(day);
      localStorage.setItem(OPENED_KEY, JSON.stringify(opened));
    }
  }

  // ---------- Construcción del grid ----------
  function buildGrid() {
    const grid = document.getElementById("calendarGrid");
    const today = todayInMadrid();
    const admin = isAdmin();
    const opened = getOpenedDays();

    document.getElementById("adminBanner").classList.toggle("show", admin);

    grid.innerHTML = "";

    DAYS.forEach(dayData => {
      const cell = document.createElement("button");
      cell.className = "day-cell";
      cell.setAttribute("aria-label", `Día ${dayData.day} de diciembre`);

      const isUnlocked =
        admin ||
        today.year > YEAR ||
        (today.year === YEAR && today.month > 12) ||
        (today.year === YEAR && today.month === 12 && today.day >= dayData.day);

      const isToday =
        !admin &&
        today.year === YEAR &&
        today.month === 12 &&
        today.day === dayData.day;

      if (dayData.type === "encuentro") cell.classList.add("is-sunday");
      if (dayData.type === "especial" || dayData.type === "final" || dayData.type === "intriga") {
        cell.classList.add("is-special");
      }
      if (isToday) cell.classList.add("is-today");
      if (opened.includes(dayData.day)) cell.classList.add("is-opened");

      if (!isUnlocked) {
        cell.classList.add("is-locked");
        cell.disabled = true;
      }

      const icon = iconFor(dayData);
      cell.innerHTML = `
        <span class="day-number">${dayData.day}</span>
        <span class="day-icon">${isUnlocked ? icon : ""}</span>
      `;

      cell.addEventListener("click", () => {
        if (!isUnlocked) return;
        markOpened(dayData.day);
        cell.classList.add("is-opened");
        openModal(dayData);
      });

      grid.appendChild(cell);
    });
  }

  function iconFor(d) {
    switch (d.type) {
      case "bloqueo": return "✉️";
      case "pista": return "🗝️";
      case "encuentro": return "🎟️";
      case "especial": return "🎙️";
      case "intriga": return "🕯️";
      case "final": return "👑";
      default:
        switch (d.dynamicType) {
          case "carta": return "✉️";
          case "versiculo": return "📖";
          case "cancion": return "🎵";
          case "rasca": return "✨";
          case "trivia": return "❓";
          case "voz": return "📻";
          default: return "•";
        }
    }
  }

  // ---------- Modal ----------
  const overlay = document.getElementById("modalOverlay");
  const card = document.getElementById("modalCard");

  function openModal(dayData) {
    card.innerHTML = renderDay(dayData);
    overlay.classList.add("show");
    wirePostRenderInteractions(dayData);
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    overlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  document.addEventListener("DOMContentLoaded", () => {
    overlay.addEventListener("click", e => {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeModal();
    });
    const exitBtn = document.getElementById("exitAdminBtn");
    if (exitBtn) exitBtn.addEventListener("click", exitAdmin);
    buildGrid();
  });

  // ---------- Render de cada tipo de día ----------
  function renderDay(d) {
    let extraHTML = "";

    if (d.type === "bloqueo" && d.extra) {
      extraHTML = `
        <div class="block-ticket">
          <div class="bt-title">${d.extra.blockTitle}</div>
          <div>${d.extra.blockBody}</div>
        </div>`;
    }

    if (d.type === "encuentro" || d.type === "final") {
      extraHTML = `
        <div class="golden-ticket">
          <div class="gt-eyebrow">Billete Dorado</div>
          <div class="gt-title">${d.extra.giftTitle}</div>
          <div class="gt-sub">${d.extra.giftSub}</div>
          <div class="gt-seal">❦</div>
        </div>`;
    }

    if (d.type === "intriga") {
      extraHTML = `
        <div class="intriga-screen">
          <div class="intriga-numbers">${d.extra.numbers}</div>
        </div>`;
    }

    if (d.type === "dinamica" && d.dynamicType === "rasca") {
      extraHTML = `
        <div class="scratch-wrap" id="scratchWrap">
          <div class="scratch-reveal">${d.extra.scratchText}</div>
          <canvas class="scratch-canvas" id="scratchCanvas"></canvas>
        </div>
        <div class="scratch-hint">Desliza el dedo o el ratón para rascar</div>`;
    }

    if (d.type === "dinamica" && d.dynamicType === "trivia") {
      extraHTML = `<div class="trivia-box" id="triviaBox"></div>`;
    }

    if (d.type === "dinamica" && d.dynamicType === "voz") {
      extraHTML = `
        <div class="radio-box">
          <div class="radio-label">Radio nocturna</div>
          <audio controls src="${d.extra.audio}"></audio>
        </div>`;
    }

    if (d.type === "especial") {
      extraHTML = `
        <div class="voice-grid" id="voiceGrid"></div>
        <div class="voice-player" id="voicePlayer"><audio controls id="voiceAudio"></audio></div>`;
    }

    return `
      <button class="modal-close" aria-label="Cerrar" id="modalCloseBtn">&times;</button>
      <div class="modal-eyebrow">${d.eyebrow || ""}</div>
      ${d.title ? `<div class="modal-title">${d.title}</div>` : ""}
      <div class="modal-body">${d.bodyHTML || ""}</div>
      ${extraHTML}
    `;
  }

  function wirePostRenderInteractions(d) {
    const closeBtn = document.getElementById("modalCloseBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    if (d.type === "dinamica" && d.dynamicType === "rasca") {
      setupScratch();
    }
    if (d.type === "dinamica" && d.dynamicType === "trivia") {
      setupTrivia(d.extra.questions);
    }
    if (d.type === "especial") {
      setupVoiceBox();
    }
  }

  // ---------- Rasca y gana ----------
  function setupScratch() {
    const wrap = document.getElementById("scratchWrap");
    const canvas = document.getElementById("scratchCanvas");
    if (!wrap || !canvas) return;

    function sizeCanvas() {
      canvas.width = wrap.clientWidth;
      canvas.height = wrap.clientHeight;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#d8d2c4";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = "14px 'Cormorant Garamond', serif";
      ctx.fillStyle = "#8a7968";
      ctx.textAlign = "center";
      ctx.fillText("· · ·", canvas.width / 2, canvas.height / 2);
    }
    sizeCanvas();
    window.addEventListener("resize", sizeCanvas);

    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";

    let drawing = false;

    function scratchAt(x, y) {
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: clientX - rect.left, y: clientY - rect.top };
    }

    function start(e) { drawing = true; const p = getPos(e); scratchAt(p.x, p.y); }
    function move(e) { if (!drawing) return; const p = getPos(e); scratchAt(p.x, p.y); }
    function end() { drawing = false; }

    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", move);
    window.addEventListener("mouseup", end);
    canvas.addEventListener("touchstart", e => { start(e); }, { passive: true });
    canvas.addEventListener("touchmove", e => { move(e); }, { passive: true });
    canvas.addEventListener("touchend", end);
  }

  // ---------- Trivia ----------
  function setupTrivia(questions) {
    const box = document.getElementById("triviaBox");
    if (!box || !questions) return;
    let current = 0;

    function render() {
      if (current >= questions.length) {
        box.innerHTML = `<p class="trivia-feedback">Eso es todo por hoy. 💛</p>`;
        return;
      }
      const q = questions[current];
      box.innerHTML = `
        <div class="trivia-q">${current + 1}. ${q.q}</div>
        <div class="trivia-options">
          ${q.options.map((opt, i) => `<button data-i="${i}">${opt}</button>`).join("")}
        </div>
        <div class="trivia-feedback" id="triviaFeedback"></div>
      `;
      box.querySelectorAll(".trivia-options button").forEach(btn => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.i);
          const feedback = document.getElementById("triviaFeedback");
          box.querySelectorAll(".trivia-options button").forEach(b => (b.disabled = true));
          if (i === q.correct) {
            btn.classList.add("correct");
            feedback.textContent = "¡Exacto!";
          } else {
            btn.classList.add("wrong");
            box.querySelectorAll(".trivia-options button")[q.correct].classList.add("correct");
            feedback.textContent = "Casi, era la otra.";
          }
          setTimeout(() => { current++; render(); }, 1200);
        });
      });
    }
    render();
  }

  // ---------- Caja de voces ----------
  function setupVoiceBox() {
    const grid = document.getElementById("voiceGrid");
    const player = document.getElementById("voicePlayer");
    const audio = document.getElementById("voiceAudio");
    if (!grid) return;

    CONFIG.friends.forEach(friend => {
      const btn = document.createElement("button");
      btn.className = "voice-btn";
      btn.textContent = friend.name;
      btn.addEventListener("click", () => {
        grid.querySelectorAll(".voice-btn").forEach(b => b.classList.remove("playing"));
        btn.classList.add("playing");
        audio.src = friend.audio;
        player.classList.add("show");
        audio.play().catch(() => {});
      });
      grid.appendChild(btn);
    });
  }
})();
