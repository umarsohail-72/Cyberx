// ==========================================================================
// CyberX LMS - Dashboard & Dedicated Lesson Page Controller
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("lmsDashboardGrid")) {
    renderLMSDashboard();
  }
  const lessonRoot = document.getElementById("lessonRoot");
  if (lessonRoot) {
    const modNum = Number(lessonRoot.dataset.module);
    initLessonPage(modNum);
  }
});

function renderLMSDashboard() {
  const grid = document.getElementById("lmsDashboardGrid");
  const stats = CyberXProgress.getOverallStats();
  const state = CyberXStorage.load();

  const overallBar = document.getElementById("overallProgressBar");
  const overallText = document.getElementById("overallProgressText");
  const heroPct = document.getElementById("heroProgressPct");
  if (overallBar) overallBar.style.width = `${stats.overallPct}%`;
  if (heroPct) heroPct.textContent = `${stats.overallPct}%`;
  if (overallText) {
    overallText.textContent = stats.isAllComplete
      ? `🎉 100% Complete! (${stats.completedCount} / ${stats.totalModules} Modules Passed)`
      : `${stats.completedCount} / ${stats.totalModules} Modules Completed (${stats.overallPct}%)`;
  }

  const icons = ["fa-shield-halved", "fa-key", "fa-triangle-exclamation", "fa-network-wired", "fa-lock", "fa-globe", "fa-user-shield"];
  grid.innerHTML = [1, 2, 3, 4, 5, 6, 7]
    .map((num, idx) => {
      const mod = window.CYBERX_MODULES[num];
      const unlocked = state.unlockedModules.includes(num);
      const passed = state.passedModules.includes(num);
      const bestScore = state.highestScores[num];

      const statusBadge = passed
        ? `<span class="badge badge-emerald">✓ Passed (${bestScore}%)</span>`
        : unlocked
        ? `<span class="badge">🔓 Unlocked</span>`
        : `<span class="badge" style="color:var(--accent-rose); border-color:var(--accent-rose);">🔒 Locked</span>`;

      return `
      <div class="htb-card ${unlocked ? "" : "locked"}" style="opacity:${unlocked ? "1" : "0.65"};" onclick="${unlocked ? `window.location.href='${mod.file}'` : `alert('Pass Module 0${num - 1} Quiz with 60%+ to unlock!')`}">
        <div class="htb-card-banner"><i class="fa-solid ${icons[idx]}"></i></div>
        <div class="htb-card-body">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.4rem;">
              <div class="htb-tags" style="margin-bottom:0;"><span>● MODULE 0${mod.num}</span><span>• ${mod.difficulty.toUpperCase()}</span></div>
              ${statusBadge}
            </div>
            <div style="font-weight:700; font-size:1.05rem; color:var(--text-white); margin-bottom:0.4rem;">${mod.title}</div>
            <p class="card-text" style="font-size:0.84rem;">${mod.description}</p>
          </div>
          <div class="htb-meta">
            <span><i class="fa-regular fa-clock"></i> ${mod.time} • 10 MCQs</span>
            <span style="color:var(--electric-cyan); font-weight:600;">${unlocked ? "Start →" : "🔒"}</span>
          </div>
        </div>
      </div>`;
    })
    .join("");
}

function initLessonPage(modNum) {
  if (!CyberXStorage.isUnlocked(modNum)) {
    alert(`Module 0${modNum} is locked! Pass Module 0${modNum - 1} with 60%+ first.`);
    window.location.href = "learn.html";
    return;
  }

  const mod = window.CYBERX_MODULES[modNum];
  if (!mod) return;

  const state = CyberXStorage.load();
  let topicIdx = state.lessonProgress[modNum] || 0;
  if (topicIdx >= mod.topics.length) topicIdx = 0;

  function renderTopic() {
    CyberXStorage.saveLessonTopic(modNum, topicIdx);
    const topic = mod.topics[topicIdx];
    const pct = Math.round(((topicIdx + 1) / mod.topics.length) * 100);

    document.getElementById("lessonHeader").innerHTML = `
      <span class="section-tag">Module 0${mod.num} • ${mod.difficulty} • ${mod.time}</span>
      <h1 style="font-size:1.85rem; margin-bottom:0.5rem;">${mod.title}</h1>
      <p class="card-text">${mod.description}</p>
      <div class="progress-track" style="margin-top:1rem;"><div class="progress-fill" style="width:${pct}%"></div></div>
    `;

    document.getElementById("lessonBody").innerHTML = `
      <h2 style="font-size:1.35rem; color:var(--electric-cyan); margin-bottom:0.75rem;">${topic.title}</h2>
      <p class="card-text" style="font-size:1rem; line-height:1.8; margin-bottom:1.25rem;">${topic.explanation}</p>
      <div class="card" style="margin-bottom:1rem;">
        <div class="card-title"><i class="fa-solid fa-lightbulb" style="color:var(--accent-amber);"></i> Real-World Example</div>
        <p class="card-text">${topic.example}</p>
      </div>
      <div class="lesson-note">
        <strong><i class="fa-solid fa-circle-info"></i> Important Note:</strong> ${topic.note}
      </div>
      ${
        topicIdx === mod.topics.length - 1
          ? `<div class="card" style="margin-top:1.25rem; border-color:var(--accent-emerald);">
              <div class="card-title">Module Summary</div>
              <p class="card-text">${mod.summary}</p>
            </div>`
          : ""
      }
    `;

    document.getElementById("topicCounter").textContent = `Topic ${topicIdx + 1} of ${mod.topics.length}`;
    document.getElementById("prevTopicBtn").disabled = topicIdx === 0;
    document.getElementById("nextTopicBtn").style.display = topicIdx < mod.topics.length - 1 ? "inline-flex" : "none";
    document.getElementById("startQuizBtn").href = `quiz.html?mod=${modNum}`;
  }

  document.getElementById("prevTopicBtn").addEventListener("click", () => {
    if (topicIdx > 0) {
      topicIdx--;
      renderTopic();
    }
  });

  document.getElementById("nextTopicBtn").addEventListener("click", () => {
    if (topicIdx < mod.topics.length - 1) {
      topicIdx++;
      renderTopic();
    }
  });

  renderTopic();
}
