"use strict";

// Original isometric airport map shared by Journey and the glass preview.
function relayConcourse(viaCoffee = false) {
  const project = (x, y) => [60 + x + 0.77 * y, 333 - 0.31 * x + 0.59 * y];
  function block(
    x,
    y,
    w,
    h,
    d,
    roof = "var(--map-roof,#f6fbfd)",
    face = "var(--map-face,#aec6ce)",
    side = "var(--map-side,#91b1bc)",
  ) {
    const corners = [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ].map((v) => project(...v));
    const pts = (indices) =>
      indices.map(([i, dh]) => `${corners[i][0]},${corners[i][1] - dh}`).join(" ");
    return `<polygon points="${pts([
      [3, d],
      [2, d],
      [2, 0],
      [3, 0],
    ])}" fill="${face}"/><polygon points="${pts([
      [2, d],
      [1, d],
      [1, 0],
      [2, 0],
    ])}" fill="${side}"/><polygon points="${pts([
      [0, d],
      [1, d],
      [2, d],
      [3, d],
    ])}" fill="${roof}" stroke="var(--map-outline,#fff)" stroke-width="1.35"/>`;
  }
  const planes = [
    [142, 104, -54],
    [356, 49, -54],
    [693, 301, 126],
    [817, 235, 126],
    [32, 188, -54],
    // Continue the floor behind the tinted pass and the walking directions.
    [949, 174, 126],
    [1091, 108, 126],
    [234, 439, 126],
    [374, 393, 126],
  ];
  const path = viaCoffee ? "M22 54V0H343V78H362V0H568V-62" : "M22 54V0H568V-62";
  let models = "",
    seats = "",
    way = "";
  const codes = ["B06", "B08", "B10", "B12", "B14", "B16", "B18"];
  for (let k = 0; k < 11; k++) {
    let x = 48 + 104 * k;
    models +=
      block(x - 25, -116, 14, 39, 5, "var(--map-roof,#e5f0f3)") +
      block(x - 37, -124, 27, 14, 4, "var(--map-roof,#eef7fb)");
    models += block(x - 36, -82, 49, 29, 12, "var(--map-roof,#f6fbfc)");
    models += block(x - 30, -76, 35, 12, 14, "var(--map-skylight,#d3e6ec)", "var(--map-face,#bcd0d8)");
    if (k !== 5 && k < codes.length) {
      const [a, b] = project(x, -29);
      way += `<text x="${a}" y="${b}" transform="rotate(-17 ${a} ${b})" fill="var(--map-code,#4a7383)" font-size="14" font-weight="600" text-anchor="middle">${codes[k]}</text>`;
    }
    if (k !== 3 && k !== 0) {
      models += block(x - 12, 44, 48, 35, 11, "var(--map-roof,#e8f4f8)");
      models += block(x - 9, 55, 38, 11, 14, "var(--map-roof,#fff)");
    }
    if (k < 10)
      for (let i = 0; i < 5; i++)
        seats += block(
          x + 27 + 8 * i,
          -52,
          6,
          19,
          4,
          "var(--map-seat,#c1dce5)",
          "var(--map-face,#9abdc8)",
        );
  }
  for (let x of [115, 221, 438, 545, 650]) {
    models +=
      block(x, 17, 35, 17, 8, "var(--map-roof,#fff)") +
      block(x + 7, 17, 15, 17, 9, "var(--map-skylight,#d4e7ec)");
  }
  const cafe = viaCoffee
    ? ["var(--map-active,#126481)", "#fff"]
    : ["var(--map-chip,#f9fdff)", "var(--map-code,#326878)"];
  return `<svg viewBox="0 0 860 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concourse B. Start at security. Pass B08, then ${viaCoffee ? "stop at Juniper Coffee and return to the main hall" : "follow the main hall"} to B16.">
 <defs>
 <pattern id="floor" width="80" height="64" patternUnits="userSpaceOnUse" patternTransform="matrix(1 -.31 .77 .59 60 333)"><path d="M0 64V0H80" fill="none" stroke="var(--map-grid,#fff)" stroke-width="1.3" opacity=".6"/></pattern>
 <g id="jet"><path d="M0 -45Q-4 -43 -4 -34L-5 -10 -40 11 -40 16 -5 7 -3 31 -15 39 -15 42 0 40 15 42 15 39 3 31 5 7 40 16 40 11 5 -10 4 -34Q4 -43 0 -45Z"/><path d="M-16 1v-10h-4V3ZM16 1v-10h4V3Z"/></g>
 <linearGradient id="walkway" x1=".1" y1="0" x2=".8" y2=".6"><stop stop-color="var(--map-paving,#cde2e9)"/><stop offset="1" stop-color="var(--map-paving-end,#fbfeff)"/></linearGradient>
 </defs>
 <rect x="-400" y="-650" width="2250" height="1950" fill="url(#floor)"/>
 <g transform="matrix(1 -.31 .77 .59 60 333)" stroke="var(--map-stripe,#f8fcff)" fill="none">
 <path d="M-180 -150H1670M-180 -152H1670M-180 157H1670M-180 161H1670" stroke-width="2"/>
 <path d="M-180 -184H1670M-180 184H1670" stroke-width="2.3" stroke-dasharray="19 12"/>
 <path d="M-60 -115H1640M-60 110H1640" stroke="var(--map-stripe,#8bb2c1)" stroke-dasharray="14 9" opacity=".45"/>
 </g>
 ${planes.map(([x, y, rot]) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(1.16 .92)"><use href="#jet" x="6" y="6" fill="var(--map-shadow,#81a6b5)" opacity=".28"/><use href="#jet" fill="var(--map-jet,#f7fbfd)"/><path d="M0 -39V38" stroke="var(--map-fuselage,#c4dae4)" stroke-width="2"/></g>`).join("")}
 <g transform="matrix(1 -.31 .77 .59 60 340)"><rect x="-71" y="-82" width="1470" height="166" fill="var(--map-shadow,#7397a5)" opacity=".34"/></g>
 ${block(-70, -82, 1464, 166, 6, "url(#walkway)", "var(--map-side,#afcad5)")}
 ${block(298, 52, 95, 62, 8, "var(--map-cafe,#e5f6f4)", "var(--map-side,#8ababb)")}
 ${block(287, 78, 46, 31, 16, "var(--map-roof,#fff)") + block(372, 76, 42, 36, 12, "var(--map-garden,#d7e7ca)")}
 ${models}${seats}${way}
 <g fill="none" stroke-linecap="round" stroke-linejoin="round" transform="matrix(1 -.31 .77 .59 60 333) translate(4 -6)">
 <path class="mappath" d="${path}" stroke="var(--map-halo,white)" stroke-width="14"/>
 <path class="mappath routeTrace" d="${path}" pathLength="1" stroke="var(--map-route,#009dc9)" stroke-width="7"/>
 </g>
 <g class="mapLabels"><g transform="translate(123 352)"><circle r="25" fill="#09a7d1" opacity=".16"/><circle r="11" fill="#0077a5" stroke="#fff" stroke-width="4"/>
 <rect x="20" y="-13" width="78" height="29" fill="var(--map-chip,#fff)"/><text x="59" y="7" fill="var(--map-code,#075b79)" font-size="15" font-weight="600" text-anchor="middle">You</text></g>
 <g transform="translate(581 114)"><circle r="14" fill="#007fa6" stroke="#fff" stroke-width="4"/><path d="M0 -6v-27" stroke="var(--map-gate,#0d5368)" stroke-width="2"/>
 <path d="M-47 -67H47V-20H6L0 -13 -6 -20H-47Z" fill="var(--map-gate,#0b465a)"/><text fill="var(--map-label,#fff)" font-weight="600" text-anchor="middle" y="-34" font-size="26">B16</text></g>
 <g transform="translate(473 265)"><circle r="9" fill="#fff" stroke="${viaCoffee ? "#007ca2" : "#78a79f"}" stroke-width="4"/>
 <rect x="-5" y="14" width="112" height="34" fill="${cafe[0]}" rx="1"/>
 <g transform="translate(6 18)" fill="none" stroke="${cafe[1]}" stroke-width="1.65"><path d="M1 7h15v7q0 6-7 6t-8-6zM16 9q9 0 0 7M6 1v3m4-3v3"/></g>
 <text x="37" y="37" fill="${cafe[1]}" font-size="16" font-weight="600">Coffee</text></g></g></svg>`;
}
