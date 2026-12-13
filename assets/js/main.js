const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const menuHeading = primaryNav.querySelector(".menu-heading");
const menuClose = menuHeading.querySelector(".menu-close");
const desktopLayout = window.matchMedia("(min-width: 1024px)");

function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  primaryNav.hidden = !desktopLayout.matches && !open;
  primaryNav.classList.toggle("is-menu-panel", !desktopLayout.matches && open);
  menuHeading.hidden = !open;
}

function closeMenu() {
  const restoreFocus = primaryNav.contains(document.activeElement);
  setMenuOpen(false);
  if (restoreFocus) menuToggle.focus();
}

function resetMenuForLayout() {
  const active = document.activeElement;
  if (!desktopLayout.matches) {
    menuToggle.hidden = false;
    if (primaryNav.contains(active)) menuToggle.focus();
    setMenuOpen(false);
  } else {
    setMenuOpen(false);
    if (active === menuToggle || active === menuClose) {
      primaryNav.querySelector('[aria-current="page"]').focus();
    }
    menuToggle.hidden = true;
  }
}

menuToggle.addEventListener("click", () => {
  if (menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
  } else {
    setMenuOpen(true);
    menuClose.focus();
  }
});

menuClose.addEventListener("click", closeMenu);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !event.defaultPrevented &&
      menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
  }
});

document.addEventListener("click", (event) => {
  if (menuToggle.getAttribute("aria-expanded") === "true" &&
      !primaryNav.contains(event.target) && !menuToggle.contains(event.target)) {
    closeMenu();
    const active = document.activeElement;
    if (active === document.body || active.id === "main") {
      menuToggle.focus({ preventScroll: true });
    }
  }
});

primaryNav.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link || desktopLayout.matches || event.defaultPrevented ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const destination = new URL(link.href);
  closeMenu();
  if (destination.pathname === location.pathname && destination.hash) {
    const heading = document.getElementById(destination.hash.slice(1));
    heading?.focus({ preventScroll: true });
  }
});

desktopLayout.addEventListener("change", resetMenuForLayout);
resetMenuForLayout();

const demoDialog = document.querySelector("#demo-dialog");

if (typeof demoDialog?.showModal === "function") {
  const demoOpen = document.querySelector("#demo-open");
  const confirmation = document.querySelector("#demo-confirm");
  const result = document.querySelector("#demo-result");
  const confirmTitle = document.querySelector("#demo-confirm-title");
  const resultTitle = document.querySelector("#demo-result-title");

  demoOpen.addEventListener("click", () => {
    confirmation.hidden = false;
    result.hidden = true;
    demoDialog.setAttribute("aria-labelledby", confirmTitle.id);
    demoDialog.showModal();
    demoDialog.scrollTop = 0;
    confirmTitle.focus();
  });

  document.querySelector("#demo-complete").addEventListener("click", () => {
    confirmation.hidden = true;
    result.hidden = false;
    demoDialog.setAttribute("aria-labelledby", resultTitle.id);
    demoDialog.scrollTop = 0;
    resultTitle.focus();
  });

  document.querySelector("#demo-back").addEventListener("click", () => demoDialog.close());
  document.querySelector("#demo-close").addEventListener("click", () => demoDialog.close());
  demoDialog.addEventListener("close", () => demoOpen.focus());
  demoOpen.hidden = false;
}
