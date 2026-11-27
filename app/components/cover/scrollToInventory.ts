/**
 * Smooth-scroll to the inventory so its search bar lands just below the fixed top nav.
 * The nav's height varies (safe-area inset on iPhone, larger padding on desktop), so it
 * is measured instead of relying on a fixed scroll-margin.
 */
export function scrollToInventory() {
  const target = document.getElementById("inventario");
  if (!target) return;
  const nav = document.querySelector("header");
  const navHeight = nav ? nav.getBoundingClientRect().height : 0;
  const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}
