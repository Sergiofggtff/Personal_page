const sections = Array.from(document.querySelectorAll("main section[id]"));
const navLinks = Array.from(document.querySelectorAll(".nav a"));

function setActive(id) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function getCurrentSectionId() {
  const marker = window.innerHeight * 0.38;
  let current = sections[0]?.id;

  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= marker) {
      current = section.id;
    }
  }

  return current;
}

let ticking = false;

function updateActiveFromScroll() {
  if (ticking) return;

  ticking = true;
  window.requestAnimationFrame(() => {
    setActive(getCurrentSectionId());
    ticking = false;
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href")?.slice(1);
    const target = targetId ? document.getElementById(targetId) : null;
    if (!target) return;

    event.preventDefault();
    setActive(targetId);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${targetId}`);
  });
});

window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
window.addEventListener("resize", updateActiveFromScroll);
updateActiveFromScroll();
