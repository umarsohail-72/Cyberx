// ==========================================================================
// CyberX - Cryptography Techniques, Caesar Cipher Tool & 10-MCQ Quiz
// ==========================================================================

const CRYPTO_TECHNIQUES = [
  {
    id: "encryption",
    title: "Encryption",
    icon: "fa-lock",
    short: "Transforming readable plaintext into unreadable ciphertext using a key.",
    purpose: "Protects data confidentiality during storage and transmission.",
    example: "HTTPS encrypting your login password before sending it over Wi-Fi."
  },
  {
    id: "decryption",
    title: "Decryption",
    icon: "fa-lock-open",
    short: "Reversing ciphertext back into readable plaintext using the authorized key.",
    purpose: "Allows authorized recipients to read protected information.",
    example: "Your browser decrypting an HTTPS webpage using the session key."
  },
  {
    id: "key-exchange",
    title: "Key Exchange",
    icon: "fa-key",
    short: "Securely sharing cryptographic keys between two parties over an untrusted network.",
    purpose: "Establishes a shared secret without exposing it to eavesdroppers.",
    example: "Diffie-Hellman key agreement during a TLS handshake."
  },
  {
    id: "mac",
    title: "Message Authentication Code (MAC)",
    icon: "fa-stamp",
    short: "A short cryptographic tag generated using a secret key and message.",
    purpose: "Verifies both message integrity and authenticity.",
    example: "HMAC-SHA256 used in APIs to verify requests were not tampered with."
  },
  {
    id: "digital-sig",
    title: "Digital Signatures",
    icon: "fa-signature",
    short: "Signing a message hash with a sender's Private Key.",
    purpose: "Provides integrity, authentication, and non-repudiation.",
    example: "Software vendors signing installers so your OS trusts the publisher."
  },
  {
    id: "digital-cert",
    title: "Digital Certificates",
    icon: "fa-certificate",
    short: "An electronic document binding a public key to an entity's identity.",
    purpose: "Issued by Certificate Authorities (CAs) to prove website identity.",
    example: "The SSL/TLS certificate behind the padlock icon on HTTPS websites."
  }
];

const CRYPTO_QUIZ = [
  { q: "What is the readable original data before encryption called?", opts: ["Ciphertext", "Plaintext", "Hash Digest", "Signature"], ans: 1, exp: "Plaintext is the original readable data." },
  { q: "Which cryptography type uses the SAME key for encryption and decryption?", opts: ["Asymmetric", "Symmetric", "Hashing", "Encoding"], ans: 1, exp: "Symmetric-key cryptography uses one shared secret key." },
  { q: "Which symmetric algorithm is currently recommended for modern data encryption?", opts: ["DES", "AES", "MD5", "Caesar Cipher"], ans: 1, exp: "AES (Advanced Encryption Standard) is the recommended modern standard." },
  { q: "In Asymmetric cryptography, which key is kept strictly secret?", opts: ["Public Key", "Private Key", "Session ID", "Certificate"], ans: 1, exp: "The Private Key must never be shared." },
  { q: "What is a Hash Function's key property?", opts: ["It is easily reversible", "It is a one-way transformation producing a fixed-length digest", "It requires a shared secret key", "It compresses videos"], ans: 1, exp: "Hashing is one-way and produces a fixed-length digest." },
  { q: "Which hash function is recommended for modern integrity verification?", opts: ["MD5", "SHA-256", "DES", "ROT13"], ans: 1, exp: "SHA-256 is recommended; MD5 is insecure." },
  { q: "Which objective of cryptography ensures data has not been altered?", opts: ["Confidentiality", "Integrity", "Availability", "Compression"], ans: 1, exp: "Integrity detects unauthorized modification of data." },
  { q: "What does Non-Repudiation provide?", opts: ["Evidence of a message's origin and integrity", "Faster Wi-Fi", "Anonymous browsing", "Password storage"], ans: 0, exp: "Non-repudiation prevents a sender from denying they sent a signed message." },
  { q: "Which key is used to CREATE a Digital Signature?", opts: ["Sender's Private Key", "Sender's Public Key", "Receiver's Public Key", "No key"], ans: 0, exp: "A sender signs with their Private Key; anyone can verify with their Public Key." },
  { q: "Is Caesar Cipher secure for protecting real passwords?", opts: ["Yes, it is military-grade", "No, it is a historical educational cipher only", "Only with shift 3", "Yes, if used with HTTP"], ans: 1, exp: "Caesar Cipher is a simple historical cipher for learning only." }
];

let cQuizIdx = 0;
let cQuizAnswers = Array(CRYPTO_QUIZ.length).fill(null);

document.addEventListener("DOMContentLoaded", () => {
  renderTechniques();
  initTechModal();
  initCaesarTool();
  renderCryptoQuiz();
});

function renderTechniques() {
  const grid = document.getElementById("techniquesGrid");
  if (!grid) return;

  grid.innerHTML = CRYPTO_TECHNIQUES.map(
    (t) => `
    <div class="card" style="display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <div class="card-icon"><i class="fa-solid ${t.icon}"></i></div>
        <div class="card-title">${t.title}</div>
        <p class="card-text" style="margin-bottom:1rem;">${t.short}</p>
      </div>
      <button class="btn btn-outline" onclick="openTechModal('${t.id}')">Learn More →</button>
    </div>`
  ).join("");
}

function initTechModal() {
  const modal = document.getElementById("techModal");
  const closeBtn = document.getElementById("closeTechModal");
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

window.openTechModal = function (id) {
  const t = CRYPTO_TECHNIQUES.find((item) => item.id === id);
  if (!t) return;
  document.getElementById("techModalBody").innerHTML = `
    <h2 style="margin-bottom:0.75rem;">${t.title}</h2>
    <p class="card-text" style="margin-bottom:0.75rem;"><strong>Definition:</strong> ${t.short}</p>
    <p class="card-text" style="margin-bottom:0.75rem;"><strong>Purpose:</strong> ${t.purpose}</p>
    <div class="lesson-note" style="margin-bottom:1.25rem;"><strong>Example:</strong> ${t.example}</div>
    <button class="btn btn-primary" onclick="document.getElementById('techModal').classList.remove('open')">Close</button>
  `;
  document.getElementById("techModal").classList.add("open");
};

// --- Interactive Caesar Cipher Tool ---
function caesarShift(text, shift) {
  const s = ((shift % 26) + 26) % 26;
  return text.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch <= "Z" ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + s) % 26) + base);
  });
}

function initCaesarTool() {
  const input = document.getElementById("cipherInput");
  const shiftEl = document.getElementById("cipherShift");
  const output = document.getElementById("cipherOutput");
  const status = document.getElementById("cipherStatus");
  if (!input || !shiftEl || !output) return;

  function validate() {
    const text = input.value;
    const shift = parseInt(shiftEl.value, 10);
    if (!text.trim()) {
      status.style.color = "var(--accent-rose)";
      status.textContent = "Please enter some sample text first.";
      return null;
    }
    if (isNaN(shift) || shift < 1 || shift > 25) {
      status.style.color = "var(--accent-rose)";
      status.textContent = "Please enter a valid shift value between 1 and 25.";
      return null;
    }
    status.textContent = "";
    return { text, shift };
  }

  document.getElementById("encryptBtn").addEventListener("click", () => {
    const v = validate();
    if (!v) return;
    output.value = caesarShift(v.text, v.shift);
    status.style.color = "var(--accent-emerald)";
    status.textContent = `Encrypted with shift +${v.shift}.`;
  });

  document.getElementById("decryptBtn").addEventListener("click", () => {
    const v = validate();
    if (!v) return;
    output.value = caesarShift(v.text, -v.shift);
    status.style.color = "var(--accent-emerald)";
    status.textContent = `Decrypted with shift -${v.shift}.`;
  });

  document.getElementById("copyCipherBtn").addEventListener("click", () => {
    if (!output.value) return;
    navigator.clipboard.writeText(output.value).then(() => {
      status.style.color = "var(--electric-cyan)";
      status.textContent = "Output copied to clipboard!";
    });
  });

  document.getElementById("clearCipherBtn").addEventListener("click", () => {
    input.value = "";
    output.value = "";
    status.textContent = "";
  });
}

// --- 10-Question Cryptography Quiz ---
function renderCryptoQuiz() {
  const container = document.getElementById("cryptoQuizContainer");
  const bar = document.getElementById("cryptoQuizBar");
  if (!container) return;

  if (bar) bar.style.width = `${Math.round(((cQuizIdx + 1) / CRYPTO_QUIZ.length) * 100)}%`;
  const qObj = CRYPTO_QUIZ[cQuizIdx];
  const chosen = cQuizAnswers[cQuizIdx];

  container.innerHTML = `
    <p class="mono" style="font-size:0.84rem; color:var(--electric-cyan); margin-bottom:0.5rem;">
      Question ${cQuizIdx + 1} of ${CRYPTO_QUIZ.length}
    </p>
    <h3 style="font-size:1.15rem; margin-bottom:1rem;">${qObj.q}</h3>
    <div>
      ${qObj.opts
        .map(
          (opt, i) => `
        <button class="quiz-option-btn ${chosen === i ? "selected" : ""}" onclick="selectCryptoOpt(${i})">
          <span class="mono" style="color:var(--electric-cyan);">${String.fromCharCode(65 + i)}.</span>
          <span>${opt}</span>
        </button>`
        )
        .join("")}
    </div>
    <div class="quiz-nav-row">
      <button class="btn btn-outline" onclick="prevCryptoQuiz()" ${cQuizIdx === 0 ? "disabled" : ""}>← Previous</button>
      ${
        cQuizIdx < CRYPTO_QUIZ.length - 1
          ? `<button class="btn btn-primary" onclick="nextCryptoQuiz()">Next →</button>`
          : `<button class="btn btn-primary" onclick="submitCryptoQuiz()">Submit Quiz ✓</button>`
      }
    </div>
  `;
}

window.selectCryptoOpt = function (i) {
  cQuizAnswers[cQuizIdx] = i;
  renderCryptoQuiz();
};

window.prevCryptoQuiz = function () {
  if (cQuizIdx > 0) {
    cQuizIdx--;
    renderCryptoQuiz();
  }
};

window.nextCryptoQuiz = function () {
  if (cQuizIdx < CRYPTO_QUIZ.length - 1) {
    cQuizIdx++;
    renderCryptoQuiz();
  }
};

window.submitCryptoQuiz = function () {
  if (cQuizAnswers.includes(null)) {
    alert("Please answer all 10 questions before submitting.");
    return;
  }

  let correct = 0;
  CRYPTO_QUIZ.forEach((q, i) => {
    if (cQuizAnswers[i] === q.ans) correct++;
  });
  const incorrect = CRYPTO_QUIZ.length - correct;
  const pct = Math.round((correct / CRYPTO_QUIZ.length) * 100);

  const reviewHtml = CRYPTO_QUIZ.map((q, i) => {
    const ok = cQuizAnswers[i] === q.ans;
    return `
      <div class="card" style="margin-top:0.75rem; border-color:${ok ? "var(--accent-emerald)" : "var(--accent-rose)"};">
        <p style="font-weight:600; margin-bottom:0.25rem;">Q${i + 1}: ${q.q}</p>
        <p style="font-size:0.86rem; color:${ok ? "var(--accent-emerald)" : "var(--accent-rose)"};">
          Your Answer: ${q.opts[cQuizAnswers[i]]} ${ok ? "✓" : `✗ (Correct: ${q.opts[q.ans]})`}
        </p>
        <p class="card-text" style="font-size:0.82rem; margin-top:0.2rem;">${q.exp}</p>
      </div>`;
  }).join("");

  document.getElementById("cryptoQuizContainer").innerHTML = `
    <h3 style="margin-bottom:0.4rem;">Quiz Complete! Score: ${correct} / ${CRYPTO_QUIZ.length} (${pct}%)</h3>
    <p class="card-text" style="margin-bottom:1rem;">Correct: <strong>${correct}</strong> • Incorrect: <strong>${incorrect}</strong></p>
    ${reviewHtml}
    <button class="btn btn-primary" style="margin-top:1.25rem;" onclick="retryCryptoQuiz()">Retry Quiz</button>
  `;
};

window.retryCryptoQuiz = function () {
  cQuizIdx = 0;
  cQuizAnswers = Array(CRYPTO_QUIZ.length).fill(null);
  renderCryptoQuiz();
};
