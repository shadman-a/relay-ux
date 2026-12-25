const notice = document.querySelector(".notice");
let noticeTimer;
async function copyText(value, message) {
  try {
    await navigator.clipboard.writeText(value);
    notice.textContent = message;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => {
      notice.textContent = "";
    }, 2300);
  } catch {
    window.prompt("Copy the selected text", value);
  }
}
const states = [
  ["gray", "Pending", "The order is waiting for review."],
  ["orange", "1 mismatch", "The order shows 48 seats. The CRM shows 46."],
  ["ok", "4 of 4 matched", "All four fields match the order."],
];
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.hasAttribute("data-copy"))
    copyText(button.closest(".codeSample").querySelector("code").textContent, "Markup copied");
  if (button.dataset.value)
    copyText(button.dataset.value, "Copied " + button.dataset.value.toUpperCase());
  if (button.dataset.phase !== undefined) {
    document
      .querySelectorAll("[data-phase]")
      .forEach((el) => el.setAttribute("aria-pressed", el === button));
    const [tone, text, detail] = states[Number(button.dataset.phase)];
    const badge = document.getElementById("phase");
    badge.className = "tag " + tone;
    badge.textContent = text;
    document.getElementById("explain").textContent = detail;
    document.querySelector("#states pre code").textContent =
      `<span class="tag ${tone}" role="status">${text}</span>`;
  }
});

// Copy the selected values as scoped overrides, preserving the foreground opacity.
const example = document.querySelector("#glass");
const pane = example.querySelector(".boardingSample");
const finishes = example.querySelectorAll("[data-finish]");
const alpha = example.querySelector("#opacity");
const blurInput = example.querySelector("#blur");
const css = getComputedStyle(pane);
const contrast = matchMedia(
  "(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)",
);
example.querySelector(".glassMap").innerHTML = relayConcourse().replace(
  "<svg ",
  '<svg preserveAspectRatio="xMidYMid slice" ',
);
function renderGlass() {
  const opacity = Number(alpha.value) / 100;
  const blur = blurInput.value + "px";
  pane.style.setProperty("--glass-opacity", opacity);
  pane.style.setProperty("--glass-blur", blur);
  example.querySelector("#glassAlpha").textContent = alpha.value + "%";
  example.querySelector("#glassRadius").textContent = blurInput.value + " px";
  alpha.setAttribute("aria-valuetext", alpha.value + " percent");
  blurInput.setAttribute("aria-valuetext", blurInput.value + " pixels");
  const classes = pane.classList.contains("glass--ink") ? "glass glass--ink" : "glass";
  example.querySelector("#glassCode").textContent = `<div class="${classes}"
     style="--glass-opacity: ${opacity}; --glass-blur: ${blur};">
  Gate B16
</div>`;
}
function setFinish(name) {
  const tinted = name === "ink";
  finishes.forEach((button) => button.setAttribute("aria-pressed", button.dataset.finish === name));
  pane.classList.toggle("glass--ink", tinted);
  alpha.min = tinted ? 60 : 35;
  alpha.value = Math.round(100 * parseFloat(css.getPropertyValue(`--glass-${name}-opacity`)));
  blurInput.value = parseFloat(css.getPropertyValue(`--glass-${name}-blur`));
  renderGlass();
}
function checkMaterial() {
  const supportsBlur =
    CSS.supports("backdrop-filter", "blur(1px)") || CSS.supports("-webkit-backdrop-filter", "blur(1px)");
  example.querySelector("#solidNotice").hidden = supportsBlur && !contrast.matches;
}
finishes.forEach((button) => button.addEventListener("click", () => setFinish(button.dataset.finish)));
example.querySelector("#resetGlass").addEventListener("click", () => setFinish("ink"));
alpha.addEventListener("input", renderGlass);
blurInput.addEventListener("input", renderGlass);
contrast.addEventListener("change", checkMaterial);
checkMaterial();
setFinish("ink");

// Keep copied swatches in sync with the visible palette.
function refreshSwatches() {
  const styles = getComputedStyle(document.documentElement);
  document.querySelectorAll(".swatch").forEach((item) => {
    const name = item.querySelector("span").textContent.trim();
    const value = styles.getPropertyValue("--" + name).trim();
    item.dataset.value = value;
    item.setAttribute("aria-label", "Copy " + name + " " + value);
    item.querySelector("code").textContent = value.toUpperCase();
  });
}
document.addEventListener("relay-theme-change", refreshSwatches);
refreshSwatches();
