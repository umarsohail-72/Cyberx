// ==========================================================================
// CyberX - Digital Forensics Types, Tools & 10-Question Knowledge Check
// ==========================================================================

const FORENSIC_TYPES = [
  {
    id: "computer-forensics",
    title: "Computer Forensics",
    icon: "fa-laptop-code",
    short: "Investigation of computers, storage devices, file systems, and operating system artifacts.",
    details: [
      "Investigation of computers and storage devices",
      "File system analysis and deleted-file recovery concepts",
      "Operating system artifacts (registry, event logs, timestamps)",
      "Proper evidence preservation using write-blockers and disk imaging"
    ]
  },
  {
    id: "network-forensics",
    title: "Network Forensics",
    icon: "fa-network-wired",
    short: "Analysis of network activity, traffic records, and logs to identify suspicious communications.",
    details: [
      "Analysis of network activity and packet captures",
      "Network traffic records and firewall/router logs",
      "Suspicious communication identification",
      "Network incident investigation and timeline reconstruction"
    ]
  },
  {
    id: "mobile-forensics",
    title: "Mobile Forensics",
    icon: "fa-mobile-screen",
    short: "Investigation of mobile devices, app data, call/message records, and device logs.",
    details: [
      "Investigation of smartphones and tablets",
      "Mobile application data and device logs",
      "Call and message records",
      "Mobile evidence preservation (Faraday bags, airplane mode)"
    ]
  },
  {
    id: "cloud-forensics",
    title: "Cloud Forensics",
    icon: "fa-cloud",
    short: "Investigation of cloud environments, activity logs, access records, and data integrity.",
    details: [
      "Investigation of cloud environments and virtual instances",
      "Cloud activity logs and IAM access records",
      "Cloud data integrity verification",
      "Shared responsibility and multi-tenant evidence collection challenges"
    ]
  },
  {
    id: "email-forensics",
    title: "Email Forensics",
    icon: "fa-envelope-open-text",
    short: "Email header analysis, sender verification, metadata, and phishing investigation.",
    details: [
      "Email header analysis (SPF, DKIM, DMARC)",
      "Sender verification and routing path inspection",
      "Email metadata and suspicious attachment analysis",
      "Phishing and business email compromise investigation"
    ]
  },
  {
    id: "memory-forensics",
    title: "Memory Forensics",
    icon: "fa-memory",
    short: "Analysis of volatile RAM, running processes, and system activity artifacts.",
    details: [
      "Analysis of volatile memory (RAM)",
      "Running process information and network connections",
      "System activity artifacts not stored on disk",
      "Importance of preserving volatile evidence before shutting down"
    ]
  }
];

const FORENSIC_TOOLS = [
  {
    id: "autopsy",
    name: "Autopsy",
    category: "Digital Forensics",
    icon: "fa-magnifying-glass",
    url: "https://www.autopsy.com/",
    desc: "Open-source digital forensics platform used for investigating computer systems and analyzing digital evidence.",
    purpose: "Graphical interface for disk image analysis, keyword searching, and timeline creation."
  },
  {
    id: "sleuthkit",
    name: "The Sleuth Kit",
    category: "Disk Forensics",
    icon: "fa-hard-drive",
    url: "https://www.sleuthkit.org/",
    desc: "Collection of command-line tools and libraries for examining disk images and file systems.",
    purpose: "Low-level file system analysis and artifact extraction."
  },
  {
    id: "volatility",
    name: "Volatility",
    category: "Memory Forensics",
    icon: "fa-memory",
    url: "https://volatilityfoundation.org/",
    desc: "Open-source framework for analyzing memory dumps during digital investigations.",
    purpose: "Extracting running processes, DLLs, and network sockets from RAM captures."
  },
  {
    id: "wireshark",
    name: "Wireshark",
    category: "Network Forensics",
    icon: "fa-network-wired",
    url: "https://www.wireshark.org/",
    desc: "Network protocol analyzer used to inspect and understand network communications.",
    purpose: "Analyzing PCAP files and network traffic during incident investigations."
  },
  {
    id: "ftk-imager",
    name: "FTK Imager",
    category: "Evidence Acquisition",
    icon: "fa-compact-disc",
    url: "https://www.exterro.com/ftk-imager",
    desc: "Digital evidence imaging and preview utility used in forensic workflows.",
    purpose: "Creating forensically sound disk images and generating hash values."
  },
  {
    id: "exiftool",
    name: "ExifTool",
    category: "Metadata Analysis",
    icon: "fa-file-image",
    url: "https://exiftool.org/",
    desc: "Tool for reading and analyzing metadata in images, documents and other file formats.",
    purpose: "Inspecting embedded camera, author, and timestamp metadata."
  }
];

const FORENSICS_QUIZ = [
  { q: "What is the primary goal of Digital Forensics?", opts: ["Deleting old files", "Identifying, preserving, and analyzing digital evidence", "Speeding up networks", "Disabling firewalls"], ans: 1, exp: "Digital forensics uncovers and preserves digital evidence for investigations." },
  { q: "Which type of forensics focuses on volatile RAM and running processes?", opts: ["Memory Forensics", "Email Forensics", "Cloud Forensics", "Mobile Forensics"], ans: 0, exp: "Memory forensics analyzes volatile RAM." },
  { q: "What is the first stage of the Digital Forensics Investigation Process?", opts: ["Reporting", "Identification", "Analysis", "Presentation"], ans: 1, exp: "Identification is the first stage." },
  { q: "Why is Preservation critical in digital forensics?", opts: ["To protect evidence from modification or loss", "To compress files", "To delete logs", "To speed up Wi-Fi"], ans: 0, exp: "Preservation ensures evidence remains unchanged." },
  { q: "What does Cryptographic Hashing (e.g., SHA-256) verify in forensics?", opts: ["Evidence integrity (unchanged state)", "Internet speed", "Screen resolution", "Battery life"], ans: 0, exp: "Hashing proves that collected evidence has not been altered." },
  { q: "What is the Chain of Custody?", opts: ["Documented history of evidence handling from collection to reporting", "A type of malware", "A network cable", "A password manager"], ans: 0, exp: "Chain of custody documents who handled evidence, when, and how." },
  { q: "Which tool is an open-source framework for analyzing memory dumps?", opts: ["Volatility", "ExifTool", "Wireshark", "Packet Tracer"], ans: 0, exp: "Volatility is used for memory forensics." },
  { q: "Which tool is used to read and analyze metadata in images and documents?", opts: ["ExifTool", "Nmap", "VirtualBox", "FTK Imager"], ans: 0, exp: "ExifTool inspects file metadata." },
  { q: "In Email Forensics, what is examined to verify the sender and routing path?", opts: ["Email headers and metadata", "Monitor brightness", "CPU temperature", "Printer queue"], ans: 0, exp: "Email headers contain routing and authentication metadata." },
  { q: "What must investigators have before examining personal or organizational devices?", opts: ["Proper legal authorization", "No permission needed", "Only a USB drive", "Social media access"], ans: 0, exp: "Legal authorization and privacy protection are mandatory." }
];

let fQuizIdx = 0;
let fQuizAnswers = Array(FORENSICS_QUIZ.length).fill(null);

document.addEventListener("DOMContentLoaded", () => {
  renderForensicTypes();
  renderForensicTools();
  initForensicModal();
  renderForensicsQuiz();
});

function renderForensicTypes() {
  const grid = document.getElementById("forensicTypesGrid");
  if (!grid) return;
  grid.innerHTML = FORENSIC_TYPES.map(
    (t) => `
    <div class="card" style="display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <div class="card-icon"><i class="fa-solid ${t.icon}"></i></div>
        <div class="card-title">${t.title}</div>
        <p class="card-text" style="margin-bottom:1rem;">${t.short}</p>
      </div>
      <button class="btn btn-outline" onclick="openForensicTypeModal('${t.id}')">Learn More →</button>
    </div>`
  ).join("");
}

function renderForensicTools() {
  const grid = document.getElementById("forensicToolsGrid");
  if (!grid) return;
  grid.innerHTML = FORENSIC_TOOLS.map(
    (t) => `
    <div class="card" style="display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <div class="card-icon"><i class="fa-solid ${t.icon}"></i></div>
        <div class="card-title">${t.name} <span class="badge">${t.category}</span></div>
        <p class="card-text" style="margin-bottom:1rem;">${t.desc}</p>
      </div>
      <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
        <a href="${t.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Official Website ↗</a>
        <button class="btn btn-outline" onclick="openForensicToolModal('${t.id}')">Learn More</button>
      </div>
    </div>`
  ).join("");
}

function initForensicModal() {
  const modal = document.getElementById("forensicModal");
  const closeBtn = document.getElementById("closeForensicModal");
  if (!modal || !closeBtn) return;
  closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

window.openForensicTypeModal = function (id) {
  const t = FORENSIC_TYPES.find((item) => item.id === id);
  if (!t) return;
  document.getElementById("forensicModalBody").innerHTML = `
    <h2 style="margin-bottom:0.75rem;">${t.title}</h2>
    <p class="card-text" style="margin-bottom:0.85rem;">${t.short}</p>
    <h4 style="margin-bottom:0.4rem;">Key Focus Areas</h4>
    <ul class="card-text" style="padding-left:1.2rem; margin-bottom:1.25rem;">
      ${t.details.map((d) => `<li>${d}</li>`).join("")}
    </ul>
    <button class="btn btn-primary" onclick="document.getElementById('forensicModal').classList.remove('open')">Close</button>
  `;
  document.getElementById("forensicModal").classList.add("open");
};

window.openForensicToolModal = function (id) {
  const t = FORENSIC_TOOLS.find((item) => item.id === id);
  if (!t) return;
  document.getElementById("forensicModalBody").innerHTML = `
    <span class="badge" style="margin-bottom:0.5rem;">${t.category}</span>
    <h2 style="margin-bottom:0.75rem;">${t.name}</h2>
    <p class="card-text" style="margin-bottom:0.75rem;"><strong>Description:</strong> ${t.desc}</p>
    <p class="card-text" style="margin-bottom:1.25rem;"><strong>Forensic Purpose:</strong> ${t.purpose}</p>
    <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
      <a href="${t.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Official Website ↗</a>
      <button class="btn btn-outline" onclick="document.getElementById('forensicModal').classList.remove('open')">Close</button>
    </div>
  `;
  document.getElementById("forensicModal").classList.add("open");
};

function renderForensicsQuiz() {
  const container = document.getElementById("forensicsQuizContainer");
  const bar = document.getElementById("forensicsQuizBar");
  if (!container) return;

  if (bar) bar.style.width = `${Math.round(((fQuizIdx + 1) / FORENSICS_QUIZ.length) * 100)}%`;
  const qObj = FORENSICS_QUIZ[fQuizIdx];
  const chosen = fQuizAnswers[fQuizIdx];

  container.innerHTML = `
    <p class="mono" style="font-size:0.84rem; color:var(--electric-cyan); margin-bottom:0.5rem;">
      Question ${fQuizIdx + 1} of ${FORENSICS_QUIZ.length}
    </p>
    <h3 style="font-size:1.15rem; margin-bottom:1rem;">${qObj.q}</h3>
    <div>
      ${qObj.opts
        .map(
          (opt, i) => `
        <button class="quiz-option-btn ${chosen === i ? "selected" : ""}" onclick="selectForensicOpt(${i})">
          <span class="mono" style="color:var(--electric-cyan);">${String.fromCharCode(65 + i)}.</span>
          <span>${opt}</span>
        </button>`
        )
        .join("")}
    </div>
    <div class="quiz-nav-row">
      <button class="btn btn-outline" onclick="prevForensicQuiz()" ${fQuizIdx === 0 ? "disabled" : ""}>← Previous</button>
      ${
        fQuizIdx < FORENSICS_QUIZ.length - 1
          ? `<button class="btn btn-primary" onclick="nextForensicQuiz()">Next →</button>`
          : `<button class="btn btn-primary" onclick="submitForensicQuiz()">Submit Quiz ✓</button>`
      }
    </div>
  `;
}

window.selectForensicOpt = function (i) {
  fQuizAnswers[fQuizIdx] = i;
  renderForensicsQuiz();
};

window.prevForensicQuiz = function () {
  if (fQuizIdx > 0) {
    fQuizIdx--;
    renderForensicsQuiz();
  }
};

window.nextForensicQuiz = function () {
  if (fQuizIdx < FORENSICS_QUIZ.length - 1) {
    fQuizIdx++;
    renderForensicsQuiz();
  }
};

window.submitForensicQuiz = function () {
  if (fQuizAnswers.includes(null)) {
    alert("Please answer all 10 questions before submitting.");
    return;
  }

  let correct = 0;
  FORENSICS_QUIZ.forEach((q, i) => {
    if (fQuizAnswers[i] === q.ans) correct++;
  });
  const incorrect = FORENSICS_QUIZ.length - correct;
  const pct = Math.round((correct / FORENSICS_QUIZ.length) * 100);

  const reviewHtml = FORENSICS_QUIZ.map((q, i) => {
    const ok = fQuizAnswers[i] === q.ans;
    return `
      <div class="card" style="margin-top:0.75rem; border-color:${ok ? "var(--accent-emerald)" : "var(--accent-rose)"};">
        <p style="font-weight:600; margin-bottom:0.25rem;">Q${i + 1}: ${q.q}</p>
        <p style="font-size:0.86rem; color:${ok ? "var(--accent-emerald)" : "var(--accent-rose)"};">
          Your Answer: ${q.opts[fQuizAnswers[i]]} ${ok ? "✓" : `✗ (Correct: ${q.opts[q.ans]})`}
        </p>
        <p class="card-text" style="font-size:0.82rem; margin-top:0.2rem;">${q.exp}</p>
      </div>`;
  }).join("");

  document.getElementById("forensicsQuizContainer").innerHTML = `
    <h3 style="margin-bottom:0.4rem;">Quiz Complete! Score: ${correct} / ${FORENSICS_QUIZ.length} (${pct}%)</h3>
    <p class="card-text" style="margin-bottom:1rem;">Correct: <strong>${correct}</strong> • Incorrect: <strong>${incorrect}</strong></p>
    ${reviewHtml}
    <button class="btn btn-primary" style="margin-top:1.25rem;" onclick="retryForensicQuiz()">Retry Quiz</button>
  `;
};

window.retryForensicQuiz = function () {
  fQuizIdx = 0;
  fQuizAnswers = Array(FORENSICS_QUIZ.length).fill(null);
  renderForensicsQuiz();
};
