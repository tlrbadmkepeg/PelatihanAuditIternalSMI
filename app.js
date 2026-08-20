/* ==========================================================================
   APP.JS — E-Learning Pelatihan Audit Internal SMI BPSDMP
   Logika aplikasi: state, routing, modul, simulasi, ujian, sertifikat.
   Penyimpanan: localStorage (prototipe). Lihat DOKUMENTASI_IMPLEMENTASI.md
   untuk catatan migrasi ke backend pada tahap produksi.
   ========================================================================== */

const STORAGE_KEY = "auditSmiBpsdmpState_v1";
const BULAN_ID = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

/* ------------------------- STATE MANAGEMENT ------------------------- */

function defaultState() {
  const modules = {};
  MODULES.forEach(m => { modules[m.id] = { status: "BELUM_DIMULAI", screenIndex: 0 }; });
  return {
    name: "",
    modules,
    lastOpenedModuleId: null,
    examAttempts: [],
    passed: false,
    tanggalKelulusan: null,
    nomorSertifikat: null,
    usedCertNumbers: []
  };
}

let STATE = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    // merge to survive schema additions safely
    return Object.assign(base, parsed, { modules: Object.assign(base.modules, parsed.modules || {}) });
  } catch (e) {
    console.error("Gagal memuat data tersimpan, menggunakan state baru.", e);
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
  } catch (e) {
    console.error("Gagal menyimpan data.", e);
    alert("Penyimpanan data gagal. Pastikan browser Anda mengizinkan penyimpanan lokal (localStorage).");
  }
}

function formatTanggalID(date) {
  return `${date.getDate()} ${BULAN_ID[date.getMonth()]} ${date.getFullYear()}`;
}

/* ------------------------- TOAST (pesan modul terkunci, dsb) ------------------------- */

let toastTimer = null;
function showToast(message) {
  let el = document.getElementById("app-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "app-toast";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

/* ------------------------- SEQUENTIAL MODULE LOCK ------------------------- */
/* Modul 1 selalu terbuka. Modul N>1 hanya terbuka apabila modul (N-1) berstatus
   SELESAI, ATAU modul N sendiri sudah pernah dibuka sebelumnya (SEDANG_DIPELAJARI/
   SELESAI) sehingga peserta tetap bisa kembali membuka modul yang sudah diakses. */

function isModuleUnlocked(id) {
  if (id === 1) return true;
  if (!STATE.modules[id]) return false;
  if (STATE.modules[id].status !== "BELUM_DIMULAI") return true;
  const prev = STATE.modules[id - 1];
  return !!prev && prev.status === "SELESAI";
}

const LOCKED_MODULE_MESSAGE = "Selesaikan Modul sebelumnya terlebih dahulu untuk membuka modul ini.";

/* ------------------------------ ROUTING ------------------------------ */

const views = ["welcome", "dashboard", "module", "exam", "examresult", "certificate", "referensi"];

function showView(name) {
  views.forEach(v => {
    const el = document.getElementById("view-" + v);
    if (el) el.classList.toggle("active", v === name);
  });
  // Teks status draft/review hanya disembunyikan di halaman awal (welcome);
  // tetap tampil di halaman lain sesuai instruksi perbaikan.
  const footerNote = document.querySelector(".app-footer-note");
  if (footerNote) footerNote.style.display = name === "welcome" ? "none" : "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ------------------------------ INIT ------------------------------ */

document.addEventListener("DOMContentLoaded", () => {
  wireWelcome();
  wireDashboardStatic();
  wireExamStatic();
  wireCertificateStatic();
  wireReferensi();

  if (STATE.name) {
    document.getElementById("nameInput").value = STATE.name;
    renderDashboard();
    showView("dashboard");
  } else {
    showView("welcome");
  }
});

/* ------------------------------ WELCOME ------------------------------ */

function wireWelcome() {
  const input = document.getElementById("nameInput");
  const startBtn = document.getElementById("startLearningBtn");

  input.addEventListener("input", () => {
    const upper = input.value.toUpperCase();
    if (input.value !== upper) {
      const pos = input.selectionStart;
      input.value = upper;
      input.setSelectionRange(pos, pos);
    }
    startBtn.disabled = input.value.trim().length === 0;
  });

  startBtn.addEventListener("click", () => {
    const name = input.value.trim().toUpperCase();
    if (!name) return;
    STATE.name = name;
    saveState();
    renderDashboard();
    showView("dashboard");
  });

  startBtn.disabled = true;
}

/* ------------------------------ DASHBOARD ------------------------------ */

function wireDashboardStatic() {
  document.getElementById("examBtn").addEventListener("click", () => {
    if (!allModulesComplete()) return;
    startExam();
  });
  document.getElementById("certFromDashboardBtn").addEventListener("click", () => {
    renderCertificate();
    showView("certificate");
  });
  document.getElementById("referensiBtn").addEventListener("click", () => {
    showView("referensi");
  });
  document.getElementById("changeNameBtn").addEventListener("click", () => {
    if (confirm("Mengubah nama akan menampilkan ulang layar input nama. Progres pembelajaran Anda tetap tersimpan. Lanjutkan?")) {
      showView("welcome");
      document.getElementById("nameInput").focus();
    }
  });
}

function allModulesComplete() {
  return MODULES.every(m => STATE.modules[m.id].status === "SELESAI");
}

function completedCount() {
  return MODULES.filter(m => STATE.modules[m.id].status === "SELESAI").length;
}

function renderDashboard() {
  document.getElementById("participantName").textContent = STATE.name;
  const pct = Math.round((completedCount() / MODULES.length) * 100);
  document.getElementById("progressPct").textContent = pct + "%";
  document.getElementById("progressBarFill").style.width = pct + "%";

  const grid = document.getElementById("moduleGrid");
  grid.innerHTML = "";
  MODULES.forEach(m => {
    const st = STATE.modules[m.id].status;
    const unlocked = isModuleUnlocked(m.id);
    const card = document.createElement("div");
    card.className = "module-card status-" + st.toLowerCase() + (unlocked ? "" : " locked");
    const badge = unlocked ? statusLabel(st) : "TERKUNCI";
    const btnLabel = !unlocked ? "🔒 Terkunci" : (st === "BELUM_DIMULAI" ? "Mulai Modul" : st === "SELESAI" ? "Buka Kembali" : "Lanjutkan");
    card.innerHTML = `
      <div class="module-card-top">
        <span class="module-icon">${unlocked ? m.icon : "🔒"}</span>
        <span class="module-badge">${badge}</span>
      </div>
      <div class="module-num">Modul ${m.id}</div>
      <div class="module-title">${m.title}</div>
      <button class="btn btn-outline btn-small module-open-btn">${btnLabel}</button>
    `;
    card.querySelector(".module-open-btn").addEventListener("click", () => openModule(m.id));
    grid.appendChild(card);
  });

  const examBtn = document.getElementById("examBtn");
  const examGateNote = document.getElementById("examGateNote");
  if (allModulesComplete()) {
    examBtn.disabled = false;
    examGateNote.textContent = "Semua modul telah selesai. Anda dapat mengikuti Ujian Akhir.";
  } else {
    examBtn.disabled = true;
    examGateNote.textContent = `Selesaikan seluruh ${MODULES.length} modul terlebih dahulu untuk membuka Ujian Akhir (${completedCount()}/${MODULES.length} selesai).`;
  }

  const certSection = document.getElementById("certDashboardSection");
  certSection.style.display = STATE.passed ? "flex" : "none";

  const continueBtn = document.getElementById("continueLearningBtn");
  if (STATE.lastOpenedModuleId && STATE.modules[STATE.lastOpenedModuleId].status !== "SELESAI") {
    continueBtn.style.display = "inline-flex";
    continueBtn.onclick = () => openModule(STATE.lastOpenedModuleId);
  } else {
    continueBtn.style.display = "none";
  }
}

function statusLabel(st) {
  if (st === "BELUM_DIMULAI") return "BELUM DIMULAI";
  if (st === "SEDANG_DIPELAJARI") return "SEDANG DIPELAJARI";
  return "SELESAI";
}

/* ------------------------------ MODULE VIEWER ------------------------------ */

let currentModule = null;
let currentScreens = [];
let currentScreenIdx = 0;
let temuanDraft = {};

/* moduleAnswers: state sesi (tidak dipersist) yang melacak apakah komponen wajib
   pada modul yang sedang dibuka telah dipenuhi peserta — dipakai untuk mengunci
   tombol "Lanjut"/"Modul Berikutnya" dan untuk memulihkan tampilan saat peserta
   menekan "Kembali" ke layar yang sudah pernah dijawab. */
let moduleAnswers = { bk: [], kc: {}, sim: null, refleksi: "" };

function buildScreens(mod) {
  const screens = [];
  screens.push({ type: "hook" });
  screens.push({ type: "tujuan" });
  mod.materi.forEach((blok, i) => screens.push({ type: "materi", index: i, showInfografis: i === 0 }));
  screens.push({ type: "contoh" });
  screens.push({ type: "benarkeliru" });
  if (mod.caseId) {
    screens.push({ type: "simulasi" });
    if (CASES[mod.caseId].temuanContoh) screens.push({ type: "latihanTemuan" });
  }
  screens.push({ type: "refleksi" });
  mod.knowledgeCheck.forEach((q, i) => screens.push({ type: "kc", index: i }));
  screens.push({ type: "rangkuman" });
  screens.push({ type: "takeaway" });
  return screens;
}

function openModule(id) {
  // Validasi kunci di level fungsi/routing, bukan hanya tampilan tombol — mencegah
  // modul dilewati lewat pemanggilan fungsi langsung, bukan hanya klik UI.
  if (!isModuleUnlocked(id)) {
    showToast(LOCKED_MODULE_MESSAGE);
    return;
  }
  currentModule = MODULES.find(m => m.id === id);
  currentScreens = buildScreens(currentModule);
  const saved = STATE.modules[id];
  currentScreenIdx = Math.min(saved.screenIndex || 0, currentScreens.length - 1);
  if (saved.status === "BELUM_DIMULAI") {
    saved.status = "SEDANG_DIPELAJARI";
  }
  STATE.lastOpenedModuleId = id;
  saveState();

  moduleAnswers = { bk: new Array(currentModule.benarKeliru.length).fill(false), kc: {}, sim: null, refleksi: "" };

  renderModuleScreen();
  showView("module");
}

function screenNeedsGate(screen) {
  return screen.type === "benarkeliru" || screen.type === "simulasi" || screen.type === "refleksi" || screen.type === "kc";
}

function isScreenGateSatisfied(screen, mod) {
  if (screen.type === "benarkeliru") return moduleAnswers.bk.every(Boolean);
  if (screen.type === "simulasi") return moduleAnswers.sim !== null;
  if (screen.type === "refleksi") return (moduleAnswers.refleksi || "").trim().length > 0;
  if (screen.type === "kc") return Object.prototype.hasOwnProperty.call(moduleAnswers.kc, screen.index);
  return true;
}

function updateNextBtnGateState() {
  const screen = currentScreens[currentScreenIdx];
  const nextBtn = document.getElementById("moduleNextBtn");
  const gated = screenNeedsGate(screen) && !isScreenGateSatisfied(screen, currentModule);
  nextBtn.disabled = gated;
  nextBtn.title = gated ? "Selesaikan bagian ini terlebih dahulu untuk melanjutkan." : "";
}

function renderModuleScreen() {
  const screen = currentScreens[currentScreenIdx];
  const container = document.getElementById("moduleScreenContent");
  const mod = currentModule;

  document.getElementById("moduleViewTitle").textContent = `Modul ${mod.id} — ${mod.title}`;
  const pct = Math.round(((currentScreenIdx + 1) / currentScreens.length) * 100);
  document.getElementById("moduleProgressFill").style.width = pct + "%";
  document.getElementById("moduleProgressLabel").textContent = `Layar ${currentScreenIdx + 1} dari ${currentScreens.length}`;

  container.innerHTML = renderScreenHTML(screen, mod);
  wireScreenInteractions(screen, mod, container);

  document.getElementById("moduleBackBtn").style.visibility = currentScreenIdx === 0 ? "hidden" : "visible";
  const nextBtn = document.getElementById("moduleNextBtn");
  nextBtn.textContent = currentScreenIdx === currentScreens.length - 1 ? "Tandai Modul Selesai & Kembali" : "Lanjut →";
  updateNextBtnGateState();

  STATE.modules[mod.id].screenIndex = currentScreenIdx;
  saveState();
}

function renderScreenHTML(screen, mod) {
  switch (screen.type) {
    case "hook":
      return `<div class="screen screen-hook">
        <div class="screen-eyebrow">Mulai dari sini</div>
        <p class="hook-text">${mod.hook}</p>
      </div>`;
    case "tujuan":
      return `<div class="screen">
        <h3>Tujuan Pembelajaran</h3>
        <ul class="check-list">${mod.objectives.map(o => `<li>${o}</li>`).join("")}</ul>
      </div>`;
    case "materi": {
      const blok = mod.materi[screen.index];
      const infografis = screen.showInfografis ? renderInfografis() : "";
      return `<div class="screen">
        <h3>${blok.heading}</h3>
        ${infografis}
        <ul class="materi-list">${blok.points.map(p => `<li>${p}</li>`).join("")}</ul>
      </div>`;
    }
    case "contoh":
      return `<div class="screen">
        <h3>Contoh Penerapan di BPSDMP</h3>
        <div class="example-box">${mod.contohBpsdmp}</div>
      </div>`;
    case "benarkeliru":
      return `<div class="screen">
        <h3>Benar atau Keliru?</h3>
        <p class="screen-sub">Klik setiap kartu untuk memeriksa jawaban Anda. Seluruh kartu wajib dibuka untuk melanjutkan.</p>
        <div class="flip-grid">
          ${mod.benarKeliru.map((bk, i) => `
            <div class="flip-card${moduleAnswers.bk[i] ? ' flipped' : ''}" data-bk-index="${i}">
              <div class="flip-inner">
                <div class="flip-front"><span class="flip-q">${bk.statement}</span><span class="flip-hint">Klik untuk lihat jawaban</span></div>
                <div class="flip-back ${bk.answer ? 'bk-true' : 'bk-false'}">
                  <strong>${bk.answer ? "BENAR" : "KELIRU"}</strong>
                  <p>${bk.explanation}</p>
                </div>
              </div>
            </div>`).join("")}
        </div>
      </div>`;
    case "simulasi":
      return renderSimulasiScreen(CASES[mod.caseId]);
    case "latihanTemuan":
      return renderLatihanTemuanScreen(CASES[mod.caseId]);
    case "refleksi":
      return `<div class="screen">
        <h3>Refleksi Singkat</h3>
        <p class="screen-sub">${mod.refleksi}</p>
        <p class="screen-sub"><em>Tuliskan refleksi Anda untuk melanjutkan ke bagian berikutnya.</em></p>
        <textarea id="refleksiInput" class="reflect-box" rows="5" placeholder="Tuliskan refleksi Anda di sini (tersimpan selama sesi ini)">${moduleAnswers.refleksi || ""}</textarea>
      </div>`;
    case "kc": {
      const q = mod.knowledgeCheck[screen.index];
      return renderKnowledgeCheck(q, "kc-" + mod.id + "-" + screen.index, moduleAnswers.kc[screen.index]);
    }
    case "rangkuman":
      return `<div class="screen">
        <h3>Rangkuman</h3>
        <ul class="check-list">${mod.rangkuman.map(r => `<li>${r}</li>`).join("")}</ul>
      </div>`;
    case "takeaway":
      return `<div class="screen screen-takeaway">
        <div class="screen-eyebrow">Takeaway</div>
        <p class="takeaway-text">${mod.takeaway}</p>
      </div>`;
    default:
      return "";
  }
}

function renderInfografis() {
  return `<div class="infografis-strip" aria-hidden="true">
    <div class="infografis-chip">PLAN</div><div class="infografis-arrow">→</div>
    <div class="infografis-chip">DO</div><div class="infografis-arrow">→</div>
    <div class="infografis-chip">CHECK</div><div class="infografis-arrow">→</div>
    <div class="infografis-chip">ACT</div>
  </div>`;
}

function renderKnowledgeCheck(q, uid, priorAnswer) {
  const answered = priorAnswer !== undefined && priorAnswer !== null;
  return `<div class="screen">
    <h3>Knowledge Check</h3>
    <p class="screen-sub">Jawaban akan langsung dikoreksi. Wajib dijawab untuk melanjutkan.</p>
    <p class="kc-question">${q.q}</p>
    <div class="kc-options${answered ? ' answered' : ''}" data-uid="${uid}">
      ${q.options.map((opt, i) => {
        let cls = "kc-option";
        if (answered) {
          if (i === q.correct) cls += " correct";
          else if (i === priorAnswer) cls += " incorrect";
        }
        return `<button class="${cls}" data-idx="${i}" ${answered ? "disabled" : ""}>${opt}</button>`;
      }).join("")}
    </div>
    <div class="kc-feedback ${answered ? (priorAnswer === q.correct ? 'fb-correct' : 'fb-incorrect') : ''}" id="fb-${uid}" style="display:${answered ? 'block' : 'none'};">${answered ? ((priorAnswer === q.correct ? "Benar. " : "Belum tepat. ") + q.feedback) : ""}</div>
  </div>`;
}

function renderSimulasiScreen(kasus) {
  const answeredIdx = moduleAnswers.sim;
  const answered = answeredIdx !== null && answeredIdx !== undefined;
  return `<div class="screen simulasi-screen">
    <div class="screen-eyebrow">Simulasi Audit — Anda berperan sebagai AUDITOR</div>
    <h3>${kasus.judul}</h3>
    <div class="sim-accordion">
      <details open><summary>A. Latar Belakang</summary><p>${kasus.latar}</p></details>
      <details><summary>B. Proses yang Diaudit</summary><p>${kasus.proses}</p></details>
      <details><summary>C. Kriteria Audit</summary><p>${kasus.kriteria}</p></details>
      <details><summary>D. Informasi Awal</summary><p>${kasus.infoAwal}</p></details>
      <details><summary>E. Hasil Wawancara</summary><p>${kasus.wawancara}</p></details>
      <details><summary>F. Dokumen/Rekaman Tersedia</summary><p>${kasus.dokumen}</p></details>
    </div>
    <div class="sim-question-box">
      <h4>G/H. Pertanyaan &amp; Pilihan Tindakan Auditor</h4>
      <p class="screen-sub">Wajib memilih satu tindakan untuk melanjutkan.</p>
      <p class="kc-question">${kasus.pertanyaan}</p>
      <div class="sim-options${answered ? ' answered' : ''}">
        ${kasus.pilihan.map((p, i) => {
          let cls = "sim-option";
          if (answered) {
            if (p.correct) cls += " correct";
            else if (i === answeredIdx) cls += " incorrect";
          }
          return `<button class="${cls}" data-idx="${i}" ${answered ? "disabled" : ""}>${String.fromCharCode(65 + i)}. ${p.text}</button>`;
        }).join("")}
      </div>
      <div class="sim-feedback ${answered ? (kasus.pilihan[answeredIdx].correct ? 'fb-correct' : 'fb-incorrect') : ''}" id="sim-fb" style="display:${answered ? 'block' : 'none'};">${answered ? kasus.pilihan[answeredIdx].feedback : ""}</div>
    </div>
    <div class="sim-lanjutan" id="sim-lanjutan" style="display:${answered ? 'block' : 'none'};">
      <h4>I/J. Kesimpulan</h4>
      <p>${kasus.lanjutan}</p>
    </div>
  </div>`;
}

function renderLatihanTemuanScreen(kasus) {
  return `<div class="screen">
    <h3>K. Latihan Merumuskan Temuan</h3>
    <p class="screen-sub">Berdasarkan kasus sebelumnya, coba rumuskan temuan menggunakan kerangka Kriteria–Bukti–Gap sebelum melihat contoh jawaban model.</p>
    <div class="temuan-form">
      <label>Kriteria</label>
      <textarea id="temuanKriteria" rows="2" placeholder="Persyaratan/acuan apa yang digunakan?"></textarea>
      <label>Bukti Objektif</label>
      <textarea id="temuanBukti" rows="2" placeholder="Fakta apa yang diamati/diverifikasi?"></textarea>
      <label>Gap</label>
      <textarea id="temuanGap" rows="2" placeholder="Bagaimana bukti tidak memenuhi kriteria?"></textarea>
    </div>
    <button class="btn btn-outline btn-small" id="showModelAnswerBtn">Lihat Contoh Jawaban Model</button>
    <div class="model-answer" id="modelAnswerBox" style="display:none;">
      <p><strong>Kriteria (contoh):</strong> ${kasus.temuanContoh.kriteria}</p>
      <p><strong>Bukti (contoh):</strong> ${kasus.temuanContoh.bukti}</p>
      <p><strong>Gap (contoh):</strong> ${kasus.temuanContoh.gap}</p>
      <p class="note-small">Jawaban Anda tidak harus identik — yang penting menunjukkan hubungan logis antara kriteria dan bukti.</p>
    </div>
  </div>`;
}

function wireScreenInteractions(screen, mod, container) {
  if (screen.type === "benarkeliru") {
    container.querySelectorAll(".flip-card").forEach(card => {
      card.addEventListener("click", () => {
        card.classList.toggle("flipped");
        const i = parseInt(card.dataset.bkIndex, 10);
        moduleAnswers.bk[i] = true; // "sudah dibuka minimal sekali" — tidak terkunci ulang jika ditutup lagi
        updateNextBtnGateState();
      });
    });
  }
  if (screen.type === "kc") {
    const q = mod.knowledgeCheck[screen.index];
    const uid = "kc-" + mod.id + "-" + screen.index;
    const wrap = container.querySelector(`.kc-options[data-uid="${uid}"]`);
    const fb = container.querySelector("#fb-" + uid);
    wrap.querySelectorAll(".kc-option").forEach(btn => {
      btn.addEventListener("click", () => {
        if (wrap.classList.contains("answered")) return;
        wrap.classList.add("answered");
        const idx = parseInt(btn.dataset.idx, 10);
        const correct = idx === q.correct;
        wrap.querySelectorAll(".kc-option").forEach((b, i) => {
          if (i === q.correct) b.classList.add("correct");
          else if (i === idx) b.classList.add("incorrect");
          b.disabled = true;
        });
        fb.style.display = "block";
        fb.className = "kc-feedback " + (correct ? "fb-correct" : "fb-incorrect");
        fb.textContent = (correct ? "Benar. " : "Belum tepat. ") + q.feedback;

        moduleAnswers.kc[screen.index] = idx;
        updateNextBtnGateState();
      });
    });
  }
  if (screen.type === "simulasi") {
    const kasus = CASES[mod.caseId];
    const optWrap = container.querySelector(".sim-options");
    const fb = container.querySelector("#sim-fb");
    const lanjutan = container.querySelector("#sim-lanjutan");
    optWrap.querySelectorAll(".sim-option").forEach(btn => {
      btn.addEventListener("click", () => {
        if (optWrap.classList.contains("answered")) return;
        optWrap.classList.add("answered");
        const idx = parseInt(btn.dataset.idx, 10);
        const pilihan = kasus.pilihan[idx];
        optWrap.querySelectorAll(".sim-option").forEach((b, i) => {
          if (kasus.pilihan[i].correct) b.classList.add("correct");
          else if (i === idx && !pilihan.correct) b.classList.add("incorrect");
          b.disabled = true;
        });
        fb.style.display = "block";
        fb.className = "sim-feedback " + (pilihan.correct ? "fb-correct" : "fb-incorrect");
        fb.textContent = pilihan.feedback;
        lanjutan.style.display = "block";

        moduleAnswers.sim = idx;
        updateNextBtnGateState();
      });
    });
  }
  if (screen.type === "refleksi") {
    const input = container.querySelector("#refleksiInput");
    input.addEventListener("input", () => {
      moduleAnswers.refleksi = input.value;
      updateNextBtnGateState();
    });
  }
  if (screen.type === "latihanTemuan") {
    container.querySelector("#showModelAnswerBtn").addEventListener("click", () => {
      container.querySelector("#modelAnswerBox").style.display = "block";
    });
  }
}

function wireModuleNav() {
  document.getElementById("moduleBackBtn").addEventListener("click", () => {
    if (currentScreenIdx > 0) {
      currentScreenIdx--;
      renderModuleScreen();
    }
  });
  document.getElementById("moduleNextBtn").addEventListener("click", () => {
    // Validasi ulang di level fungsi (bukan hanya atribut disabled pada tombol) —
    // mencegah peserta melewati komponen wajib modul, termasuk lewat pemicu non-UI.
    const screen = currentScreens[currentScreenIdx];
    if (screenNeedsGate(screen) && !isScreenGateSatisfied(screen, currentModule)) {
      showToast("Selesaikan bagian ini terlebih dahulu sebelum melanjutkan.");
      updateNextBtnGateState();
      return;
    }
    if (currentScreenIdx < currentScreens.length - 1) {
      currentScreenIdx++;
      renderModuleScreen();
    } else {
      STATE.modules[currentModule.id].status = "SELESAI";
      STATE.modules[currentModule.id].screenIndex = 0;
      saveState();
      renderDashboard();
      showView("dashboard");
    }
  });
  document.getElementById("moduleExitBtn").addEventListener("click", () => {
    renderDashboard();
    showView("dashboard");
  });
}

/* ------------------------------ REFERENSI ------------------------------ */

function wireReferensi() {
  const grid = document.getElementById("glossaryGrid");
  grid.innerHTML = GLOSSARY.map(g => `<div class="glossary-item"><strong>${g.term}</strong><p>${g.def}</p></div>`).join("");
  const wq = document.getElementById("interviewBank");
  wq.innerHTML = INTERVIEW_QUESTION_BANK.map(q => `<li>${q}</li>`).join("");
  document.getElementById("referensiBackBtn").addEventListener("click", () => {
    renderDashboard();
    showView("dashboard");
  });
}

/* ------------------------------ EXAM ------------------------------ */

let examQuestions = [];
let examAnswers = [];
let examIdx = 0;

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildExamQuestions() {
  const pool = shuffle(QUESTION_BANK).slice(0, EXAM_CONFIG.totalQuestions);
  return pool.map(q => {
    const optionOrder = shuffle(q.options.map((opt, i) => ({ opt, isCorrect: i === q.correct })));
    return {
      modul: q.modul,
      tipe: q.tipe,
      q: q.q,
      explanation: q.explanation,
      options: optionOrder.map(o => o.opt),
      correctIdx: optionOrder.findIndex(o => o.isCorrect)
    };
  });
}

function startExam() {
  examQuestions = buildExamQuestions();
  examAnswers = new Array(examQuestions.length).fill(null);
  examIdx = 0;
  renderExamQuestion();
  showView("exam");
}

function wireExamStatic() {
  wireModuleNav();
  document.getElementById("examPrevBtn").addEventListener("click", () => {
    if (examIdx > 0) { examIdx--; renderExamQuestion(); }
  });
  document.getElementById("examNextBtn").addEventListener("click", () => {
    if (examIdx < examQuestions.length - 1) { examIdx++; renderExamQuestion(); }
    else { submitExam(); }
  });
  document.getElementById("examExitBtn").addEventListener("click", () => {
    if (confirm("Keluar dari ujian? Jawaban yang sudah dipilih pada attempt ini tidak akan disimpan.")) {
      renderDashboard();
      showView("dashboard");
    }
  });
}

function renderExamQuestion() {
  const q = examQuestions[examIdx];
  document.getElementById("examProgressLabel").textContent = `Soal ${examIdx + 1} dari ${examQuestions.length}`;
  const answeredCount = examAnswers.filter(a => a !== null).length;
  document.getElementById("examAnsweredLabel").textContent = `Terjawab: ${answeredCount}/${examQuestions.length}`;
  document.getElementById("examProgressFill").style.width = Math.round(((examIdx + 1) / examQuestions.length) * 100) + "%";

  const box = document.getElementById("examQuestionBox");
  box.innerHTML = `
    <p class="kc-question">${q.q}</p>
    <div class="exam-options">
      ${q.options.map((opt, i) => `<button class="exam-option ${examAnswers[examIdx] === i ? 'selected' : ''}" data-idx="${i}">${String.fromCharCode(65 + i)}. ${opt}</button>`).join("")}
    </div>
  `;
  box.querySelectorAll(".exam-option").forEach(btn => {
    btn.addEventListener("click", () => {
      examAnswers[examIdx] = parseInt(btn.dataset.idx, 10);
      renderExamQuestion();
    });
  });

  document.getElementById("examPrevBtn").style.visibility = examIdx === 0 ? "hidden" : "visible";
  document.getElementById("examNextBtn").textContent = examIdx === examQuestions.length - 1 ? "Selesai & Kumpulkan Jawaban" : "Soal Berikutnya →";
}

function submitExam() {
  const unanswered = examAnswers.filter(a => a === null).length;
  if (unanswered > 0) {
    if (!confirm(`Masih ada ${unanswered} soal yang belum dijawab. Soal yang belum dijawab akan dianggap salah. Kumpulkan sekarang?`)) {
      return;
    }
  }
  let correctCount = 0;
  const wrongModules = [];
  examQuestions.forEach((q, i) => {
    if (examAnswers[i] === q.correctIdx) correctCount++;
    else wrongModules.push(q.modul);
  });
  const score = Math.round((correctCount / EXAM_CONFIG.maxTotal) * 10000) / 100; // 2 desimal
  const passed = correctCount >= EXAM_CONFIG.passingCorrectMin;

  const attempt = {
    date: new Date().toISOString(),
    correctCount,
    total: EXAM_CONFIG.maxTotal,
    score,
    passed,
    wrongModuleTopics: [...new Set(wrongModules)].map(mid => {
      const m = MODULES.find(mm => mm.id === mid);
      return m ? `Modul ${m.id} — ${m.title}` : `Modul ${mid}`;
    })
  };
  STATE.examAttempts.push(attempt);

  if (passed && !STATE.passed) {
    STATE.passed = true;
    const now = new Date();
    STATE.tanggalKelulusan = formatTanggalID(now);
    STATE.nomorSertifikat = generateCertNumber(now.getFullYear());
  }
  saveState();

  renderExamResult(attempt);
  showView("examresult");
}

function generateCertNumber(year) {
  let num, full;
  let guard = 0;
  do {
    num = Math.floor(1000 + Math.random() * 9000); // 4 digit: 1000-9999
    full = `${CERT_NUMBER_PREFIX}-${year}-${num}`;
    guard++;
  } while (STATE.usedCertNumbers.includes(full) && guard < 200);
  STATE.usedCertNumbers.push(full);
  return full;
}

function renderExamResult(attempt) {
  const box = document.getElementById("examResultBox");
  if (attempt.passed) {
    box.innerHTML = `
      <div class="result-banner result-pass">
        <div class="result-title">SELAMAT!</div>
        <div class="result-sub">ANDA DINYATAKAN LULUS</div>
      </div>
      <div class="result-detail">
        <p><strong>Nama:</strong> ${STATE.name}</p>
        <p><strong>Nilai:</strong> ${attempt.score.toFixed(2)}</p>
        <p><strong>Status:</strong> LULUS</p>
      </div>
      <p class="result-message">Anda telah berhasil menyelesaikan E-Learning Pelatihan Audit Internal Sistem Manajemen Integrasi BPSDMP.</p>
      <div class="result-actions">
        <button class="btn btn-primary" id="viewCertBtn">LIHAT SERTIFIKAT</button>
        <button class="btn btn-outline" id="backToDashBtn2">Kembali ke Dashboard</button>
      </div>
    `;
    document.getElementById("viewCertBtn").addEventListener("click", () => { renderCertificate(); showView("certificate"); });
    document.getElementById("backToDashBtn2").addEventListener("click", () => { renderDashboard(); showView("dashboard"); });
  } else {
    box.innerHTML = `
      <div class="result-banner result-fail">
        <div class="result-title">ANDA BELUM LULUS</div>
      </div>
      <div class="result-detail">
        <p><strong>Nilai:</strong> ${attempt.score.toFixed(2)}</p>
        <p><strong>Batas Kelulusan:</strong> ${EXAM_CONFIG.passingScore}</p>
      </div>
      <p class="result-message">Silakan pelajari kembali materi yang masih perlu diperkuat dan lakukan ujian ulang.</p>
      ${attempt.wrongModuleTopics.length ? `<div class="review-topics"><strong>Area yang perlu dipelajari kembali:</strong><ul>${attempt.wrongModuleTopics.map(t => `<li>${t}</li>`).join("")}</ul></div>` : ""}
      <div class="result-actions">
        <button class="btn btn-outline" id="reviewBtn">PELAJARI KEMBALI</button>
        <button class="btn btn-primary" id="retryExamBtn">ULANGI UJIAN</button>
      </div>
    `;
    document.getElementById("reviewBtn").addEventListener("click", () => { renderDashboard(); showView("dashboard"); });
    document.getElementById("retryExamBtn").addEventListener("click", () => { startExam(); });
  }
}

/* ------------------------------ CERTIFICATE ------------------------------ */

const CERT_W = 1316, CERT_H = 924, CERT_SCALE = 2;
let certImg1 = null, certImg2 = null;

function loadCertImages(cb) {
  if (certImg1 && certImg2) { cb(); return; }
  let loaded = 0;
  function done() { loaded++; if (loaded === 2) cb(); }
  certImg1 = new Image();
  certImg1.crossOrigin = "anonymous";
  certImg1.onload = done;
  certImg1.src = "assets/sertifikat-depan.jpg";
  certImg2 = new Image();
  certImg2.crossOrigin = "anonymous";
  certImg2.onload = done;
  certImg2.src = "assets/sertifikat-belakang.jpg";
}

function fitFontSize(ctx, text, maxWidth, family, weight, startSize, minSize) {
  let size = startSize;
  ctx.font = `${weight} ${size}px ${family}`;
  while (ctx.measureText(text).width > maxWidth && size > minSize) {
    size -= 2;
    ctx.font = `${weight} ${size}px ${family}`;
  }
  return size;
}

function drawCertPage1(canvas) {
  const S = CERT_SCALE;
  canvas.width = CERT_W * S;
  canvas.height = CERT_H * S;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(certImg1, 0, 0, canvas.width, canvas.height);

  // Whiteout nama
  ctx.fillStyle = "#f7f6f4";
  ctx.fillRect(300 * S, 355 * S, 660 * S, 85 * S);
  // Whiteout nomor sertifikat
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(963 * S, 858 * S, 305 * S, 28 * S);
  // Whiteout tanggal
  ctx.fillStyle = "#f8f7f5";
  ctx.fillRect(480 * S, 693 * S, 350 * S, 32 * S);

  // Nama peserta
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  const name = STATE.name || "NAMA PESERTA";
  const nameSize = fitFontSize(ctx, name, 650 * S, "'Playfair Display', Georgia, serif", "700", 56 * S, 15 * S);
  ctx.font = `italic 700 ${nameSize}px 'Playfair Display', Georgia, serif`;
  ctx.fillStyle = "#1a2456";
  ctx.fillText(name, 630 * S, 397 * S);

  // Nomor sertifikat
  ctx.textAlign = "left";
  const num = STATE.nomorSertifikat || `${CERT_NUMBER_PREFIX}-${new Date().getFullYear()}-0000`;
  const numSize = fitFontSize(ctx, num, 285 * S, "'Courier New', monospace", "700", 24 * S, 12 * S);
  ctx.font = `700 ${numSize}px 'Courier New', monospace`;
  ctx.fillStyle = "#141e46";
  ctx.fillText(num, 980 * S, 873 * S);

  // Tanggal
  ctx.textAlign = "center";
  const dateStr = `Jakarta, ${STATE.tanggalKelulusan || formatTanggalID(new Date())}`;
  ctx.font = `400 ${22 * S}px 'Inter', Georgia, serif`;
  ctx.fillStyle = "#282828";
  ctx.fillText(dateStr, 655 * S, 710 * S);
}

function drawCertPage2(canvas) {
  const S = CERT_SCALE;
  canvas.width = CERT_W * S;
  canvas.height = CERT_H * S;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(certImg2, 0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#faf7f3";
  ctx.fillRect(1040 * S, 732 * S, 230 * S, 26 * S);

  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  const dateOnly = STATE.tanggalKelulusan || formatTanggalID(new Date());
  const size = fitFontSize(ctx, dateOnly, 210 * S, "'Inter', Arial, sans-serif", "700", 20 * S, 12 * S);
  ctx.font = `700 ${size}px 'Inter', Arial, sans-serif`;
  ctx.fillStyle = "#232a4a";
  ctx.fillText(dateOnly, 1048 * S, 745 * S);
}

function wireCertificateStatic() {
  document.getElementById("certBackBtn").addEventListener("click", () => {
    renderDashboard();
    showView("dashboard");
  });
  document.getElementById("downloadCertBtn").addEventListener("click", downloadCertificatePdf);
}

function renderCertificate() {
  const c1 = document.getElementById("certCanvas1");
  const c2 = document.getElementById("certCanvas2");
  loadCertImages(() => {
    drawCertPage1(c1);
    drawCertPage2(c2);
  });
  document.getElementById("certNumberDisplay").textContent = STATE.nomorSertifikat || "-";
  document.getElementById("certDateDisplay").textContent = STATE.tanggalKelulusan || "-";
}

function downloadCertificatePdf() {
  loadCertImages(() => {
    const c1 = document.getElementById("certCanvas1");
    const c2 = document.getElementById("certCanvas2");
    drawCertPage1(c1);
    drawCertPage2(c2);

    const jpeg1 = dataUrlToBytes(c1.toDataURL("image/jpeg", 0.95));
    const jpeg2 = dataUrlToBytes(c2.toDataURL("image/jpeg", 0.95));

    const pdfBytes = buildTwoPageJpegPdf(
      [
        { bytes: jpeg1, width: c1.width, height: c1.height },
        { bytes: jpeg2, width: c2.width, height: c2.height }
      ],
      CERT_W, CERT_H
    );

    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const filename = `Sertifikat_${STATE.nomorSertifikat || "AI-SMI-BPSDMP"}.pdf`;
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  });
}

/* ---- Native minimal PDF writer (no external library / no CDN dependency) ----
   Embeds JPEG bytes directly as DCTDecode XObjects, one full-bleed image per
   landscape page. This keeps the app fully self-contained and safe to run on
   restricted government networks where external CDNs may be blocked. ---- */

function dataUrlToBytes(dataUrl) {
  const base64 = dataUrl.split(",")[1];
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function strToBytes(str) {
  const bytes = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i++) bytes[i] = str.charCodeAt(i) & 0xff;
  return bytes;
}

function buildTwoPageJpegPdf(pages, pageW, pageH) {
  const chunks = [];
  let length = 0;
  const offsets = [];

  function push(bytesOrStr) {
    const b = typeof bytesOrStr === "string" ? strToBytes(bytesOrStr) : bytesOrStr;
    chunks.push(b);
    length += b.length;
  }
  function startObj(num) {
    offsets[num] = length;
    push(`${num} 0 obj\n`);
  }
  function endObj() {
    push("endobj\n");
  }

  const totalObjects = 2 + pages.length * 3; // catalog + pages-root + (page+image+content) per page
  push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

  // Object 1: Catalog
  startObj(1);
  push("<< /Type /Catalog /Pages 2 0 R >>\n");
  endObj();

  // Object 2: Pages root
  const kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(" ");
  startObj(2);
  push(`<< /Type /Pages /Kids [ ${kids} ] /Count ${pages.length} >>\n`);
  endObj();

  pages.forEach((pg, i) => {
    const pageNum = 3 + i * 3;
    const imgNum = pageNum + 1;
    const contentNum = pageNum + 2;
    const contentStr = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im${i} Do\nQ\n`;

    // Page object
    startObj(pageNum);
    push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im${i} ${imgNum} 0 R >> >> /Contents ${contentNum} 0 R >>\n`);
    endObj();

    // Image XObject (raw JPEG bytes, DCTDecode)
    startObj(imgNum);
    push(`<< /Type /XObject /Subtype /Image /Width ${pg.width} /Height ${pg.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pg.bytes.length} >>\nstream\n`);
    push(pg.bytes);
    push("\nendstream\n");
    endObj();

    // Content stream
    startObj(contentNum);
    const contentBytes = strToBytes(contentStr);
    push(`<< /Length ${contentBytes.length} >>\nstream\n`);
    push(contentBytes);
    push("endstream\n");
    endObj();
  });

  const xrefStart = length;
  push(`xref\n0 ${totalObjects + 1}\n`);
  push("0000000000 65535 f \n");
  for (let n = 1; n <= totalObjects; n++) {
    const off = String(offsets[n]).padStart(10, "0");
    push(`${off} 00000 n \n`);
  }
  push(`trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

  const out = new Uint8Array(length);
  let pos = 0;
  chunks.forEach(c => { out.set(c, pos); pos += c.length; });
  return out;
}
