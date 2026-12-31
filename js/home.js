// ==========================================================================
// CyberX - Homepage Interactive Enhancements
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const badge = document.getElementById("homeProgressBadge");
  if (!badge || typeof CyberXStorage === "undefined") return;

  const state = CyberXStorage.load();
  if (state.passedModules.length > 0) {
    const pct = Number(((state.passedModules.length / 7) * 100).toFixed(2));
    badge.textContent = `Your Progress: ${state.passedModules.length} / 7 Modules (${pct}%)`;
    badge.style.display = "inline-block";
  }
});
