// ==========================================================================
// CyberX - Industry Arsenal (Tools Dataset, Search, Filter & Modals)
// ==========================================================================

const TOOLS_DATASET = [
  {
    id: "wireshark",
    name: "Wireshark",
    category: "Network Analysis",
    url: "https://www.wireshark.org/",
    logo: "https://cdn.simpleicons.org/wireshark/1679A7",
    fallbackIcon: "fa-network-wired",
    description: "Network protocol analyzer for capturing and inspecting packets in real time.",
    purpose: "Deep packet inspection, protocol analysis, and network troubleshooting.",
    features: ["Network protocol analysis", "Packet inspection", "Real-time traffic analysis", "Network troubleshooting"],
    useCases: "Inspecting HTTP/DNS/TCP handshakes in university networking labs."
  },
  {
    id: "nmap",
    name: "Nmap",
    category: "Network Scanning",
    url: "https://nmap.org/",
    logo: "https://nmap.org/images/sitelogo-nmap.svg",
    fallbackIcon: "fa-radar",
    description: "Open-source utility for network discovery, port scanning, and security auditing.",
    purpose: "Discovering active hosts, open ports, and running services on authorized networks.",
    features: ["Network discovery", "Port and service identification", "Network inventory", "Authorized security auditing"],
    useCases: "Auditing open ports on a local VirtualBox lab machine."
  },
  {
    id: "virtualbox",
    name: "VirtualBox",
    category: "Virtualization",
    url: "https://www.virtualbox.org/",
    logo: "https://cdn.simpleicons.org/virtualbox/183A61",
    fallbackIcon: "fa-cubes",
    description: "Free hypervisor to safely run isolated virtual machines for cybersecurity labs.",
    purpose: "Creating isolated sandbox environments for testing operating systems and tools safely.",
    features: ["Virtual machine creation", "Operating system virtualization", "Isolated lab environments", "Snapshot management"],
    useCases: "Running Kali Linux safely inside Windows or macOS without affecting the host."
  },
  {
    id: "kali-linux",
    name: "Kali Linux",
    category: "Security OS",
    url: "https://www.kali.org/",
    logo: "https://cdn.simpleicons.org/kalilinux/557C94",
    fallbackIcon: "fa-dragon",
    description: "Debian-based Linux distribution packed with penetration testing and forensics tools.",
    purpose: "Providing a pre-configured Linux environment for authorized security testing and learning.",
    features: ["Linux-based security environment", "Security learning tools", "Digital forensics utilities", "Authorized penetration testing labs"],
    useCases: "Practicing Linux CLI, Nmap, and Wireshark in a dedicated security OS."
  },
  {
    id: "packet-tracer",
    name: "Cisco Packet Tracer",
    category: "Network Simulation",
    url: "https://www.netacad.com/courses/packet-tracer",
    logo: "https://cdn.simpleicons.org/cisco/1BA0D7",
    fallbackIcon: "fa-diagram-project",
    description: "Visual network simulation tool for practicing routing, switching, and topologies.",
    purpose: "Simulating routers, switches, and complex network topologies without physical hardware.",
    features: ["Network topology design", "Router and switch simulation", "Networking practice", "Network configuration learning"],
    useCases: "Building and testing Star, Mesh, and VLAN topologies for networking courses."
  },
  {
    id: "virustotal",
    name: "VirusTotal",
    category: "Threat Intelligence",
    url: "https://www.virustotal.com/",
    logo: "https://cdn.simpleicons.org/virustotal/394EFF",
    fallbackIcon: "fa-shield-virus",
    description: "Online service that analyzes suspicious files and URLs using multiple antivirus and security engines.",
    purpose: "Checking file hashes and URLs against multiple security engines for threat intelligence.",
    features: ["File analysis", "URL reputation checks", "Threat intelligence", "Security report viewing"],
    useCases: "Verifying whether a suspicious link or downloaded file is flagged by security engines."
  }
];

let activeToolCategory = "All";
let activeToolSearch = "";

document.addEventListener("DOMContentLoaded", () => {
  initToolFilters();
  initToolSearch();
  initToolModals();
  renderToolsGrid();
});

function initToolFilters() {
  document.querySelectorAll(".tool-cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tool-cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeToolCategory = btn.dataset.cat;
      renderToolsGrid();
    });
  });
}

function initToolSearch() {
  const input = document.getElementById("toolSearchInput");
  const clearBtn = document.getElementById("clearToolSearch");
  if (!input) return;

  input.addEventListener("input", () => {
    activeToolSearch = input.value.toLowerCase().trim();
    renderToolsGrid();
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      activeToolSearch = "";
      renderToolsGrid();
    });
  }
}

function renderToolsGrid() {
  const grid = document.getElementById("toolsDirectoryGrid");
  const countEl = document.getElementById("toolsMatchCount");
  if (!grid) return;

  const filtered = TOOLS_DATASET.filter((t) => {
    const matchCat = activeToolCategory === "All" || t.category === activeToolCategory;
    const q = activeToolSearch;
    const matchSearch =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.features.some((f) => f.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${TOOLS_DATASET.length} tools`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-tools-state" style="grid-column: 1 / -1;">
        <i class="fa-solid fa-magnifying-glass" style="font-size:2rem; color:var(--text-muted); margin-bottom:0.75rem;"></i>
        <p class="card-text">No tools found. Try another keyword or category.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (t) => `
    <div class="card tool-card">
      <div>
        <div class="tool-logo-banner">
          <img src="${t.logo}" alt="${t.name} logo" onerror="this.outerHTML='<i class=\\'fa-solid ${t.fallbackIcon}\\' style=\\'font-size:1.75rem; color:var(--primary-blue);\\'></i>'" />
        </div>
        <div class="card-title">${t.name} <span class="badge">${t.category}</span></div>
        <p class="card-text">${t.description}</p>
        <ul class="tool-features">
          ${t.features.map((f) => `<li><i class="fa-solid fa-check"></i> ${f}</li>`).join("")}
        </ul>
      </div>
      <div class="tool-card-actions">
        <a href="${t.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Official Website ↗</a>
        <button class="btn btn-outline" onclick="openToolModal('${t.id}')">Learn More</button>
      </div>
    </div>`
    )
    .join("");
}

function initToolModals() {
  const detailModal = document.getElementById("toolDetailModal");
  const closeDetail = document.getElementById("closeToolModal");
  if (detailModal && closeDetail) {
    closeDetail.addEventListener("click", () => detailModal.classList.remove("open"));
    detailModal.addEventListener("click", (e) => {
      if (e.target === detailModal) detailModal.classList.remove("open");
    });
  }

  const suggestModal = document.getElementById("suggestToolModal");
  const openSuggest = document.getElementById("openSuggestToolBtn");
  const closeSuggest = document.getElementById("closeSuggestModal");
  const suggestForm = document.getElementById("suggestToolForm");

  if (openSuggest && suggestModal) {
    openSuggest.addEventListener("click", () => suggestModal.classList.add("open"));
  }
  if (closeSuggest && suggestModal) {
    closeSuggest.addEventListener("click", () => suggestModal.classList.remove("open"));
    suggestModal.addEventListener("click", (e) => {
      if (e.target === suggestModal) suggestModal.classList.remove("open");
    });
  }

  if (suggestForm) {
    suggestForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sugName").value.trim();
      const cat = document.getElementById("sugCat").value.trim();
      const url = document.getElementById("sugUrl").value.trim();
      const desc = document.getElementById("sugDesc").value.trim();
      const status = document.getElementById("sugStatus");

      if (!name || !cat || !url.startsWith("http") || !desc) {
        status.style.color = "var(--accent-rose)";
        status.textContent = "Please fill all fields with a valid website URL (https://...).";
        return;
      }

      status.style.color = "var(--accent-emerald)";
      status.textContent = `✓ Thank you! "${name}" has been validated (frontend demo — not saved to a server).`;
      suggestForm.reset();
    });
  }
}

window.openToolModal = function (id) {
  const t = TOOLS_DATASET.find((item) => item.id === id);
  if (!t) return;

  document.getElementById("toolModalBody").innerHTML = `
    <div style="display:flex; align-items:center; gap:1rem; margin-bottom:1rem;">
      <div class="tool-logo-banner" style="margin-bottom:0;">
        <img src="${t.logo}" alt="${t.name}" onerror="this.outerHTML='<i class=\\'fa-solid ${t.fallbackIcon}\\' style=\\'font-size:1.75rem;\\'></i>'" />
      </div>
      <div>
        <span class="badge">${t.category}</span>
        <h2 style="margin-top:0.25rem;">${t.name}</h2>
      </div>
    </div>
    <p class="card-text" style="margin-bottom:0.75rem;"><strong>Description:</strong> ${t.description}</p>
    <p class="card-text" style="margin-bottom:0.75rem;"><strong>Main Purpose:</strong> ${t.purpose}</p>
    <p class="card-text" style="margin-bottom:0.75rem;"><strong>Educational Use Case:</strong> ${t.useCases}</p>
    <h4 style="margin-bottom:0.4rem;">Key Features</h4>
    <ul class="card-text" style="padding-left:1.2rem; margin-bottom:1.25rem;">
      ${t.features.map((f) => `<li>${f}</li>`).join("")}
    </ul>
    <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
      <a href="${t.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Official Website ↗</a>
      <button class="btn btn-outline" onclick="document.getElementById('toolDetailModal').classList.remove('open')">Close</button>
    </div>
  `;
  document.getElementById("toolDetailModal").classList.add("open");
};
