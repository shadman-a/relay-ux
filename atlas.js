"use strict";
// Sample figures in liters per week. Place coordinates are [longitude, latitude].
const Atlas = (() => {
  const owners = ["Ayla", "Qin", "Maya"];
  const sites = [
    ["Johannesburg", 28, -26.2, 300, 0],
    ["Nairobi", 36.8, -1.3, 710, 2],
    ["Accra", -0.2, 5.6, 430, 0],
    ["Cairo", 31.2, 30, 580, 1],
    ["Casablanca", -7.6, 33.6, 330, 2],
    ["Dakar", -17.4, 14.7, 190, 0],
    ["Cape Town", 18.4, -33.9, 450, 2],
    ["Luanda", 13.2, -8.8, 630, 0],
    ["Antananarivo", 47.5, -18.9, 120, 1],
    ["New York", -74, 40.7, 850, 2],
    ["Seattle", -122.3, 47.6, 550, 1],
    ["Los Angeles", -118.2, 34.1, 940, 0],
    ["Chicago", -87.6, 41.9, 620, 1],
    ["Dallas", -96.8, 32.8, 380, 2],
    ["Miami", -80.2, 25.8, 220, 0],
    ["Montréal", -73.6, 45.5, 130, 1],
    ["Vancouver", -123.1, 49.3, 250, 0],
    ["Denver", -105, 39.7, 340, 2],
    ["Mexico City", -99.1, 19.4, 660, 1],
    ["San José", -84, 9.9, 140, 2],
    ["Anchorage", -149.9, 61.2, 260, 2],
    ["Lima", -77, -12, 530, 0],
    ["Santiago", -70.7, -33.4, 620, 1],
    ["São Paulo", -46.6, -23.5, 920, 2],
    ["Bogotá", -74.1, 4.7, 340, 0],
    ["Buenos Aires", -58.4, -34.6, 240, 1],
    ["Recife", -34.9, -8, 180, 0],
    ["London", -0.12, 51.5, 810, 1],
    ["Paris", 2.35, 48.9, 440, 0],
    ["Madrid", -3.7, 40.4, 270, 2],
    ["Berlin", 13.4, 52.5, 680, 2],
    ["Rome", 12.5, 41.9, 190, 0],
    ["Lisbon", -9.1, 38.7, 560, 1],
    ["Oslo", 10.8, 59.9, 290, 0],
    ["Helsinki", 24.9, 60.2, 90, 1],
    ["Warsaw", 21, 52.2, 230, 2],
    ["Istanbul", 29, 41, 510, 1],
    ["Athens", 23.7, 38, 140, 2],
    ["Reykjavík", -21.9, 64.1, 200, 0],
    ["Dubai", 55.3, 25.2, 830, 2],
    ["Bengaluru", 77.6, 13, 730, 1],
    ["Delhi", 77.2, 28.6, 570, 0],
    ["Dhaka", 90.4, 23.8, 400, 1],
    ["Singapore", 103.8, 1.35, 850, 0],
    ["Shanghai", 121.5, 31.2, 940, 1],
    ["Tokyo", 139.7, 35.7, 770, 2],
    ["Seoul", 127, 37.6, 690, 0],
    ["Taipei", 121.5, 25, 200, 1],
    ["Bangkok", 100.5, 13.7, 630, 2],
    ["Manila", 121, 14.6, 310, 2],
    ["Jakarta", 106.8, -6.2, 480, 0],
    ["Beijing", 116.4, 39.9, 490, 1],
    ["Ulaanbaatar", 106.9, 47.9, 230, 0],
    ["Almaty", 76.9, 43.2, 160, 1],
    ["Sydney", 151.2, -33.9, 680, 0],
    ["Perth", 115.9, -31.95, 340, 1],
    ["Auckland", 174.7, -36.9, 410, 2],
    ["Brisbane", 153, -27.5, 170, 1],
    ["Melbourne", 145, -37.8, 250, 2],
    ["Darwin", 130.8, -12.5, 110, 0],
  ].map(([name, x, y, value, owner], id) => ({
    id,
    name,
    coords: [x, y],
    value,
    owner,
    planned: id % 4 === 2 || id % 5 === 3,
  }));
  const initial = () => ({ mode: 0, owner: -1, selected: 0, center: [22, 6], comparison: [] });
  const state = () => st.scenes.atlas;
  const visible = () => sites.filter((site) => state().owner < 0 || state().owner === site.owner);
  function choose(id) {
    state().selected = id;
    state().center = sites[id].coords.slice();
  }
  function ordered() {
    const s = state(),
      list = visible();
    return [
      sites[s.selected],
      ...list
        .filter((p) => p.id !== s.selected)
        .sort((a, b) => b.value - a.value)
        .slice(0, 4),
    ]
      .sort((a, b) => b.value - a.value)
      .map((p) => p.id);
  }
  function columns() {
    const s = state();
    return `<div class="siteColumns">${s.comparison
      .map((id) => {
        const site = sites[id],
          value = site.value;
        const height = value * 0.226,
          y = 245 - height;
        return button(
          "column:" + id,
          `<svg viewBox="0 0 94 275" aria-hidden="true">
        <text x="47" y="${y - 16}" text-anchor="middle">${value}</text>
        <path fill="currentColor" d="M18 ${y}h44v${height}H18Z"/>
        <path fill="currentColor" d="M62 ${y}l15-9v${height}l-15 9Z"/>
        <path fill="#154258" opacity=".32" d="M62 ${y}l15-9v${height}l-15 9Z"/>
        <path fill="currentColor" d="M18 ${y}l15-9h44l-15 9Z"/>
        <path fill="#fff" opacity=".35" d="M18 ${y}l15-9h44l-15 9Z"/>
        ${id === s.selected ? '<path d="M14 256h66" stroke="#095577" stroke-width="4"/>' : ""}
        </svg><span>${site.name}</span><span class="sr">${value} liters per week</span>`,
          "cityCol" + (site.planned ? " planCol" : ""),
          `aria-pressed="${id === s.selected}"`,
        );
      })
      .join("")}</div>`;
  }
  function view() {
    const s = state(),
      list = visible(),
      site = sites[s.selected];
    const avg = Math.round(list.reduce((sum, p) => sum + p.value, 0) / list.length);
    const delta = Math.round(((site.value - avg) * 100) / avg);
    const [lon, lat] = site.coords;
    const coordinates = `${Math.abs(lat).toFixed(2)}° ${lat < 0 ? "S" : "N"} &nbsp; ${Math.abs(lon).toFixed(2)}° ${lon < 0 ? "W" : "E"}`;
    const location = `<div class="sitePick"><label for="city" class="meta">Selected site</label>
      <select id="city">${list
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((p) => `<option value="${p.id}" ${p.id === site.id ? "selected" : ""}>${p.name}</option>`)
        .join("")}</select>
        <div class="geoCoords">${coordinates}</div></div>`;
    const metric = `<div class="waterMetric">
      <div class="bigCount num">${site.value}<span> L</span></div>
      <div class="unitName">Estimated savings per week</div>
      <div class="volumeStrip" role="img" aria-label="${site.value} liters. Group average ${avg} liters." style="--avg:${avg / 10}%;--liters:${site.value / 10}%">
         <i></i>
      </div>
      <div class="split"><span>Avg. ${avg} L</span><strong>${delta > 0 ? "+" : ""}${delta}%</strong></div>
      <div class="statusSite">${tag(site.planned ? "Proposed" : "Installed", site.planned ? "gray" : "ok")} ${owners[site.owner]}’s team</div>
    </div>`;
    const team = `<div class="teamFilter"><div class="meta">Project teams</div>
        <div class="teamPeople" role="group" aria-label="Filter by team">
        ${["All", ...owners]
          .map((person, i) =>
            button(
              "team:" + (i - 1),
              `<span class="teamSeal">${i ? initials[i - 1] : ic("list")}</span>${person}`,
              "teamMate",
              `aria-label="${i ? person + "'s team" : "All teams"}" aria-pressed="${s.owner === i - 1}"`,
            ),
          )
          .join("")}</div></div>`;
    return `<div class="orbitView mode${s.mode}">
      <div class="orbitLead"><div class="orbitIntro"><div class="kicker">Global irrigation</div><h1>Water savings</h1>
      <div class="siteCount">${list.length} sites <span>·</span> ${list.filter((p) => !p.planned).length} installed</div></div>
      ${team}
      <div class="legendKeys"><span>Installed</span><span>Proposed</span></div></div>
      <section class="geography" aria-label="Explore sites">
       <div class="worldPane projection${s.mode}">
         ${s.mode === 2 ? columns() : "<relay-globe></relay-globe>"}
         ${
           s.mode === 0
             ? `<div class="spinTools">
           ${button("turn:-1", ic("back"), "spin", 'aria-label="Rotate west"')}
           ${button("turn:1", ic("arrow"), "spin", 'aria-label="Rotate east"')}</div>`
             : ""
         }
       </div>
       <div class="viewSet">${group("atlasMode", ["Globe", "Map", "Compare"], s.mode, "Geographic view")}</div>
      </section>
      <aside class="orbitDetail">${location}${metric}
      <div class="orbActions">${s.mode === 0 ? button("recenter", ic("pin") + "Center", "textbtn") : button("atlasMode:0", ic("pin") + "Locate", "textbtn")}
        ${site.id === 0 ? button("sitePlan", ic("note") + "See plan", "textbtn") : ""}</div></aside>
    </div>`;
  }
  const initials = ["AY", "QL", "MC"];
  function mount() {
    const s = state(),
      globe = app.querySelector("relay-globe");
    if (globe) {
      globe.configure({ points: visible(), selected: s.selected, center: s.center, flat: s.mode === 1 });
      globe.addEventListener("site-select", (e) => select(e.detail));
      globe.addEventListener("globe-turn", (e) => {
        s.center = e.detail;
      });
    }
    app
      .querySelector("#city")
      .addEventListener("change", (e) => select(Number(e.target.value), "#city"));
  }
  function select(id, focus = "") {
    choose(id);
    if (state().mode === 2 && !state().comparison.includes(id)) state().comparison = ordered();
    render(focus, sites[id].name + " · " + sites[id].value + " liters per week.");
  }
  // Track screen positions, so the same sites travel together when the projection changes.
  function locations() {
    const frame = app.querySelector(".worldPane").getBoundingClientRect();
    const positions = new Map();
    for (const marker of app.querySelectorAll(".siteDot")) {
      const { e, f } = marker.getScreenCTM();
      positions.set(marker.dataset.point, { x: e - frame.left, y: f - frame.top });
    }
    return positions;
  }
  function transition(from) {
    const frame = app.querySelector(".worldPane").getBoundingClientRect();
    const easing = "cubic-bezier(.22,.68,.18,1)";
    for (const marker of app.querySelectorAll(".siteDot")) {
      const prev = from.get(marker.dataset.point),
        matrix = marker.getScreenCTM();
      if (prev) {
        const dx = (prev.x + frame.left - matrix.e) / matrix.a;
        const dy = (prev.y + frame.top - matrix.f) / matrix.d;
        marker.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0px 0px" }], {
          duration: 490,
          easing,
        });
      } else {
        marker.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 370,
          delay: 85,
          fill: "backwards",
          easing,
        });
      }
    }
    for (const item of app.querySelectorAll(".worldPane .land, .placeName, .gridLines, .ocean")) {
      item.animate([{ opacity: 0 }, {}], { duration: 390, easing });
    }
    app.querySelectorAll(".cityCol svg").forEach((col, j) => {
      col.animate([{ clipPath: "inset(92% 0 0)" }, { clipPath: "inset(0 0 0)" }], {
        duration: 370,
        delay: j * 35,
        easing,
        fill: "backwards",
      });
    });
  }
  function act(key, i, focus) {
    const s = state();
    const animate =
      key === "atlasMode" &&
      i !== s.mode &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      typeof Element.prototype.animate === "function";
    const prior = animate ? locations() : null;
    switch (key) {
      case "turn":
        app.querySelector("relay-globe").turn(30 * i, 0);
        return;
      case "recenter":
        choose(s.selected);
        break;
      case "column":
        select(i, focus);
        return;
      case "team":
        s.owner = i;
        if (!visible().some((p) => p.id === s.selected)) choose(visible()[0].id);
        s.comparison = ordered();
        break;
      case "atlasMode":
        if (i === 2 && s.mode !== 2) s.comparison = ordered();
        if (i === 0 && s.mode !== 0) choose(s.selected);
        s.mode = i;
        break;
      case "sitePlan":
        st.scenes.sheet = 1;
        moveTo(10);
        return;
      default:
        return;
    }
    render(focus, sites[s.selected].name + " · " + visible().length + " sites in this group.");
    if (prior) transition(prior);
    if (key === "atlasMode" && innerWidth <= 740)
      app.querySelector(".worldPane").scrollIntoView({ block: "nearest" });
  }
  return { initial, view, mount, act };
})();
