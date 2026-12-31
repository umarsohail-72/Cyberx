// ==========================================================================
// CyberX - Global Navbar Search (Multi-Page)
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("globalSearchInput");
  const dropdown = document.getElementById("globalSearchResults");
  if (!input || !dropdown || typeof CYBERX_DATA === "undefined") return;

  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    if (!q) {
      dropdown.classList.remove("open");
      dropdown.innerHTML = "";
      return;
    }

    const results = [];

    CYBERX_DATA.modules.forEach((m, idx) => {
      if (m.title.toLowerCase().includes(q) || m.summary.toLowerCase().includes(q)) {
        results.push({ type: "Module", title: m.title, desc: m.summary, href: `learn.html?mod=${idx}` });
      }
    });

    CYBERX_DATA.threats.forEach((t) => {
      if (t.name.toLowerCase().includes(q) || t.short.toLowerCase().includes(q)) {
        results.push({ type: "Threat", title: t.name, desc: t.short, href: `threats.html#${t.id}` });
      }
    });

    CYBERX_DATA.linuxCommands.forEach((c) => {
      if (c.cmd.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)) {
        results.push({ type: "Linux CLI", title: c.cmd, desc: c.desc, href: "linux.html" });
      }
    });

    CYBERX_DATA.resources.forEach((r) => {
      if (r.name.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q)) {
        results.push({ type: "Resource", title: r.name, desc: r.desc, href: "resources.html" });
      }
    });

    if (results.length === 0) {
      dropdown.innerHTML = `<div class="search-item"><div class="search-item-desc">No matches found for "${q}"</div></div>`;
    } else {
      dropdown.innerHTML = results
        .slice(0, 8)
        .map(
          (r) => `
        <a class="search-item" href="${r.href}">
          <div class="search-item-type">${r.type}</div>
          <div class="search-item-title">${r.title}</div>
          <div class="search-item-desc">${r.desc}</div>
        </a>`
        )
        .join("");
    }

    dropdown.classList.add("open");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrapper")) {
      dropdown.classList.remove("open");
    }
  });
});
