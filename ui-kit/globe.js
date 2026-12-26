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
  optics(flat) {
    return `<defs>
      <radialGradient id="seaLight" cx=".29" cy=".23" r=".87" fx=".36" fy=".27">
        <stop stop-color="#e3fcff"/><stop offset=".4" stop-color="#8fe1fc"/>
        <stop offset=".73" stop-color="#31aae7"/><stop offset=".9" stop-color="#1b73d4"/>
        <stop offset="1" stop-color="#69d8ff"/>
      </radialGradient>
      <linearGradient id="landLight" x1=".2" y1="0" x2=".68" y2="1">
        <stop stop-color="#ffffff"/><stop offset=".58" stop-color="#effcfe"/><stop offset="1" stop-color="#80c9ef"/>
      </linearGradient>
      <radialGradient id="glassEdge"><stop offset=".75" stop-color="#fff" stop-opacity="0"/>
        <stop offset=".968" stop-color="#c1fdff" stop-opacity=".19"/><stop offset="1" stop-color="#fff" stop-opacity=".86"/></radialGradient>
      <linearGradient id="ringInk"><stop stop-color="#419fea" stop-opacity="0"/><stop offset=".45" stop-color="#0083e5"/><stop offset="1" stop-color="#53baff" stop-opacity="0"/></linearGradient>
      <pattern id="terrain" width="3.7" height="3.7" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".78" fill="#268acc" opacity=".49"/></pattern>
      <radialGradient id="bead" cx=".36" cy=".28" r=".8"><stop stop-color="#00e8ff"/><stop offset=".58" stop-color="#008bef"/><stop offset="1" stop-color="#023cb9"/></radialGradient>
    </defs>${
      flat
        ? ""
        : `<g class="haloSystem" transform="translate(260 250)" fill="none">
       <circle r="240" stroke="#4a9fdd" stroke-opacity=".48" stroke-width=".55"/>
       <circle r="251" stroke="#208ad9" stroke-width="4" stroke-dasharray=".63 5.21" stroke-opacity=".50"/>
       <circle r="260" stroke="#2b9ad9" stroke-width=".8" stroke-dasharray="66 42 178 142 75 300" stroke-opacity=".48"/>
       <circle r="240" stroke="#0094fb" stroke-width="2.3" stroke-dasharray="60 790 95 800" transform="rotate(-104)"/>
       <ellipse rx="308" ry="99" transform="rotate(-21)" stroke="#57acd7" stroke-width=".8"/>
       <ellipse rx="304" ry="96" transform="rotate(-21)" stroke="white" stroke-width="1.4"/>
       <circle r="3.3" cx="280" cy="-127" fill="#008ef2"/>
       <circle r="2.4" cx="-221" cy="-119" fill="#008ef2"/>
     </g>`
    }`;
  }
  // Put the project on the near hemisphere. The illuminated arcs connect visible sites
  // to the selected site, so the drawing follows the data as the globe turns.
  connections(positions, origin) {
    if (!origin || this.flat) return "";
    const [sx, sy] = origin.xy;
    const candidates = positions.filter(
      (p) => p !== origin && Math.hypot(p.xy[0] - sx, p.xy[1] - sy) > 90,
    );
    return `<g class="linksGeo" fill="none" pointer-events="none">${candidates
      .filter((_, j) => j % 3 === 0)
      .slice(0, 7)
      .map(({ xy: [x, y] }, i) => {
        const line = `M${sx},${sy} Q${(sx + x) / 2 + (y - sy) * 0.23},${(sy + y) / 2 - Math.abs(x - sx) * 0.44 - 30} ${x},${y}`;
        return `<path d="${line}" stroke="white" stroke-opacity=".78" stroke-width="1.8"/>
        <path d="${line}" stroke="#008bdf" stroke-opacity=".65" stroke-width=".75"/>
        <path class="pulsePath" style="animation-delay:-${i * 0.53}s" d="${line}" pathLength="100" stroke="white" stroke-width="2" stroke-dasharray="4 96"/>`;
      })
      .join("")}</g>`;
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
    const sphere = flat ? "" : '<circle class="ocean" cx="260" cy="250" r="228" fill="url(#seaLight)"/>';
    const positions = this.points
      .map((point, index) => ({ point, index, xy: projection(point.coords) }))
      .filter(({ point }) => flat || g.geoDistance(point.coords, this.center) < Math.PI / 2)
      .sort(
        (a, b) =>
          Number(a.point.id === this.selected) - Number(b.point.id === this.selected) ||
          b.point.value - a.point.value,
      );
    const visible = positions.find(({ point }) => point.id === this.selected);
    const dots = positions
      .map(({ point, index, xy: [x, y] }) => {
        const selected = point.id === this.selected;
        const r = Math.sqrt(point.value) * (flat ? 0.39 : 0.3);
        return `<g class="siteDot ${point.planned ? "planned" : ""} ${selected ? "chosen" : ""}"
         transform="translate(${x},${y})" data-point="${index}">
         <circle r="${Math.max(9, r + 3)}" fill="transparent"/>
         ${selected ? `<circle class="halo" r="${r + 6}"/><circle class="haloOuter" r="${r + 10}"/>` : ""}
         <circle class="marker" r="${r}"/>
         ${selected ? '<circle r="3" fill="#fff"/>' : ""}
       </g>`;
      })
      .join("");
    this.innerHTML = `<svg viewBox="${flat ? "0 0 960 436" : "-32 -21 584 542"}" aria-hidden="true">
      ${this.optics(flat)}${sphere}
      <path class="gridLines" d="${path(this.grid)}"/>
      <path class="land" d="${path(g.land)}"/>
      <path class="terrain" fill="url(#terrain)" d="${path(g.land)}"/>
      ${flat ? "" : '<circle cx="260" cy="250" r="228" fill="url(#glassEdge)" stroke="white" stroke-width="1.8"/><path d="M-20 372C-10 491 540 279 549 151" stroke="white" stroke-width="1.25" fill="none"/>'}
      ${this.connections(positions, visible)}
      ${dots}
    </svg>`;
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
