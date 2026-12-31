// ==========================================================================
// CyberX - Resources Directory, Search, Filter, Glossary & Suggestion Form
// ==========================================================================

const RESOURCES_DATA = [
  { title: "NIST Cybersecurity Framework", category: "Fundamentals", source: "NIST", url: "https://www.nist.gov/cyberframework", desc: "Cybersecurity risk management guidance and framework.", keywords: "framework risk management standards" },
  { title: "CISA", category: "Fundamentals", source: "CISA.gov", url: "https://www.cisa.gov/", desc: "Cybersecurity guidance, alerts and defensive resources.", keywords: "alerts defensive advisories" },
  { title: "OWASP", category: "Web Security", source: "OWASP Foundation", url: "https://owasp.org/", desc: "Web application security resources and security projects.", keywords: "web top 10 xss sqli" },
  { title: "MITRE ATT&CK", category: "Ethical Hacking", source: "MITRE", url: "https://attack.mitre.org/", desc: "Knowledge base of adversary tactics and techniques for defensive security understanding.", keywords: "tactics techniques defense" },
  { title: "Cisco Networking Academy", category: "Networking", source: "Cisco", url: "https://www.netacad.com/", desc: "Networking and cybersecurity learning resources.", keywords: "networking routing switching" },
  { title: "Cloudflare Learning Center", category: "Networking", source: "Cloudflare", url: "https://www.cloudflare.com/learning/", desc: "Easy explanations of networking, internet and security concepts.", keywords: "dns ddos tls internet" },
  { title: "Cisco Skills for All", category: "Fundamentals", source: "Cisco", url: "https://skillsforall.com/", desc: "Technology and cybersecurity learning courses.", keywords: "courses beginner cybersecurity" },
  { title: "Microsoft Learn", category: "Fundamentals", source: "Microsoft", url: "https://learn.microsoft.com/", desc: "Technical learning documentation and training.", keywords: "documentation cloud identity" },
  { title: "Google Cybersecurity Resources", category: "Fundamentals", source: "Google", url: "https://grow.google/certificates/cybersecurity/", desc: "Cybersecurity learning and career information.", keywords: "career certificate beginner" },
  { title: "The Sleuth Kit", category: "Digital Forensics", source: "SleuthKit.org", url: "https://www.sleuthkit.org/", desc: "Digital investigation and forensic analysis resources.", keywords: "disk forensics filesystems" },
  { title: "Autopsy", category: "Digital Forensics", source: "Autopsy.com", url: "https://www.autopsy.com/", desc: "Digital forensics platform and documentation.", keywords: "forensics investigation evidence" },
  { title: "Krebs on Security", category: "Research", source: "KrebsOnSecurity", url: "https://krebsonsecurity.com/", desc: "Cybersecurity news, investigations and security awareness.", keywords: "news research investigations" },
  { title: "SANS Internet Storm Center", category: "Research", source: "SANS ISC", url: "https://isc.sans.edu/", desc: "Security monitoring, threat information and analysis.", keywords: "threat monitoring research" }
];

const GLOSSARY_TERMS = [
  { term: "Authentication", def: "Verifying the identity of a user, device, or system (e.g., passwords, MFA)." },
  { term: "Authorization", def: "Determining what an authenticated user is permitted to access or do." },
  { term: "Digital Signature", def: "A cryptographic mechanism that proves message authenticity and integrity." },
  { term: "Encryption", def: "Transforming readable plaintext into unreadable ciphertext using a key." },
  { term: "Exploit", def: "A piece of code or technique that takes advantage of a vulnerability." },
  { term: "Firewall", def: "A security system that monitors and filters incoming and outgoing network traffic." },
  { term: "Hashing", def: "A one-way mathematical function producing a fixed-length digest to verify integrity." },
  { term: "Intrusion Detection System", def: "A system (IDS) that monitors network or host activity for suspicious behavior." },
  { term: "Malware", def: "Malicious software—such as viruses, worms, trojans, and ransomware—built to cause harm." },
  { term: "Phishing", def: "Deceptive emails or messages designed to trick users into revealing sensitive data." },
  { term: "Threat", def: "Any potential danger that can exploit a vulnerability and cause harm." },
  { term: "Vulnerability", def: "A weakness or flaw in a system, software, or process that could be exploited." }
];

let activeResCat = "All Resources";
let activeResSearch = "";

document.addEventListener("DOMContentLoaded", () => {
  initResFilters();
  initResSearch();
  renderResourcesList();
  initGlossary();
  initSuggestResourceForm();
});

function initResFilters() {
  document.querySelectorAll(".res-cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".res-cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeResCat = btn.dataset.cat;
      renderResourcesList();
    });
  });
}

function initResSearch() {
  const input = document.getElementById("resPageSearch");
  const clearBtn = document.getElementById("clearResFilters");
  if (!input) return;

  input.addEventListener("input", () => {
    activeResSearch = input.value.toLowerCase().trim();
    renderResourcesList();
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      activeResSearch = "";
      activeResCat = "All Resources";
      document.querySelectorAll(".res-cat-btn").forEach((b) => b.classList.remove("active"));
      const allBtn = document.querySelector('.res-cat-btn[data-cat="All Resources"]');
      if (allBtn) allBtn.classList.add("active");
      renderResourcesList();
    });
  }
}

function renderResourcesList() {
  const grid = document.getElementById("recommendedResGrid");
  const countEl = document.getElementById("resCountLabel");
  if (!grid) return;

  const filtered = RESOURCES_DATA.filter((r) => {
    const matchCat = activeResCat === "All Resources" || r.category === activeResCat;
    const q = activeResSearch;
    const matchQ =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.desc.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.source.toLowerCase().includes(q) ||
      r.keywords.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (countEl) countEl.textContent = `Showing ${filtered.length} of ${RESOURCES_DATA.length} resources`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1; text-align:center;"><p class="card-text">No matching resources found. Try another keyword or clear filters.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (r) => `
    <div class="card" style="display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.5rem;">
          <span class="badge">${r.category}</span>
          <span class="mono" style="font-size:0.75rem; color:var(--text-muted);">${r.source}</span>
        </div>
        <div class="card-title">${r.title}</div>
        <p class="card-text" style="margin-bottom:1.1rem;">${r.desc}</p>
      </div>
      <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Visit Resource ↗</a>
    </div>`
    )
    .join("");
}

function initGlossary() {
  const input = document.getElementById("glossarySearchInput");
  const clearBtn = document.getElementById("clearGlossaryBtn");
  renderGlossary("");

  if (input) {
    input.addEventListener("input", () => renderGlossary(input.value));
  }
  if (clearBtn && input) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      renderGlossary("");
    });
  }
}

function renderGlossary(query) {
  const grid = document.getElementById("glossaryGrid");
  if (!grid) return;
  const q = query.toLowerCase().trim();
  const filtered = GLOSSARY_TERMS.filter(
    (g) => g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1;"><p class="card-text">No glossary terms match "${q}".</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (g) => `
    <div class="card glossary-card">
      <div class="card-title">${g.term}</div>
      <p class="card-text">${g.def}</p>
    </div>`
    )
    .join("");
}

function initSuggestResourceForm() {
  const form = document.getElementById("suggestResForm");
  const status = document.getElementById("suggestResStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("resSubName").value.trim();
    const url = document.getElementById("resSubUrl").value.trim();
    const cat = document.getElementById("resSubCat").value.trim();
    const desc = document.getElementById("resSubDesc").value.trim();

    if (!name || !url.startsWith("http") || !cat || !desc) {
      status.style.color = "var(--accent-rose)";
      status.textContent = "✗ Please fill all fields with a valid URL (https://...).";
      return;
    }

    status.style.color = "var(--accent-emerald)";
    status.textContent = `✓ Thank you! "${name}" passed validation. (Frontend demo only — suggestions are not saved to a server.)`;
    form.reset();
  });
}
