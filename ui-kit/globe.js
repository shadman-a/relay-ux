"use strict";
// A local, dependency-bundled map. The host owns selection and provides a keyboard-accessible list.
class RelayGlobe extends HTMLElement {
  constructor() {
    super();
    this.grid = RelayGeo.geoGraticule10();
    this.addEventListener("pointerdown", (event) => this.startDrag(event));
    this.addEventListener("pointermove", (event) => this.moveDrag(event));
    this.addEventListener("pointerup", (event) => this.endDrag(event));
    this.addEventListener("pointercancel", () => {
      this.drag = null;
    });
    this.addEventListener("keydown", (event) => {
      const direction = {
        ArrowLeft: [-25, 0],
        ArrowRight: [25, 0],
        ArrowUp: [0, 15],
        ArrowDown: [0, -15],
      }[event.key];
      if (!this.flat && direction) {
        event.preventDefault();
        this.turn(...direction);
      }
    });
  }
  configure({ points, selected, center, flat = false }) {
    this.points = points;
    this.selected = selected;
    this.center = center.slice();
    this.flat = flat;
    this.tabIndex = flat ? -1 : 0;
    this.setAttribute("role", "img");
    this.setAttribute(
      "aria-label",
      flat
        ? "World map. Pick a location from the site list."
        : "Globe. Drag or use the arrow keys to rotate. Select a site from the list or tap a point.",
    );
    this.draw();
  }
  startDrag(e) {
    if (e.button !== 0 || !e.isPrimary) return;
    const hit = e.target.closest("[data-point]");
    this.drag = {
      id: e.pointerId,
      point: hit ? Number(hit.dataset.point) : null,
      x: e.clientX,
      y: e.clientY,
      center: this.center.slice(),
      moved: false,
    };
    this.setPointerCapture(e.pointerId);
  }
  moveDrag(e) {
    const drag = this.drag;
    if (!drag || drag.id !== e.pointerId || this.flat) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    const speed = 145 / Math.min(this.clientWidth, this.clientHeight);
    this.turn(-dx * speed, dy * speed, drag.center);
  }
  endDrag(e) {
    const drag = this.drag;
    this.drag = null;
    if (!drag || drag.id !== e.pointerId || drag.moved || drag.point === null) return;
    this.dispatchEvent(
      new CustomEvent("site-select", { detail: this.points[drag.point].id, bubbles: true }),
    );
  }
  turn(lon, lat, from = this.center) {
    this.center = [
      ((((from[0] + lon) % 360) + 540) % 360) - 180,
      Math.max(-80, Math.min(80, from[1] + lat)),
    ];
    this.draw();
    this.dispatchEvent(new CustomEvent("globe-turn", { detail: this.center.slice(), bubbles: true }));
  }
  draw() {
    const g = RelayGeo;
    const flat = this.flat;
    const projection = flat
      ? g
          .geoEquirectangular()
          .scale(940 / Math.PI / 2)
          .translate([480, 270])
          .clipExtent([
            [0, 0],
            [960, 436],
          ])
      : g
          .geoOrthographic()
          .scale(228)
          .translate([260, 250])
          .rotate([-this.center[0], -this.center[1]])
          .precision(0.45);
    const path = g.geoPath(projection);
    const sphere = flat ? "" : '<circle class="ocean" cx="260" cy="250" r="228"/>';
    const positions = this.points
      .map((point, index) => ({ point, index, xy: projection(point.coords) }))
      .filter(({ point }) => flat || g.geoDistance(point.coords, this.center) < Math.PI / 2)
      .sort(
        (a, b) =>
          Number(a.point.id === this.selected) - Number(b.point.id === this.selected) ||
          b.point.value - a.point.value,
      );
    const dots = positions
      .map(({ point, index, xy: [x, y] }) => {
        const selected = point.id === this.selected;
        const r = Math.sqrt(point.value) * (flat ? 0.43 : 0.48);
        return `<g class="siteDot ${point.planned ? "planned" : ""} ${selected ? "chosen" : ""}"
         transform="translate(${x},${y})" data-point="${index}">
         <circle r="${Math.max(13, r + 4)}" fill="transparent"/>
         ${selected ? `<circle class="halo" r="${r + 6}"/><circle class="haloOuter" r="${r + 10}"/>` : ""}
         <circle class="marker" r="${r}"/>
         ${selected ? '<circle r="3" fill="#fff"/>' : ""}
       </g>`;
      })
      .join("");
    this.innerHTML = `<svg viewBox="${flat ? "0 0 960 436" : "0 0 520 500"}" aria-hidden="true">
      ${sphere}
      <path class="gridLines" d="${path(this.grid)}"/>
      <path class="land" d="${path(g.land)}"/>
      ${dots}
    </svg>`;
    const visible = positions.find(({ point }) => point.id === this.selected);
    if (visible) {
      const [x, y] = visible.xy;
      const title = document.createElementNS("http://www.w3.org/2000/svg", "text");
      const height = flat ? 436 : 500;
      const width = flat ? 960 : 520;
      title.setAttribute("x", Math.max(89, Math.min(width - 89, x)));
      title.setAttribute("y", y > height - 52 ? y - 30 : y + 43);
      title.setAttribute("class", "placeName");
      title.textContent = visible.point.name;
      this.firstElementChild.append(title);
    }
    this.querySelectorAll("[data-point]").forEach((el) => {
      const p = this.points[Number(el.dataset.point)];
      const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
      title.textContent = p.name + " · " + p.value;
      el.append(title);
    });
  }
}
customElements.define("relay-globe", RelayGlobe);
