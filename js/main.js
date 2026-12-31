// ==========================================================================
// CyberX - Global & Page-Specific Interactive Features
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initActiveNavLink();
  initNavbarAuth();
  initMobileNav();
  initScrollToTop();
  initMatrixRain();
  initHeroTerminal();
  initAnimatedStats();
  initModules();
  initThreats();
  initOSIModel();
  initLinuxCenter();
  initResources();
});

// --- Toast Helper ---
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

// --- 1. Dark / Light Theme Toggle (LocalStorage) ---
function initTheme() {
  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;
  const savedTheme = localStorage.getItem("cyberx_theme") || "dark";
  applyTheme(savedTheme);

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("cyberx_theme", next);
  });

  function applyTheme(theme) {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      document.documentElement.removeAttribute("data-theme");
      toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  }
}

// --- Active Navbar Link Highlighting (Only 1 active link at a time) ---
function initActiveNavLink() {
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const currentFull = currentFile + window.location.search;
  const links = Array.from(document.querySelectorAll(".nav-links .nav-link"));
  links.forEach((l) => l.classList.remove("active"));

  const exactMatch = links.find((l) => l.getAttribute("href") === currentFull);
  if (exactMatch) {
    exactMatch.classList.add("active");
    return;
  }

  const fileMatch = links.find((l) => (l.getAttribute("href") || "").split("?")[0] === currentFile);
  if (fileMatch) {
    fileMatch.classList.add("active");
  }
}

// --- Navbar Auth Profile State ---
async function initNavbarAuth() {
  const loginLink = document.querySelector('.nav-actions a[href="login.php"]');
  if (!loginLink) return;
  try {
    const res = await fetch("php/auth_check.php");
    if (!res.ok) return;
    const auth = await res.json();
    if (auth.authenticated && auth.username) {
      loginLink.href = "dashboard.php";
      loginLink.className = "btn btn-primary";
      loginLink.innerHTML = `<i class="fa-solid fa-user"></i> ${auth.username}`;
    }
  } catch {
    // Ignore if not running on PHP server
  }
}

// --- 2. Responsive Mobile Navigation ---
function initMobileNav() {
  const btn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("navLinks");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

// --- 3. Scroll-to-Top Button ---
function initScrollToTop() {
  const btn = document.getElementById("scrollTopBtn");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    if (window.scrollY > 260) btn.classList.add("show");
    else btn.classList.remove("show");
  });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// --- Hero Matrix/Hacker Rain Effect ---
function initMatrixRain() {
  const canvas = document.getElementById("matrixCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const chars = "01CYBERX#$_@*";
  const fontSize = 14;
  let columns = 0;
  let drops = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array(columns).fill(1);
  }
  resize();
  window.addEventListener("resize", resize);

  setInterval(() => {
    ctx.fillStyle = "rgba(15, 20, 30, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#88cc14";
    ctx.font = `${fontSize}px monospace`;
    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }, 55);
}

// --- 4. Hero Live Terminal (index.html) ---
function initHeroTerminal() {
  const terminal = document.getElementById("heroTerminal");
  if (!terminal) return;

  const lines = [
    { prompt: "cyberx@air-uni:~# ", cmd: "whoami", out: "student@bahu-campus [AICT Lab]" },
    { prompt: "cyberx@air-uni:~# ", cmd: "nmap -sV --top-ports 5 localhost", out: "PORT 443/tcp OPEN https (TLS 1.3)" },
    { prompt: "cyberx@air-uni:~# ", cmd: "cyberx --status", out: "7 Modules | OSI Lab | Linux CLI | Quiz Ready" }
  ];

  terminal.innerHTML = "";
  let lineIdx = 0;

  function typeLine() {
    if (lineIdx >= lines.length) return;
    const l = lines[lineIdx];
    const row = document.createElement("div");
    const promptSpan = document.createElement("span");
    promptSpan.className = "term-prompt";
    promptSpan.textContent = l.prompt;
    const cmdSpan = document.createElement("span");
    cmdSpan.className = "term-cmd";
    row.appendChild(promptSpan);
    row.appendChild(cmdSpan);
    terminal.appendChild(row);

    let charIdx = 0;
    const timer = setInterval(() => {
      cmdSpan.textContent += l.cmd[charIdx];
      charIdx++;
      if (charIdx >= l.cmd.length) {
        clearInterval(timer);
        const outDiv = document.createElement("div");
        outDiv.className = "term-out";
        outDiv.style.marginBottom = "0.6rem";
        outDiv.textContent = l.out;
        terminal.appendChild(outDiv);
        lineIdx++;
        setTimeout(typeLine, 260);
      }
    }, 28);
  }

  typeLine();
}

// --- 5. Animated Statistics (index.html) ---
function initAnimatedStats() {
  const counters = document.querySelectorAll(".stat-num[data-target]");
  if (!counters.length) return;

  counters.forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 25));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target + (el.dataset.suffix || "");
        clearInterval(timer);
      } else {
        el.textContent = current + (el.dataset.suffix || "");
      }
    }, 35);
  });
}

// --- 6. Learn Modules (learn.html) ---
let currentModuleIdx = 0;
let showBookmarkedOnly = false;

function initModules() {
  const sidebar = document.getElementById("moduleSidebar");
  if (!sidebar || typeof CYBERX_DATA === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const modParam = parseInt(params.get("mod"), 10);
  if (!isNaN(modParam) && modParam >= 0 && modParam < CYBERX_DATA.modules.length) {
    currentModuleIdx = modParam;
  }

  renderModuleSidebar();
  renderModuleContent();

  document.getElementById("prevModuleBtn").addEventListener("click", () => {
    if (currentModuleIdx > 0) {
      currentModuleIdx--;
      renderModuleSidebar();
      renderModuleContent();
    }
  });

  document.getElementById("nextModuleBtn").addEventListener("click", () => {
    if (currentModuleIdx < CYBERX_DATA.modules.length - 1) {
      currentModuleIdx++;
      renderModuleSidebar();
      renderModuleContent();
    }
  });

  document.getElementById("bookmarkBtn").addEventListener("click", toggleBookmark);
  const completeBtn = document.getElementById("completeModBtn");
  if (completeBtn) completeBtn.addEventListener("click", toggleCompleteModule);

  const filterAll = document.getElementById("filterAllMods");
  const filterBm = document.getElementById("filterBookmarkedMods");
  if (filterAll && filterBm) {
    filterAll.addEventListener("click", () => {
      showBookmarkedOnly = false;
      filterAll.classList.add("active");
      filterBm.classList.remove("active");
      renderModuleSidebar();
    });
    filterBm.addEventListener("click", () => {
      showBookmarkedOnly = true;
      filterBm.classList.add("active");
      filterAll.classList.remove("active");
      renderModuleSidebar();
    });
  }

  // Anti-Copy Protection on Learn Page
  const contentBox = document.getElementById("moduleContentBox");
  if (contentBox) {
    contentBox.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      showToast("Copying is disabled on learning modules.");
    });
    contentBox.addEventListener("copy", (e) => {
      e.preventDefault();
      showToast("Copying is disabled on learning modules.");
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && ["c", "x", "u"].includes(e.key.toLowerCase())) {
        e.preventDefault();
        showToast("Copy shortcut disabled on Learn page.");
      }
    });
  }
}

function getBookmarks() {
  return JSON.parse(localStorage.getItem("cyberx_bookmarks") || "[]");
}

function getCompletedMods() {
  return JSON.parse(localStorage.getItem("cyberx_completed") || "[]");
}

function toggleCompleteModule() {
  const modId = CYBERX_DATA.modules[currentModuleIdx].id;
  let completed = getCompletedMods();
  if (completed.includes(modId)) {
    completed = completed.filter((id) => id !== modId);
    showToast("Marked as incomplete");
  } else {
    completed.push(modId);
    showToast("Module completed! ✓");
  }
  localStorage.setItem("cyberx_completed", JSON.stringify(completed));
  renderModuleSidebar();
  renderModuleContent();
}

function toggleBookmark() {
  const modId = CYBERX_DATA.modules[currentModuleIdx].id;
  let bookmarks = getBookmarks();
  if (bookmarks.includes(modId)) {
    bookmarks = bookmarks.filter((id) => id !== modId);
    showToast("Bookmark removed");
  } else {
    bookmarks.push(modId);
    showToast("Module bookmarked!");
  }
  localStorage.setItem("cyberx_bookmarks", JSON.stringify(bookmarks));
  renderModuleSidebar();
  renderModuleContent();
}

function renderModuleSidebar() {
  const sidebar = document.getElementById("moduleSidebar");
  const htbGrid = document.getElementById("htbModuleGrid");
  const badge = document.getElementById("courseCompletionBadge");
  const bookmarks = getBookmarks();
  const completed = getCompletedMods();

  if (badge) {
    const unlocked = getUnlockedCount();
    const pct = Math.round((unlocked / CYBERX_DATA.modules.length) * 100);
    badge.textContent = `${unlocked} / ${CYBERX_DATA.modules.length} Unlocked (${pct}%)`;
  }

  sidebar.innerHTML = CYBERX_DATA.modules
    .map((m, idx) => {
      if (showBookmarkedOnly && !bookmarks.includes(m.id)) return "";
      const isBooked = bookmarks.includes(m.id) ? "★" : "";
      const isDone = completed.includes(m.id) ? "✓ " : "";
      return `<div class="module-list-item ${idx === currentModuleIdx ? "active" : ""}" onclick="selectModule(${idx})">
        <span>${isDone}${m.title}</span>
        <span style="color:var(--accent-amber)">${isBooked}</span>
      </div>`;
    })
    .join("") || '<p class="card-text" style="padding:0.5rem;">No bookmarked modules yet.</p>';

  if (htbGrid) {
    const icons = ["fa-shield-halved", "fa-key", "fa-triangle-exclamation", "fa-network-wired", "fa-lock", "fa-globe", "fa-user-shield"];
    htbGrid.innerHTML = CYBERX_DATA.modules
      .map((m, idx) => {
        if (showBookmarkedOnly && !bookmarks.includes(m.id)) return "";
        const doneTag = completed.includes(m.id) ? '<span style="color:var(--accent-emerald);">✓ Done</span>' : "20m • Tier 0";
        return `
      <div class="htb-card" onclick="selectModule(${idx})">
        <div class="htb-card-banner"><i class="fa-solid ${icons[idx % icons.length]}"></i></div>
        <div class="htb-card-body">
          <div>
            <div class="htb-tags"><span>● Module ${idx + 1}</span><span>• Fundamental</span></div>
            <div style="font-weight:700; font-size:1rem; color:var(--text-white);">${m.title.replace(/^Module \d+:\s*/, "")}</div>
          </div>
          <div class="htb-meta">
            <span><i class="fa-regular fa-clock"></i> ${doneTag}</span>
            <span style="color:var(--electric-cyan);"><i class="fa-solid fa-chevron-right"></i></span>
          </div>
        </div>
      </div>`;
      })
      .join("");
  }
}

function getUnlockedCount() {
  return parseInt(localStorage.getItem("cyberx_unlocked") || "1", 10);
}

window.selectModule = function (idx) {
  if (idx >= getUnlockedCount()) {
    showToast("Score 60%+ on the Quiz to unlock this module!");
    return;
  }
  currentModuleIdx = idx;
  renderModuleSidebar();
  renderModuleContent();
};

function renderModuleQuiz() {
  const quizBox = document.getElementById("moduleQuizBox");
  if (!quizBox) return;

  const questions = [
    { q: `Which concept is a core focus of ${CYBERX_DATA.modules[currentModuleIdx].title.replace(/^Module \d+:\s*/, "")}?`, opts: ["Security & Defense", "Ignoring Updates", "Sharing Passwords", "Disabling Firewalls"], ans: 0 },
    { q: "What is the primary goal of applying these cybersecurity practices?", opts: ["Increase risk", "Protect systems & data", "Slow down networks", "Expose credentials"], ans: 1 },
    { q: "Which habit best supports this module?", opts: ["Using default passwords", "Regular verification & least privilege", "Clicking unknown links", "Turning off encryption"], ans: 1 },
    { q: "In cybersecurity, who is responsible for following security policies?", opts: ["Only IT admins", "Everyone (People, Processes, Tech)", "Nobody", "Only hackers"], ans: 1 },
    { q: "What should you do if you spot a potential security issue?", opts: ["Ignore it", "Report & remediate responsibly", "Post it publicly", "Delete all logs"], ans: 1 }
  ];

  quizBox.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
      <h3><i class="fa-solid fa-clipboard-check" style="color:var(--electric-cyan);"></i> Module Quiz (10 Marks)</h3>
      <span class="badge">Pass: 6 / 10 to Unlock Next</span>
    </div>
    <form id="modQuizForm">
      ${questions
        .map(
          (item, qIdx) => `
        <div style="margin-bottom:1rem;">
          <p style="font-weight:600; font-size:0.92rem; margin-bottom:0.4rem;">${qIdx + 1}. ${item.q} (2 Marks)</p>
          ${item.opts
            .map(
              (opt, oIdx) => `
            <label style="display:block; font-size:0.86rem; color:var(--text-secondary); margin-bottom:0.25rem; cursor:pointer;">
              <input type="radio" name="mq_${qIdx}" value="${oIdx}" required /> ${opt}
            </label>`
            )
            .join("")}
        </div>`
        )
        .join("")}
      <button type="submit" class="btn btn-primary">Submit 10-Mark Quiz</button>
      <p id="modQuizResult" class="mono" style="margin-top:0.75rem; font-size:0.88rem;"></p>
    </form>
  `;

  document.getElementById("modQuizForm").addEventListener("submit", (e) => {
    e.preventDefault();
    let score = 0;
    questions.forEach((item, qIdx) => {
      const chosen = document.querySelector(`input[name="mq_${qIdx}"]:checked`);
      if (chosen && parseInt(chosen.value, 10) === item.ans) score += 2;
    });
    const resEl = document.getElementById("modQuizResult");
    if (score >= 6) {
      const nextUnlock = Math.min(CYBERX_DATA.modules.length, Math.max(getUnlockedCount(), currentModuleIdx + 2));
      localStorage.setItem("cyberx_unlocked", String(nextUnlock));
      resEl.style.color = "var(--accent-emerald)";
      resEl.textContent = `✓ Passed! Score: ${score} / 10. Next module unlocked!`;
      renderModuleSidebar();
      document.getElementById("nextModuleBtn").disabled = currentModuleIdx >= nextUnlock - 1;
    } else {
      resEl.style.color = "var(--accent-rose)";
      resEl.textContent = `✗ Score: ${score} / 10. You need at least 6 / 10 to unlock the next module.`;
    }
  });
}

function renderModuleContent() {
  const mod = CYBERX_DATA.modules[currentModuleIdx];
  const bookmarks = getBookmarks();
  const completed = getCompletedMods();
  const isBooked = bookmarks.includes(mod.id);
  const isDone = completed.includes(mod.id);

  document.getElementById("moduleTitle").textContent = mod.title;
  document.getElementById("moduleSummary").textContent = mod.summary;
  document.getElementById("moduleBody").innerHTML = mod.content;
  document.getElementById("moduleCounter").textContent = `${currentModuleIdx + 1} / ${CYBERX_DATA.modules.length}`;
  document.getElementById("moduleProgressBar").style.width = `${((currentModuleIdx + 1) / CYBERX_DATA.modules.length) * 100}%`;

  const bmBtn = document.getElementById("bookmarkBtn");
  bmBtn.innerHTML = isBooked ? '<i class="fa-solid fa-star"></i> Bookmarked' : '<i class="fa-regular fa-star"></i> Bookmark';

  const completeBtn = document.getElementById("completeModBtn");
  if (completeBtn) {
    completeBtn.innerHTML = isDone ? '<i class="fa-solid fa-circle-check"></i> Completed' : '<i class="fa-regular fa-circle-check"></i> Mark Complete';
  }

  document.getElementById("prevModuleBtn").disabled = currentModuleIdx === 0;
  const quizLink = document.getElementById("nextModuleBtn");
  if (quizLink) {
    quizLink.href = `quiz.html?mod=${currentModuleIdx}`;
    quizLink.onclick = () => localStorage.setItem("cyberx_active_mod", String(currentModuleIdx));
  }
}

// --- 7. Cyber Threats Library (threats.html) ---
function initThreats() {
  const grid = document.getElementById("threatsGrid");
  if (!grid || typeof CYBERX_DATA === "undefined") return;

  grid.innerHTML = CYBERX_DATA.threats
    .map(
      (t) => `
    <div class="card" id="${t.id}" style="cursor:pointer" onclick="openThreatModal('${t.id}')">
      <div class="card-title">${t.name} <span class="badge">${t.severity}</span></div>
      <p class="card-text">${t.short}</p>
      <p class="mono" style="font-size:0.78rem; color:var(--electric-cyan); margin-top:0.85rem;">Inspect details →</p>
    </div>`
    )
    .join("");

  const closeBtn = document.getElementById("closeModalBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      document.getElementById("threatModal").classList.remove("open");
    });
  }
}

window.openThreatModal = function (id) {
  const t = CYBERX_DATA.threats.find((item) => item.id === id);
  if (!t) return;
  document.getElementById("modalBody").innerHTML = `
    <span class="badge">${t.severity} Risk</span>
    <h2 style="margin:0.5rem 0 0.75rem;">${t.name}</h2>
    <p class="card-text" style="margin-bottom:1rem;">${t.definition}</p>
    <h4><i class="fa-solid fa-triangle-exclamation" style="color:var(--accent-amber)"></i> Warning Signs</h4>
    <ul class="card-text" style="padding-left:1.2rem; margin-bottom:1rem;">
      ${t.signs.map((s) => `<li>${s}</li>`).join("")}
    </ul>
    <h4><i class="fa-solid fa-shield-halved" style="color:var(--accent-emerald)"></i> Prevention Methods</h4>
    <ul class="card-text" style="padding-left:1.2rem;">
      ${t.prevention.map((p) => `<li>${p}</li>`).join("")}
    </ul>
  `;
  document.getElementById("threatModal").classList.add("open");
};

// --- 8. Interactive OSI Model (networking.html) ---
function initOSIModel() {
  const stack = document.getElementById("osiStack");
  if (!stack || typeof CYBERX_DATA === "undefined") return;

  stack.innerHTML = CYBERX_DATA.osiLayers
    .map(
      (layer, idx) => `
    <button class="osi-layer-btn ${idx === 0 ? "active" : ""}" onclick="selectOSILayer(${layer.num}, this)">
      <span>Layer ${layer.num}: ${layer.name}</span>
      <span class="badge">${layer.pdu}</span>
    </button>`
    )
    .join("");
  selectOSILayer(7, stack.querySelector(".osi-layer-btn"));
}

window.selectOSILayer = function (num, btnEl) {
  document.querySelectorAll(".osi-layer-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  const layer = CYBERX_DATA.osiLayers.find((l) => l.num === num);
  if (!layer) return;

  document.getElementById("osiDetailPanel").innerHTML = `
    <span class="section-tag">OSI Layer ${layer.num}</span>
    <h3 style="font-size:1.5rem; margin-bottom:0.75rem;">${layer.name}</h3>
    <p class="card-text" style="margin-bottom:1rem;"><strong>Function:</strong> ${layer.function}</p>
    <p class="card-text" style="margin-bottom:0.75rem;"><strong>Data Unit (PDU):</strong> <span class="badge badge-emerald">${layer.pdu}</span></p>
    <p class="card-text"><strong>Protocols &amp; Examples:</strong> <span class="mono" style="color:var(--electric-cyan);">${layer.protocols}</span></p>
  `;
};

// --- 9. Linux Command Reference (linux.html) ---
let activeLinuxCat = "All";

function initLinuxCenter() {
  const grid = document.getElementById("linuxGrid");
  const searchInput = document.getElementById("linuxSearchInput");
  if (!grid || !searchInput || typeof CYBERX_DATA === "undefined") return;

  document.querySelectorAll(".linux-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".linux-filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeLinuxCat = btn.dataset.cat;
      renderLinuxCommands(searchInput.value);
    });
  });

  searchInput.addEventListener("input", (e) => renderLinuxCommands(e.target.value));
  renderLinuxCommands("");
}

function renderLinuxCommands(query) {
  const grid = document.getElementById("linuxGrid");
  const q = query.toLowerCase().trim();
  const filtered = CYBERX_DATA.linuxCommands.filter((c) => {
    const matchCat = activeLinuxCat === "All" || c.category === activeLinuxCat;
    const matchText = c.cmd.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  grid.innerHTML = filtered
    .map(
      (c) => `
    <div class="cmd-card">
      <div>
        <span class="badge" style="margin-bottom:0.5rem;">${c.category}</span>
        <p class="card-text">${c.desc}</p>
      </div>
      <div class="cmd-code-box">
        <span>$ ${c.cmd}</span>
        <button class="copy-btn" onclick="copyCommand('${c.cmd.replace(/'/g, "\\'")}')">Copy</button>
      </div>
    </div>`
    )
    .join("");
}

window.copyCommand = function (cmd) {
  navigator.clipboard.writeText(cmd).then(() => showToast(`Copied: ${cmd}`));
};

// --- 10. Tools & Resources (resources.html) ---
let activeResCat = "All";

function initResources() {
  const grid = document.getElementById("resourcesGrid");
  const searchInput = document.getElementById("resSearchInput");
  if (!grid || !searchInput || typeof CYBERX_DATA === "undefined") return;

  document.querySelectorAll(".res-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".res-filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeResCat = btn.dataset.cat;
      renderResources(searchInput.value);
    });
  });

  searchInput.addEventListener("input", (e) => renderResources(e.target.value));
  renderResources("");
}

function renderResources(query) {
  const grid = document.getElementById("resourcesGrid");
  const q = query.toLowerCase().trim();
  const filtered = CYBERX_DATA.resources.filter((r) => {
    const matchCat = activeResCat === "All" || r.category === activeResCat;
    const matchText = r.name.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  grid.innerHTML = filtered
    .map(
      (r) => `
    <div class="card">
      <div class="tool-logo-banner"><img src="${r.logo}" alt="${r.name}" onerror="this.style.display='none'" /></div>
      <div class="card-title">${r.name} <span class="badge">${r.category}</span></div>
      <p class="card-text" style="margin-bottom:1.1rem;">${r.desc}</p>
      <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Official Website <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
    </div>`
    )
    .join("");
}
