// ==========================================================================
// CyberX LMS - Module-Based 10-MCQ Quiz Engine (One Question Per Page)
// ==========================================================================

let activeModNum = 1;
let currentQIdx = 0;
let selectedAnswers = [];

document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("quizContainer");
  if (!container) return;

  try {
    const res = await fetch("php/auth_check.php");
    if (res.ok) {
      const auth = await res.json();
      if (!auth.authenticated) {
        window.location.href = `login.php?redirect=${encodeURIComponent(window.location.href)}`;
        return;
      }
    }
  } catch {
    // Fallback if opened without PHP server
  }

  const params = new URLSearchParams(window.location.search);
  const modParam = Number(params.get("mod")) || 1;
  activeModNum = modParam >= 1 && modParam <= 7 ? modParam : 1;

  if (!CyberXStorage.isUnlocked(activeModNum)) {
    alert(`Module 0${activeModNum} is locked! Pass Module 0${activeModNum - 1} with 60%+ first.`);
    window.location.href = "learn.html";
    return;
  }

  startModuleQuiz();
});

function startModuleQuiz() {
  const mod = window.CYBERX_MODULES[activeModNum];
  currentQIdx = 0;
  selectedAnswers = Array(mod.mcqs.length).fill(null);
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const mod = window.CYBERX_MODULES[activeModNum];
  const questions = mod.mcqs;
  const container = document.getElementById("quizContainer");
  const progressBar = document.getElementById("quizProgressBar");
  const titleEl = document.getElementById("quizModuleTitle");

  if (titleEl) titleEl.textContent = `Module 0${mod.num}: ${mod.title} — Quiz`;
  if (progressBar) progressBar.style.width = `${Math.round(((currentQIdx + 1) / questions.length) * 100)}%`;

  const qObj = questions[currentQIdx];
  const chosen = selectedAnswers[currentQIdx];

  container.innerHTML = `
    <p class="mono" style="font-size:0.84rem; color:var(--electric-cyan); margin-bottom:0.6rem;">
      Question ${currentQIdx + 1} of ${questions.length}
    </p>
    <h3 style="font-size:1.2rem; margin-bottom:1.2rem;">${qObj.q}</h3>
    <div>
      ${qObj.opts
        .map(
          (opt, i) => `
        <button class="quiz-option-btn ${chosen === i ? "selected" : ""}" onclick="selectQuizOption(${i})">
          <span class="mono" style="color:var(--electric-cyan);">${String.fromCharCode(65 + i)}.</span>
          <span>${opt}</span>
        </button>`
        )
        .join("")}
    </div>
    <div class="quiz-nav-row">
      <button class="btn btn-outline" onclick="prevQuizQuestion()" ${currentQIdx === 0 ? "disabled" : ""}>← Previous</button>
      ${
        currentQIdx < questions.length - 1
          ? `<button class="btn btn-primary" onclick="nextQuizQuestion()">Next →</button>`
          : `<button class="btn btn-primary" onclick="submitModuleQuiz()">Submit Quiz ✓</button>`
      }
    </div>
  `;
}

window.selectQuizOption = function (optIdx) {
  selectedAnswers[currentQIdx] = optIdx;
  renderQuizQuestion();
};

window.prevQuizQuestion = function () {
  if (currentQIdx > 0) {
    currentQIdx--;
    renderQuizQuestion();
  }
};

window.nextQuizQuestion = function () {
  const mod = window.CYBERX_MODULES[activeModNum];
  if (currentQIdx < mod.mcqs.length - 1) {
    currentQIdx++;
    renderQuizQuestion();
  }
};

window.submitModuleQuiz = function () {
  if (selectedAnswers.includes(null)) {
    alert("Please answer all 10 questions before submitting.");
    return;
  }

  const mod = window.CYBERX_MODULES[activeModNum];
  const questions = mod.mcqs;
  let correctCount = 0;
  questions.forEach((q, i) => {
    if (selectedAnswers[i] === q.ans) correctCount++;
  });

  const incorrectCount = questions.length - correctCount;
  const pct = CyberXProgress.calcQuizPercentage(correctCount, questions.length);
  const passed = pct >= 60;

  CyberXStorage.recordQuizResult(activeModNum, pct);
  fetch("php/save_quiz.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      module_num: activeModNum,
      score: correctCount,
      total_questions: questions.length,
      percentage: pct
    })
  }).catch(() => {});
  const overall = CyberXProgress.getOverallStats();

  const reviewHtml = questions
    .map((q, i) => {
      const isCorrect = selectedAnswers[i] === q.ans;
      return `
      <div class="card" style="margin-top:0.85rem; border-color:${isCorrect ? "var(--accent-emerald)" : "var(--accent-rose)"};">
        <p style="font-weight:600; margin-bottom:0.3rem;">Q${i + 1}: ${q.q}</p>
        <p style="font-size:0.88rem; color:${isCorrect ? "var(--accent-emerald)" : "var(--accent-rose)"};">
          Your Answer: ${q.opts[selectedAnswers[i]]} ${isCorrect ? "✓" : `✗ (Correct: ${q.opts[q.ans]})`}
        </p>
        <p class="card-text" style="font-size:0.82rem; margin-top:0.25rem;">${q.exp}</p>
      </div>`;
    })
    .join("");

  const nextModBtn =
    passed && activeModNum < 7
      ? `<a href="module-0${activeModNum + 1}.html" class="btn btn-primary">Continue to Module 0${activeModNum + 1} →</a>`
      : passed && activeModNum === 7
      ? `<a href="learn.html" class="btn btn-primary">🎉 Course 100% Complete! View Dashboard</a>`
      : "";

  document.getElementById("quizContainer").innerHTML = `
    <div style="margin-bottom:1.25rem;">
      <span class="badge ${passed ? "badge-emerald" : ""}" style="margin-bottom:0.5rem;">
        ${passed ? "PASSED (≥ 60%)" : "FAILED (< 60%)"}
      </span>
      <h2 style="font-size:1.65rem; margin-bottom:0.5rem;">Score: ${pct}% (${correctCount} / ${questions.length})</h2>
      <p class="card-text">
        Total Questions: <strong>${questions.length}</strong> •
        Correct: <strong style="color:var(--accent-emerald);">${correctCount}</strong> •
        Incorrect: <strong style="color:var(--accent-rose);">${incorrectCount}</strong>
      </p>
      <p class="card-text" style="margin-top:0.4rem;">
        Overall Course Progress: <strong>${overall.completedCount} / 7 Modules (${overall.overallPct}%)</strong>
      </p>
    </div>
    <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-bottom:1.25rem;">
      <button class="btn btn-outline" onclick="startModuleQuiz()">Retry Quiz</button>
      ${nextModBtn}
      <a href="learn.html" class="btn btn-outline">Back to Dashboard</a>
    </div>
    <h3>Answer Review</h3>
    ${reviewHtml}
  `;
};
