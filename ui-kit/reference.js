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
