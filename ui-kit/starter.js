// Each instance owns its selection. Replace the sample calculation with your own data.
document.querySelectorAll("[data-approval]").forEach((root) => {
  const find = (selector) => root.querySelector(selector);
  const price = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const buttons = root.querySelectorAll("[data-rate]");
  const confirm = find("[data-confirm]"),
    undo = find("[data-undo]");
  const seats = 48;
  const monthlyRate = 50;
  const listPrice = seats * monthlyRate * 12;
  find(".reqL h3").textContent = seats + " seats × " + price.format(monthlyRate) + " × 12 months";
  const original = Number(find('[aria-pressed="true"]').dataset.rate);
  let rate = original;
  function select(value) {
    rate = value;
    const savings = (listPrice * rate) / 100;
    for (const item of buttons) item.setAttribute("aria-pressed", Number(item.dataset.rate) === rate);
    find("output").textContent = price.format(listPrice - savings);
    find("[data-saving]").textContent = price.format(savings) + " off the list price";
    confirm.textContent = `Approve ${rate}%`;
  }
  function resolve(done) {
    find(".req").hidden = done;
    find(".actions").hidden = done;
    find(".resolved").hidden = !done;
    find("[data-receipt]").textContent =
      `Mesa Works · ${rate}% off · ${find("output").textContent} per year`;
    (done ? undo : confirm).focus({ preventScroll: true });
  }
  buttons.forEach((item) => item.addEventListener("click", () => select(Number(item.dataset.rate))));
  find("[data-revert]").addEventListener("click", () => select(original));
  confirm.addEventListener("click", () => resolve(true));
  undo.addEventListener("click", () => resolve(false));
  select(original);
});
