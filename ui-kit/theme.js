"use strict";

// Load in the head so the first paint already uses the selected palette.
(() => {
  const key = "relay-ux:theme";
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  const valid = (value) => (value === "light" || value === "dark" ? value : null);
  let preference = null;
  try {
    preference = valid(localStorage.getItem(key));
  } catch {
    // Opening a local file or blocking storage still allows changes on this page.
  }

  function apply() {
    root.dataset.theme = preference || (system.matches ? "dark" : "light");
    document.querySelectorAll("relay-theme-toggle").forEach((el) => el.update?.());
    document.dispatchEvent(new CustomEvent("relay-theme-change", { detail: root.dataset.theme }));
  }
  apply();

  system.addEventListener("change", () => {
    if (!preference) apply();
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== key && event.key !== null) return;
    preference = valid(event.newValue);
    apply();
  });

  class RelayThemeToggle extends HTMLElement {
    connectedCallback() {
      if (!this.button) {
        this.button = document.createElement("button");
        this.button.type = "button";
        this.button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
          <path class="moon" d="M20.8 14.3A9.1 9.1 0 0 1 9.7 3.2 9 9 0 1 0 20.8 14.3Z"/>
          <g class="sun"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5"/></g>
        </svg>`;
        this.button.addEventListener("click", () => {
          preference = root.dataset.theme === "dark" ? "light" : "dark";
          apply();
          try {
            localStorage.setItem(key, preference);
          } catch {
            // The in-memory choice still applies until this document closes.
          }
        });
        this.append(this.button);
      }
      this.update();
    }
    update() {
      if (!this.button) return;
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      this.button.title = "Switch to " + next + " mode";
      this.button.setAttribute("aria-label", this.button.title);
    }
  }
  customElements.define("relay-theme-toggle", RelayThemeToggle);
})();
