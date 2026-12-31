// ==========================================================================
// CyberX - Cyber Threats Library & 5-Question Knowledge Check
// ==========================================================================

const THREAT_CATEGORIES = [
  {
    id: "malware",
    title: "Malware",
    category: "Malicious Software",
    icon: "fa-bug",
    short: "Software intentionally designed to damage, disrupt, or gain unauthorized access to systems.",
    subtypes: ["Virus", "Worm", "Trojan", "Ransomware", "Spyware"],
    definition: "Malware (malicious software) is an umbrella term covering viruses, worms, trojans, ransomware, and spyware.",
    impact: "Can corrupt files, steal sensitive data, slow down devices, or lock users out of their own systems.",
    example: "Downloading a fake 'free PDF converter' that silently installs a Trojan in the background.",
    signs: ["Unexpected system slowdowns or crashes", "Unknown programs running in Task Manager", "Disabled antivirus software"],
    prevention: ["Use reputable endpoint protection/antivirus", "Avoid pirated or unverified downloads", "Keep OS and applications updated"]
  },
  {
    id: "phishing",
    title: "Phishing",
    category: "Deceptive Messaging",
    icon: "fa-envelope-open-text",
    short: "Deceptive emails, messages, or fake websites that trick users into revealing sensitive information.",
    subtypes: ["Email Phishing", "Spear Phishing", "Fake Websites", "SMS Scams"],
    definition: "Phishing is a social engineering technique where attackers impersonate trusted organizations to steal credentials or deliver malware.",
    impact: "Leads to compromised accounts, financial loss, and unauthorized access to personal or corporate networks.",
    example: "An urgent email claiming your university account will be suspended unless you log in via a lookalike link.",
    signs: ["Urgent or threatening language", "Mismatched sender email domain", "Misspelled URLs"],
    prevention: ["Verify the sender's email address carefully", "Never click unexpected login links", "Enable Multi-Factor Authentication (MFA)"]
  },
  {
    id: "dos-ddos",
    title: "DoS and DDoS",
    category: "Availability Attack",
    icon: "fa-server",
    short: "Overwhelming a server or network with massive traffic so legitimate users cannot access it.",
    subtypes: ["Denial of Service", "Distributed DoS", "Availability Risks"],
    definition: "Denial of Service (DoS) and Distributed Denial of Service (DDoS) flood a target's bandwidth or resources to disrupt availability.",
    impact: "Websites, online portals, and services become slow or completely unreachable for legitimate users.",
    example: "A botnet of compromised IoT devices sending millions of requests per second to a web server.",
    signs: ["Sudden unexplained traffic spikes", "Service timeouts or 503 errors", "Maxed-out server CPU or bandwidth"],
    prevention: ["Use DDoS mitigation / CDN services", "Configure rate limiting", "Use redundant load-balanced servers"]
  },
  {
    id: "password-attacks",
    title: "Password Attacks",
    category: "Credential Compromise",
    icon: "fa-key",
    short: "Attempts to gain unauthorized access by guessing, cracking, or reusing stolen passwords.",
    subtypes: ["Credential Theft", "Password Reuse", "Weak Passwords", "Account Compromise"],
    definition: "Password attacks exploit weak, common, or reused passwords through automated guessing or leaked credential databases.",
    impact: "Attackers gain full access to email, banking, or academic accounts and can pivot to other services.",
    example: "Using the same password for a forum and your email; when the forum is breached, attackers log into your email.",
    signs: ["Multiple failed login alerts", "Logins from unfamiliar locations", "Unexpected password reset emails"],
    prevention: ["Use unique 14+ character passwords", "Use a Password Manager", "Enable MFA on every account"]
  },
  {
    id: "mitm",
    title: "Man-in-the-Middle (MitM)",
    category: "Traffic Interception",
    icon: "fa-user-secret",
    short: "Intercepting communication between two parties on insecure networks to steal or alter data.",
    subtypes: ["Communication Interception", "Insecure Networks", "Confidentiality Risks"],
    definition: "A Man-in-the-Middle attack occurs when an attacker secretly relays or intercepts data between a user and a service.",
    impact: "Exposes sensitive data such as login credentials, session cookies, and financial details.",
    example: "Connecting to an unencrypted public Wi-Fi hotspot where an attacker intercepts plain HTTP traffic.",
    signs: ["Browser SSL/TLS certificate warnings", "Unexpected redirections to HTTP", "Unfamiliar Wi-Fi network names"],
    prevention: ["Always use HTTPS websites", "Use a trusted VPN on public Wi-Fi", "Avoid sensitive transactions on open networks"]
  },
  {
    id: "insider-threats",
    title: "Insider Threats",
    category: "Internal Risk",
    icon: "fa-users-slash",
    short: "Security risks originating from within an organization, either maliciously or accidentally.",
    subtypes: ["Malicious Insiders", "Accidental Exposure", "Unauthorized Sharing"],
    definition: "Insider threats involve employees, contractors, or partners who misuse their authorized access or make accidental mistakes.",
    impact: "Can result in data leaks, intellectual property theft, or unintentional exposure of sensitive records.",
    example: "An employee accidentally emailing a confidential student spreadsheet to the wrong external recipient.",
    signs: ["Unusual data downloads outside work hours", "Accessing files unrelated to job role", "Sharing credentials with coworkers"],
    prevention: ["Enforce Principle of Least Privilege", "Conduct regular security awareness training", "Monitor and audit access logs"]
  },
  {
    id: "social-engineering",
    title: "Social Engineering",
    category: "Human Manipulation",
    icon: "fa-masks-theater",
    short: "Manipulating human psychology rather than technical flaws to bypass security controls.",
    subtypes: ["Pretexting", "Baiting", "Impersonation", "Human Manipulation"],
    definition: "Social engineering exploits trust, fear, or curiosity to trick people into breaking normal security procedures.",
    impact: "Even well-secured technical systems can be compromised if a user is tricked into handing over access.",
    example: "A caller impersonating IT support and asking an employee to read out their MFA code.",
    signs: ["Requests to bypass standard verification", "Too-good-to-be-true offers", "High-pressure urgency"],
    prevention: ["Verify identities through official channels", "Never share OTPs or passwords", "Provide ongoing security training"]
  },
  {
    id: "zero-day",
    title: "Zero-Day Threats",
    category: "Unpatched Flaws",
    icon: "fa-bolt",
    short: "Threats that exploit previously unknown software vulnerabilities before a patch is available.",
    subtypes: ["Unknown Vulnerabilities", "Unpatched Software", "Update Importance"],
    definition: "A zero-day vulnerability is a software flaw unknown to the vendor, giving defenders 'zero days' to prepare before exploitation.",
    impact: "Can bypass traditional signature-based antivirus until vendors release an emergency security patch.",
    example: "A newly discovered flaw in a web browser that is exploited before the vendor issues an update.",
    signs: ["Unusual application crashes", "Vendor emergency security advisories", "Unexpected network behavior"],
    prevention: ["Enable automatic OS and software updates", "Use behavior-based EDR/antivirus", "Apply defense-in-depth and network segmentation"]
  }
];

const THREAT_QUIZ = [
  {
    q: "Which threat involves tricking users into revealing credentials through fake emails or websites?",
    opts: ["DDoS", "Phishing", "Zero-Day", "Firewall"],
    ans: 1
  },
  {
    q: "What is a Vulnerability?",
    opts: ["A weakness in a system that could be exploited", "A potential danger", "A strong password", "An offline backup"],
    ans: 0
  },
  {
    q: "Which attack floods a server with traffic to disrupt its availability?",
    opts: ["DDoS", "Spyware", "Password Reuse", "Hashing"],
    ans: 0
  },
  {
    q: "What is the best defense against Man-in-the-Middle (MitM) attacks on public Wi-Fi?",
    opts: ["Using plain HTTP", "Using a trusted VPN and HTTPS", "Disabling antivirus", "Sharing passwords"],
    ans: 1
  },
  {
    q: "Why are regular software updates critical against Zero-Day and known threats?",
    opts: ["They patch security vulnerabilities", "They delete user files", "They disable MFA", "They slow down the network"],
    ans: 0
  }
];

let tQuizIdx = 0;
let tQuizAnswers = Array(THREAT_QUIZ.length).fill(null);

document.addEventListener("DOMContentLoaded", () => {
  renderThreatCards();
  initThreatModal();
  renderThreatQuiz();
});

function renderThreatCards() {
  const grid = document.getElementById("threatCategoriesGrid");
  if (!grid) return;

  grid.innerHTML = THREAT_CATEGORIES.map(
    (t) => `
    <div class="card threat-card" id="${t.id}">
      <div>
        <div class="card-icon"><i class="fa-solid ${t.icon}"></i></div>
        <div class="card-title">${t.title} <span class="badge">${t.category}</span></div>
        <p class="card-text">${t.short}</p>
        <ul class="threat-sublist">
          ${t.subtypes.map((s) => `<li>${s}</li>`).join("")}
        </ul>
      </div>
      <button class="btn btn-outline" onclick="openThreatDetail('${t.id}')">Learn More →</button>
    </div>`
  ).join("");
}

function initThreatModal() {
  const modal = document.getElementById("threatDetailModal");
  const closeBtn = document.getElementById("closeThreatModal");
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

window.openThreatDetail = function (id) {
  const t = THREAT_CATEGORIES.find((item) => item.id === id);
  if (!t) return;

  document.getElementById("threatModalBody").innerHTML = `
    <span class="badge" style="margin-bottom:0.5rem;">${t.category}</span>
    <h2 style="font-size:1.6rem; margin-bottom:0.75rem;">${t.title}</h2>
    <p class="card-text" style="margin-bottom:0.85rem;"><strong>Definition:</strong> ${t.definition}</p>
    <p class="card-text" style="margin-bottom:0.85rem;"><strong>How It Affects Systems:</strong> ${t.impact}</p>
    <div class="lesson-note" style="margin-bottom:1rem;">
      <strong>Educational Example:</strong> ${t.example}
    </div>
    <h4 style="margin-bottom:0.35rem;"><i class="fa-solid fa-triangle-exclamation" style="color:var(--accent-amber);"></i> Warning Signs</h4>
    <ul class="card-text" style="padding-left:1.2rem; margin-bottom:1rem;">
      ${t.signs.map((s) => `<li>${s}</li>`).join("")}
    </ul>
    <h4 style="margin-bottom:0.35rem;"><i class="fa-solid fa-shield-halved" style="color:var(--accent-emerald);"></i> Prevention Methods</h4>
    <ul class="card-text" style="padding-left:1.2rem; margin-bottom:1.25rem;">
      ${t.prevention.map((p) => `<li>${p}</li>`).join("")}
    </ul>
    <button class="btn btn-primary" onclick="document.getElementById('threatDetailModal').classList.remove('open')">Back / Close</button>
  `;
  document.getElementById("threatDetailModal").classList.add("open");
};

function renderThreatQuiz() {
  const container = document.getElementById("threatQuizContainer");
  const bar = document.getElementById("threatQuizBar");
  if (!container) return;

  if (bar) bar.style.width = `${Math.round(((tQuizIdx + 1) / THREAT_QUIZ.length) * 100)}%`;
  const qObj = THREAT_QUIZ[tQuizIdx];
  const chosen = tQuizAnswers[tQuizIdx];

  container.innerHTML = `
    <p class="mono" style="font-size:0.84rem; color:var(--electric-cyan); margin-bottom:0.5rem;">
      Question ${tQuizIdx + 1} of ${THREAT_QUIZ.length}
    </p>
    <h3 style="font-size:1.15rem; margin-bottom:1rem;">${qObj.q}</h3>
    <div>
      ${qObj.opts
        .map(
          (opt, i) => `
        <button class="quiz-option-btn ${chosen === i ? "selected" : ""}" onclick="selectThreatQuizOpt(${i})">
          <span class="mono" style="color:var(--electric-cyan);">${String.fromCharCode(65 + i)}.</span>
          <span>${opt}</span>
        </button>`
        )
        .join("")}
    </div>
    <div class="quiz-nav-row">
      <button class="btn btn-outline" onclick="prevThreatQuiz()" ${tQuizIdx === 0 ? "disabled" : ""}>← Previous</button>
      ${
        tQuizIdx < THREAT_QUIZ.length - 1
          ? `<button class="btn btn-primary" onclick="nextThreatQuiz()">Next →</button>`
          : `<button class="btn btn-primary" onclick="submitThreatQuiz()">Submit Quiz ✓</button>`
      }
    </div>
  `;
}

window.selectThreatQuizOpt = function (i) {
  tQuizAnswers[tQuizIdx] = i;
  renderThreatQuiz();
};

window.prevThreatQuiz = function () {
  if (tQuizIdx > 0) {
    tQuizIdx--;
    renderThreatQuiz();
  }
};

window.nextThreatQuiz = function () {
  if (tQuizIdx < THREAT_QUIZ.length - 1) {
    tQuizIdx++;
    renderThreatQuiz();
  }
};

window.submitThreatQuiz = function () {
  if (tQuizAnswers.includes(null)) {
    alert("Please answer all 5 questions before submitting.");
    return;
  }

  let correct = 0;
  THREAT_QUIZ.forEach((q, i) => {
    if (tQuizAnswers[i] === q.ans) correct++;
  });
  const pct = Math.round((correct / THREAT_QUIZ.length) * 100);

  const reviewHtml = THREAT_QUIZ.map((q, i) => {
    const ok = tQuizAnswers[i] === q.ans;
    return `
      <div class="card" style="margin-top:0.75rem; border-color:${ok ? "var(--accent-emerald)" : "var(--accent-rose)"};">
        <p style="font-weight:600; margin-bottom:0.25rem;">Q${i + 1}: ${q.q}</p>
        <p style="font-size:0.86rem; color:${ok ? "var(--accent-emerald)" : "var(--accent-rose)"};">
          Your Answer: ${q.opts[tQuizAnswers[i]]} ${ok ? "✓" : `✗ (Correct: ${q.opts[q.ans]})`}
        </p>
      </div>`;
  }).join("");

  document.getElementById("threatQuizContainer").innerHTML = `
    <h3 style="margin-bottom:0.4rem;">Knowledge Check Complete! Score: ${correct} / ${THREAT_QUIZ.length} (${pct}%)</h3>
    ${reviewHtml}
    <button class="btn btn-primary" style="margin-top:1.25rem;" onclick="retryThreatQuiz()">Retry Quiz</button>
  `;
};

window.retryThreatQuiz = function () {
  tQuizIdx = 0;
  tQuizAnswers = Array(THREAT_QUIZ.length).fill(null);
  renderThreatQuiz();
};
