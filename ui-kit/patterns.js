"use strict";
(() => {
  const globe = document.querySelector("#mapDemo");
  const selector = document.querySelector("#mapSite");
  const options = document.querySelectorAll("[data-projection]");
  const points = [
    { id: 0, name: "Johannesburg", coords: [28, -26.2], value: 300 },
    { id: 1, name: "Nairobi", coords: [36.8, -1.3], value: 710 },
    { id: 2, name: "New York", coords: [-74, 40.7], value: 850 },
    { id: 3, name: "London", coords: [-0.12, 51.5], value: 810 },
    { id: 4, name: "Singapore", coords: [103.8, 1.35], value: 850, planned: true },
    { id: 5, name: "Tokyo", coords: [139.7, 35.7], value: 770 },
    { id: 6, name: "Sydney", coords: [151.2, -33.9], value: 680 },
    { id: 7, name: "São Paulo", coords: [-46.6, -23.5], value: 920 },
  ];
  for (const p of points) selector.add(new Option(p.name, p.id));
  let flat = false;
  function showSite(id) {
    selector.value = id;
    globe.configure({ points, selected: id, center: points[id].coords, flat });
    document.querySelector("#mapResult").textContent = points[id].value + " L per week";
    for (const b of options) b.setAttribute("aria-pressed", flat === (b.dataset.projection === "map"));
  }
  globe.addEventListener("site-select", (e) => showSite(e.detail));
  selector.addEventListener("change", () => showSite(Number(selector.value)));
  options.forEach((b) =>
    b.addEventListener("click", () => {
      flat = b.dataset.projection === "map";
      showSite(Number(selector.value));
    }),
  );
  showSite(0);

  const minutes = new RelayBudget([
    { id: "reply", name: "Reply to Qin", minutes: 2 },
    { id: "time", name: "Pick a time", minutes: 1 },
    { id: "plan", name: "Check the plan", minutes: 4 },
  ]);
  const list = document.querySelector("#fits");
  const undo = document.querySelector("#reverseTask");
  function showRemaining() {
    document.getElementById("dialKit").innerHTML = RelayDial(minutes.remaining, minutes.minutes);
    list.replaceChildren();
    document.querySelector("#left").textContent = minutes.remaining + " min left";
    for (const item of minutes.available) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "secondary";
      button.textContent = item.name + " · " + item.minutes + " min";
      button.addEventListener("click", () => {
        minutes.complete(item.id);
        showRemaining();
        (list.firstElementChild || undo).focus();
      });
      list.append(button);
    }
    if (!minutes.available.length) list.textContent = "Nothing else fits.";
    undo.disabled = !minutes.done.length;
  }
  undo.addEventListener("click", () => {
    minutes.undo();
    showRemaining();
    if (undo.disabled) list.firstElementChild.focus();
  });
  showRemaining();
})();
