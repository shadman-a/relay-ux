"use strict";
const app = document.getElementById("app"),
  live = document.getElementById("announce"),
  dialog = document.getElementById("resetModal");
const esc = (v) =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
const defs = {
  reset: "M3 11a9 9 0 1 1 2.6 7M3 4v7h7",
  next: "M2 12h19m-7-7 7 7-7 7",
  prev: "M22 12H3m7-7-7 7 7 7",
  external: "M6 18 19 5M6 5h13v13",
  sun: "M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  plane:
    "M12 2c1 0 1.5 1 1.5 2.3V9l8.5 5v2l-8.5-2.5V19l3 2v1L12 21l-4.5 1v-1l3-2v-5.5L2 16v-2l8.5-5V4.3C10.5 3 11 2 12 2Z",
  pin: "M20 10c0 4-8 12-8 12S4 14 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  terminal: "M3 21V5l6-2 6 3 6-2v16l-6 2-6-3ZM9 3v16M15 6v16",
  check: "M3 12l6 6L21 5",
  close: "M5 5l14 14m0-14L5 19",
  arrow: "M8 5l7 7-7 7",
  back: "M16 5l-7 7 7 7",
  plus: "M12 4v16M4 12h16",
  calendar: "M3 5h18v16H3ZM3 10h18M8 3v4m8-4v4M8 15h3",
  note: "M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h5",
  send: "m2 4 20 8-20 8 3-8zm3 8h17",
  edit: "M3 21l5-1L21 7l-4-4L4 16ZM14 6l4 4M3 21h18",
  screen: "M2 4h20v13H2ZM12 17v4M7 21h10",
  chart: "M3 3v18h19M8 16v-5m5 5V5m5 11V8",
  undo: "M3 10h12a6 6 0 0 1 0 12h-2M3 10l6 6M3 10l6-6",
  lock: "M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 15v2",
  time: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 3",
  tree: "M4 20l5-14 4 10 3-7 5 11ZM17 3v2m2-1h-4",
  flag: "M4 22V3m0 1c5-4 10 4 16 0v10c-5 4-11-4-16 0",
  spark:
    "M9 5c.5 5.5 2 7 7 8-5 1-6.5 2.5-7 8-1-5.5-2-7-7-8 5-1 6-2.5 7-8ZM18 2c.2 3 1.2 4 4 4.5-2.8.5-3.8 1.4-4 4.5-.3-3-1.3-4-4-4.5C16.7 6 17.8 5 18 2Z",
  play: "M6 3l14 9-14 9Z",
  stop: "M5 5h14v14H5Z",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1",
  copy: "M8 8h13v13H8ZM3 16V3h13",
  save: "M3 3h15l3 3v15H3ZM7 3v6h9V3M7 21v-7h10v7",
};
const ic = (n, extra = "") =>
  `<svg viewBox="0 0 24 24" class="ic ${extra}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${defs[n]}"/></svg>`;
const symbol = `<svg viewBox="0 0 38 36" aria-hidden="true"><path d="M1 12 22 3 22 14 1 23Z" fill="#91c735"/><path d="M8 17 30 7 30 19 8 29Z" fill="#00add1" fill-opacity=".94"/><path d="M16 22 37 12 37 24 16 34Z" fill="#00658c" fill-opacity=".94"/></svg>`;
const button = (act, body, c = "primary", other = "") =>
  `<button type="button" data-act="${act}" class="${c}" ${other}>${body}</button>`;
const split = (a, b, c = "") => `<div class="split ${c}">${a}${b}</div>`;
const pair = (a, b, ex = "") =>
  `<div class="pair ${ex}"><span class="meta">${a}</span><strong>${b}</strong></div>`;
const tag = (t, c = "") => `<span class="tag ${c}">${t}</span>`;
const group = (act, items, i, descr) =>
  `<div class="switch" role="group" aria-label="${descr}">${items.map((t, j) => button(act + ":" + j, t, "", `aria-pressed="${j === i}"`)).join("")}</div>`;
const header = (k, t, side = "") =>
  `<div class="titleRow"><div><div class="kicker">${k}</div><h1>${t}</h1></div>${side ? `<div class="aside">${side}</div>` : ""}</div>`;
const cash = (x) => "$" + Math.abs(x).toLocaleString("en-US");
const views = ["Journey", "Messages", "Review", "Sales", "Brief", "Present", ...Scenes.names];
const film = ["1:24", "1:34", "2:41", "3:57", "3:44", "3:16", ...Scenes.times];
const originals = [
  "Flight information",
  "Reply in place",
  "Working with documents",
  "Explore the chart",
  "Write with context",
  "Shared workspace",
  ...Scenes.moments,
];
const anchor = "https://www.youtube.com/watch?v=HbvyjMhFpQM";
const defaultNote =
  "Lead with the installation schedule. Ask about the two delayed launches before sharing a new date.";
function initial() {
  return {
    scenes: Scenes.initial(),
    lastPage: [0, 6],
    route: 0,
    steps: false,
    thread: 0,
    discount: 10,
    meeting: 0,
    decision: [null, null, null],
    revision: false,
    reason: "",
    seats: 46,
    reviewRow: 0,
    applied: false,
    period: 0,
    point: 8,
    source: { period: 0, point: 8 },
    added: false,
    writing: false,
    draft:
      "We closed the quarter ahead of plan. The next review should focus on the timing of new installations.",
    edit: "",
    takeaway: "Confirm the two remaining launch dates with the installation team.",
    dest: 0,
    slide: 0,
    presenting: false,
    privateNote: defaultNote,
    meetingView: false,
  };
}
// The URL identifies a screen. Drafts and choices stay in this tab.
const routes = views.map((name) => name.toLowerCase());
const pageFromURL = () => Math.max(0, routes.indexOf(location.hash.slice(1).toLowerCase()));
function setRoute(n) {
  if (location.hash !== "#" + routes[n]) history.pushState(null, "", "#" + routes[n]);
}
let st = initial(),
  page = pageFromURL();
window.addEventListener("hashchange", () => moveTo(pageFromURL(), "", false));

function screen(n = page) {
  const [min, sec] = film[n].split(":").map(Number);
  if (n === 5 && st.meetingView) return '<main class="shell audienceOnly">' + present() + "</main>";
  const second = n >= 6;
  const offset = second ? 6 : 0;
  const changeSet = button(
    "otherSet",
    second ? ic("prev") + "Back" : "More<span> examples</span>" + ic("next"),
    "otherSet",
    'aria-label="' + (second ? "Back to original examples" : "More examples") + '"',
  );
  const switcher = views
    .slice(offset, second ? views.length : 6)
    .map((x, i) => button("view:" + (offset + i), x, "", n === offset + i ? 'aria-current="page"' : ""))
    .join("");
  return `<header class="top"><div class="shell bar"><div class="brand">${symbol}Relay</div><nav class="tabset ${second ? "moreTabs" : ""}" aria-label="UI examples">${switcher}</nav><div class="barTools">${changeSet}<a href="./docs/" target="_blank" rel="noopener">Docs</a><a href="./ui-kit/" target="_blank" rel="noopener">UI kit</a>${button("reset", ic("reset") + "<span>Reset demo</span>", "reset", 'aria-label="Reset demo"')}</div></div></header>
 <main class="shell"><div class="pageView">${[journey, messages, review, sales, brief, present, ...Scenes.views][n]()}</div>
 <footer class="appFoot"><div class="hintcap"><span class="dot">●</span><span>Local demo &nbsp; / &nbsp; Sample data</span></div><nav class="appLinks" aria-label="Resources"><a href="./docs/Relay-UX.pdf" target="_blank" rel="noopener">UX guide (PDF)</a><a href="https://github.com/shadman-a/relay-ux" target="_blank" rel="noopener">GitHub</a></nav><a href="${anchor}&amp;t=${min * 60 + sec}s" target="_blank" rel="noopener" title="Microsoft Productivity Future Vision (2011) · ${originals[n]}">${originals[n]} &nbsp; · &nbsp; ${film[n]} ${ic("external")}</a></footer></main>`;
}
function mapSvg() {
  const project = (x, y) => [60 + x + 0.77 * y, 333 - 0.31 * x + 0.59 * y];
  function block(x, y, w, h, d, roof = "#f6fbfd", face = "#aec6ce", side = "#91b1bc") {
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
    ])}" fill="${roof}" stroke="#fff" stroke-width="1.35"/>`;
  }
  const planes = [
    [142, 104, -54],
    [356, 49, -54],
    [693, 301, 126],
    [817, 235, 126],
    [32, 188, -54],
  ];
  const path = st.route ? "M22 54V0H343V78H362V0H568V-62" : "M22 54V0H568V-62";
  let models = "",
    seats = "",
    way = "";
  const codes = ["B06", "B08", "B10", "B12", "B14", "B16", "B18"];
  for (let k = 0; k < 7; k++) {
    let x = 48 + 104 * k;
    models += block(x - 25, -116, 14, 39, 5, "#e5f0f3") + block(x - 37, -124, 27, 14, 4, "#eef7fb");
    models += block(x - 36, -82, 49, 29, 12, "#f6fbfc");
    models += block(x - 30, -76, 35, 12, 14, "#d3e6ec", "#bcd0d8");
    if (k != 5) {
      const [a, b] = project(x, -29);
      way += `<text x="${a}" y="${b}" transform="rotate(-17 ${a} ${b})" fill="#4a7383" font-size="14" font-weight="600" text-anchor="middle">${codes[k]}</text>`;
    }
    if (k !== 3 && k !== 0) {
      models += block(x - 12, 44, 48, 35, 11, "#e8f4f8");
      models += block(x - 9, 55, 38, 11, 14, "#fff");
    }
    if (k < 6)
      for (let i = 0; i < 5; i++) seats += block(x + 27 + 8 * i, -52, 6, 19, 4, "#c1dce5", "#9abdc8");
  }
  for (let x of [115, 221, 438, 545, 650]) {
    models += block(x, 17, 35, 17, 8, "#fff") + block(x + 7, 17, 15, 17, 9, "#d4e7ec");
  }
  const cafe = st.route ? ["#126481", "#fff"] : ["#f9fdff", "#326878"];
  return `<svg viewBox="0 0 860 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concourse B. Start at security. Pass B08, then ${st.route ? "stop at Juniper Coffee and return to the main hall" : "follow the main hall"} to B16.">
 <defs>
 <pattern id="floor" width="80" height="64" patternUnits="userSpaceOnUse" patternTransform="matrix(1 -.31 .77 .59 60 333)"><path d="M0 64V0H80" fill="none" stroke="#fff" stroke-width="1.3" opacity=".6"/></pattern>
 <g id="jet"><path d="M0 -45Q-4 -43 -4 -34L-5 -10 -40 11 -40 16 -5 7 -3 31 -15 39 -15 42 0 40 15 42 15 39 3 31 5 7 40 16 40 11 5 -10 4 -34Q4 -43 0 -45Z"/><path d="M-16 1v-10h-4V3ZM16 1v-10h4V3Z"/></g>
 <linearGradient id="walkway" x1=".1" y1="0" x2=".8" y2=".6"><stop stop-color="#cde2e9"/><stop offset="1" stop-color="#fbfeff"/></linearGradient>
 </defs>
 <rect width="860" height="420" fill="url(#floor)"/>
 <g transform="matrix(1 -.31 .77 .59 60 333)" stroke="#f8fcff" fill="none">
 <path d="M-180 -150H960M-180 -152H960M-180 157H960M-180 161H960" stroke-width="2"/>
 <path d="M-180 -184H960M-180 184H960" stroke-width="2.3" stroke-dasharray="19 12"/>
 <path d="M-60 -115H780M-60 110H780" stroke="#8bb2c1" stroke-dasharray="14 9" opacity=".45"/>
 </g>
 ${planes.map(([x, y, rot]) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(1.16 .92)"><use href="#jet" x="6" y="6" fill="#81a6b5" opacity=".28"/><use href="#jet" fill="#f7fbfd"/><path d="M0 -39V38" stroke="#c4dae4" stroke-width="2"/></g>`).join("")}
 <g transform="matrix(1 -.31 .77 .59 60 340)"><rect x="-71" y="-82" width="810" height="166" fill="#7397a5" opacity=".34"/></g>
 ${block(-70, -82, 804, 166, 6, "url(#walkway)", "#afcad5")}
 ${block(298, 52, 95, 62, 8, "#e5f6f4", "#8ababb")}
 ${block(287, 78, 46, 31, 16, "#fff") + block(372, 76, 42, 36, 12, "#d7e7ca")}
 ${models}${seats}${way}
 <g transform="matrix(1 -.31 .77 .59 60 333) translate(4 -6)">
 <path class="mappath" d="${path}" stroke="white" stroke-width="14"/>
 <path class="mappath routeTrace" d="${path}" pathLength="1" stroke="#009dc9" stroke-width="7"/>
 </g>
 <g transform="translate(123 352)"><circle r="25" fill="#09a7d1" opacity=".16"/><circle r="11" fill="#0077a5" stroke="#fff" stroke-width="4"/>
 <rect x="20" y="-13" width="78" height="29" fill="#fff"/><text x="59" y="7" fill="#075b79" font-size="15" font-weight="600" text-anchor="middle">You</text></g>
 <g transform="translate(581 114)"><circle r="14" fill="#007fa6" stroke="#fff" stroke-width="4"/><path d="M0 -6v-27" stroke="#0d5368" stroke-width="2"/>
 <path d="M-47 -67H47V-20H6L0 -13 -6 -20H-47Z" fill="#0b465a"/><text fill="white" font-weight="600" text-anchor="middle" y="-34" font-size="26">B16</text></g>
 <g transform="translate(473 265)"><circle r="9" fill="#fff" stroke="${st.route ? "#007ca2" : "#78a79f"}" stroke-width="4"/>
 <rect x="-5" y="14" width="112" height="34" fill="${cafe[0]}" rx="1"/>
 <g transform="translate(6 18)" fill="none" stroke="${cafe[1]}" stroke-width="1.65"><path d="M1 7h15v7q0 6-7 6t-8-6zM16 9q9 0 0 7M6 1v3m4-3v3"/></g>
 <text x="37" y="37" fill="${cafe[1]}" font-size="16" font-weight="600">Coffee</text></g></svg>`;
}
function journey() {
  const routes = [
    ["Follow the blue signs", "Leave security and turn right into Concourse B.", "2 min"],
    ...(st.route
      ? [["Pick up coffee", "Turn into the courtyard at B12. Allow five minutes for pickup.", "7 min"]]
      : []),
    ["Continue past B14", "Keep the boarding gates on your left.", "3 min"],
    ["Turn left at B16", "Check the gate display for boarding.", "1 min"],
  ];
  const next = st.route ? "8:55" : "8:48",
    mins = st.route ? 13 : 6;
  const pass = `<div class="passMain">
 ${split('<span class="row">' + ic("plane") + " Flight 182</span>", "<span>JFK &nbsp; / &nbsp; PHX</span>", "passTop")}
 <div><div class="news">Gate change</div><div class="gatepair"><span class="oldGate"><s>B08</s>${ic("next")}</span><span class="gate num">B16</span></div></div>
 <div class="passTimes">${pair("Boarding", "9:00 AM") + pair("Departure", "9:35 AM") + pair("Seat", "12A") + pair("Group", "2")}</div></div>
 <div class="boardingInfo">${ic("time")}<div><b>${18 - mins} min before boarding</b><p class="sm">${st.route ? "Includes a coffee stop" : "If you leave now"}</p></div></div>`;
  const steps = `<div class="passSteps"><div class="meta">Directions to B16</div><h2>${mins} minutes</h2>
 ${routes.map(([a, b, c], i) => `<div class="stop"><span class="no">${i + 1}</span><div><div>${a}</div><p>${b} &nbsp; · &nbsp; ${c}</p></div></div>`).join("")}
 ${button("closeSteps", ic("back") + "Boarding details", "textbtn")}</div>`;
  return (
    header(
      "Monday, July 12 &nbsp; / &nbsp; Flight 182",
      "New York " + ic("next") + " Phoenix",
      '<div class="localClock"><div class="clockDigit num">8:42</div><div class="meta">AM<span class="place"><br>New York</span></div></div>',
    ) +
    `<div class="travel"><div class="transit">
 <div class="mapPane"><div class="mapHead"><div class="mapTitle">${ic("terminal")} Concourse B</div>${group("route", ["Direct", "Via coffee"], st.route, "Walking route")}</div>
 <div class="mapImage">${mapSvg()}</div></div>
 <div class="transitFoot"><div><div class="walkTime">${mins} min ${st.route ? "via coffee" : "walk"}</div><p class="walkSub">Security to B16 &nbsp; · &nbsp; Arrive at ${next} AM</p></div>${button("steps", (st.steps ? "Flight details" : "Directions") + ic(st.steps ? "back" : "next"), "primary", 'aria-expanded="' + st.steps + '"')}</div>
 </div><aside class="pass">${st.steps ? steps : pass}</aside></div>`
  );
}

const senders = [
  [
    "AM",
    "Ana Mora",
    "Mesa Works",
    "Annual discount",
    "8:39 AM",
    "Can we offer Mesa a discount on 48 seats if they sign for a year? I’d like to send the proposal this morning.",
  ],
  [
    "JT",
    "Jesse Tran",
    "Field operations",
    "Site visit",
    "8:20 AM",
    "Are you free to walk the site on Tuesday? I can meet at the west entrance in the morning or after lunch.",
  ],
  [
    "NK",
    "Noor Khan",
    "Operations",
    "Workspace setup",
    "7:58 AM",
    "Which layout do you want for the quarterly review? I can reserve the room with the right equipment.",
  ],
];
const timeslots = ["10:30 AM", "1:00 PM", "3:30 PM"],
  setups = ["Roundtable", "Theater", "Workshop"];
const initialReply = [
  "Could we revisit the annual terms before sending the proposal?",
  "Could we find a time on Wednesday instead?",
  "Please send the room capacities before we choose.",
];
function cost() {
  return (48 * 50 * 12 * (100 - st.discount)) / 100;
}
function approvalControl(i) {
  let a, b;
  if (i === 0) {
    a = `<div><div class="meta">Annual proposal &nbsp; / &nbsp; Mesa Works</div><h3>48 seats × $50 × 12 months</h3></div>
 <div class="vstack"><div class="sm">Choose a discount</div><div class="choice" role="group" aria-label="Discount">${[0, 5, 10, 15].map((d) => button("discount:" + d, d + "%", "", `aria-pressed="${d === st.discount}"`)).join("")}</div></div>`;
    b = `<div class="kicker">Annual total</div><div class="price num">${cash(cost())}</div><p class="sm num">${cash(28800 - cost())} off the list price</p>`;
  } else if (i === 1) {
    a = `<div><div class="meta">Tuesday, July 13</div><h3>Walkthrough with Jesse</h3></div><div class="choice" role="group" aria-label="Meeting time">${timeslots.map((d, j) => button("slot:" + j, d, "", `aria-pressed="${st.meeting === j}"`)).join("")}</div>`;
    b = `<div class="kicker">Phoenix time</div><div class="price">${timeslots[st.meeting]}</div><p class="sm">30 min &nbsp; · &nbsp; West entrance</p>`;
  } else {
    const j = st.layout || 0;
    a = `<div><div class="meta">Room request</div><h3>Quarterly review</h3></div><div class="choice" role="group" aria-label="Layout">${setups.map((d, k) => button("layout:" + k, d, "", `aria-pressed="${j === k}"`)).join("")}</div>`;
    b = `<div class="kicker">Capacity</div><div class="price">${[12, 40, 20][j]} seats</div><p class="sm">${["One table and a display", "Rows facing the stage", "Four tables and a whiteboard"][j]}</p>`;
  }
  return `<div class="req"><div class="reqL">${a}</div><div class="reqR">${b}</div></div>`;
}
function messages() {
  const i = st.thread,
    [initials, name, company, subject, time, msg] = senders[i],
    open = st.decision.filter((x) => !x).length;
  const inbox = senders
    .map(([ini, n, , sub, t], j) =>
      button(
        "thread:" + j,
        `<span class="avatar av${j}">${ini}</span><span class="grow"><span class="who"><b>${n}</b><span class="tiny dim">${t}</span></span><span class="what">${sub}</span><span class="state ${st.decision[j] ? "done" : ""}">${st.decision[j] ? st.decision[j].status : "Needs a reply"}</span></span>`,
        "person" + (j === i ? " active" : ""),
        `aria-pressed="${j === i}"`,
      ),
    )
    .join("");
  const decision = st.decision[i];
  const cta = ["Approve " + st.discount + "%", "Confirm time", "Choose " + setups[st.layout || 0]][i];
  const answer = decision
    ? `<div class="resolved"><div><div class="stamp">${ic("check")}${decision.status} &nbsp; · &nbsp; You</div><p>${esc(decision.text)}</p></div>${button("undoReply", ic("undo") + "Undo", "textbtn")}</div>`
    : st.revision
      ? `<div class="revise"><label for="reason">Reply to ${name}</label><textarea id="reason" rows="2" maxlength="360">${esc(st.reason)}</textarea><div class="actions">${button("customReply", "Reply in thread", "primary", st.reason.trim() ? "" : "disabled")}${button("cancelReply", "Cancel", "textbtn")}</div></div>`
      : `<div class="actions">${button("approve", ic("check") + cta)}${button("askReply", i === 0 ? "Request changes" : "Suggest another option", "secondary")}${i === 0 ? button("view:2", (st.applied ? "48 seats verified" : "CRM shows 46 · Review") + " " + ic("next"), "textbtn seatCheck") : ""}</div>`;
  return (
    header(
      "Inbox &nbsp; / &nbsp; Monday, July 12",
      "Messages",
      `<div class="infoBadge"><b>${open}</b> awaiting ${open === 1 ? "a reply" : "replies"}</div>`,
    ) +
    `<div class="messageGrid stageBody"><nav class="people" aria-label="Threads">${inbox}</nav><div class="messageView"><div class="split"><div><b>${name}</b> &nbsp; <span class="dim">${company}</span></div><time class="sm">${time}</time></div><p class="msg">${msg}</p>
 ${!decision && !st.revision ? approvalControl(i) : ""}
 ${answer}
 ${decision ? `<p class="sm">Saved in this demo thread. No message was sent.</p>` : ""}
 </div></div>`
  );
}
const reviewFields = [
  ["Seats", "48", "46"],
  ["Start date", "Aug 1", "Aug 1"],
  ["Plan", "Studio", "Studio"],
  ["Term", "12 months", "12 months"],
];
const logoMesa = `<svg viewBox="0 0 34 32" aria-hidden="true"><path d="M0 29 12 5H20L8 29Z" fill="#1f7681"/><path d="M11 29 22 7 33 29Z" fill="#deb04b"/><path d="M11 29 17 17 23 29Z" fill="#096577"/></svg>`;
function review() {
  const j = st.reviewRow,
    [name, source, current] = reviewFields[j];
  const sheet = `<div class="pageStack">${split('<span class="group">' + ic("note") + " Mesa-order.pdf</span>", "1 / 1", "pageToolbar")}
 <div class="sheet">${split('<div class="mesa">' + logoMesa + "Mesa Works</div>", '<span class="sm">MW-0284</span>')}
 <h3>Purchase request</h3><div class="caption">Prepared July 9 &nbsp; · &nbsp; Phoenix, AZ</div>
 ${reviewFields.map(([k, v], i) => button("field:" + i, `<span>${k}</span><b>${v}</b>`, "sourceLine " + (i === j ? "active" : ""), `aria-pressed="${i === j}"`)).join("")}
 ${split("48 seats at $50 per month", "<b>$28,800 / year</b>", "sourceTotals")}
 <div class="sourceFoot"><span>Before discounts</span><span>Mesa Works &nbsp; / &nbsp; Purchasing</span></div></div></div>`;
  const list = reviewFields
    .map(([k, v, c], i) => {
      const mismatch = i === 0 && !st.applied;
      return button(
        "crm:" + i,
        `<span>${k}</span><b>${v}</b><span class="${mismatch ? "changed" : ""}">${i === 0 ? st.seats : c}</span>${ic(mismatch ? "flag" : "check", mismatch ? "changed" : "")}`,
        "matchline " + (i === j ? "active" : ""),
        `aria-pressed="${i === j}" aria-label="${k} · Order ${v}, CRM ${i === 0 ? st.seats : c} · ${mismatch ? "Mismatch" : "Matches"}"`,
      );
    })
    .join("");
  const summary = st.applied ? "All four fields match" : "One field needs attention";
  const delta =
    j === 0 && !st.applied
      ? "The order includes two more seats than the CRM record. Updating the record adds $1,200 to the annual list price."
      : j === 0
        ? "The CRM now shows 48 seats. The purchase request is unchanged."
        : "The purchase request and the CRM both show " + source + ". No update needed.";
  const label = j === 0 && !st.applied ? "46 to 48 seats" : name + " verified";
  let cta = st.applied
    ? button("view:1", "Return to messages " + ic("next")) +
      button("undoSeats", ic("undo") + "Undo update", "textbtn")
    : j === 0
      ? button("seats", "Update CRM to 48") + button("keep", "Keep 46 for now", "textbtn")
      : button("field:0", "Review seat count " + ic("next"));
  if (!st.applied && j === 0 && st.defer)
    cta = button("seats", "Update CRM to 48") + button("returnSeats", "Back to Ana", "secondary");
  return (
    header(
      "Field review &nbsp; / &nbsp; Purchase request",
      "Mesa Works",
      tag(
        (st.applied ? ic("check") : "") +
          (st.applied ? "4 of 4 matched" : st.defer ? "1 pending" : "1 mismatch"),
        st.applied ? "ok" : "orange",
      ),
    ) +
    `<div class="reviewGrid stageBody">${sheet}
 <div class="inspect"><div><h2>${summary}</h2><p class="sm">Select a field to locate it in the order.</p></div>
 <div class="details"><div class="matchline rhead"><span>Field</span><span>Order</span><span>CRM</span><span></span></div>${list}</div>
 <div class="inspectDetails"><div><h3>${label}</h3><p>${delta}${st.defer && j === 0 && !st.applied ? " Review paused. The discrepancy remains open." : ""}</p></div><div class="actions">${cta}</div></div>
 </div></div>`
  );
}
const changes = [8, 4, -5, 14, -7, 9, 12, 6, -18, 5, -2, 8, 10],
  goal = 50;
const details = [
  "Two small renewals closed together.",
  "The creative team expanded its order.",
  "A renewal moved into the next week.",
  "A larger deployment closed early.",
  "An installation was rescheduled.",
  "Two additional regions came online.",
  "An annual upgrade cleared review.",
  "A partner order came in early.",
  "Two installations moved to July.",
  "A returning customer expanded its order.",
  "An order moved to final review.",
  "Three teams added new seats.",
  "A second studio completed its rollout.",
];
function periodData(mode) {
  let bounds = mode ? [0, 4, 8, 13] : Array.from({ length: 14 }, (_, i) => i);
  return bounds.slice(0, -1).map((lo, k) => {
    const arr = changes.slice(lo, bounds[k + 1]),
      dv = arr.reduce((s, v) => s + v, 0),
      target = arr.length * goal,
      actual = target + dv;
    return {
      lo,
      dv,
      target,
      actual,
      label: mode ? "Period " + (k + 1) : "Week " + (lo + 1),
      short: mode ? "P" + (k + 1) : "W" + (lo + 1),
      desc: mode
        ? "Weeks " +
          (lo + 1) +
          " to " +
          bounds[k + 1] +
          ". " +
          (dv >= 0 ? "Sales finished above plan." : "Sales finished below plan.")
        : details[k],
    };
  });
}
const quantity = (v) => cash(v * 1000);
const change = (v) => quantity(v) + " " + (v < 0 ? "below" : "above") + " plan";
const sourceCopy = (o) =>
  o.label + " closed " + change(o.dv) + " at " + quantity(o.actual) + ". " + o.desc;
const total = changes.reduce((a, b) => a + b, 0),
  gross = total + 650;
const savedSource = () => (st.added ? st.source : st.prior);
const currentSource = () => periodData(st.source.period)[st.source.point];
function plot() {
  const data = periodData(st.period),
    peaks = st.period ? 30 : 20,
    steps = st.period ? [30, 15, 0, -15, -30] : [20, 10, 0, -10, -20];
  const zero = 50;
  return `<div class="plotOuter"><div class="sm chartCap">Sales relative to plan &nbsp; · &nbsp; USD</div>
 <div class="chart" role="group" aria-label="Inspect ${st.period ? "a period" : "a week"}">
 ${steps.map((v) => `<div class="axis ${v === 0 ? "mid" : ""}" style="top:${zero - (v * 45) / peaks}%"><span>${v === 0 ? "0" : (v < 0 ? "−" : "") + Math.abs(v) + "k"}</span></div>`).join("")}
 ${data
   .map((d, i) => {
     const pos = d.dv > 0;
     const size = (Math.abs(d.dv) * 45) / peaks;
     let lab = (pos ? "bottom" : "top") + ":calc(" + Math.min(92, 50 + size) + "% + 4px)";
     if (!pos && size > 35) lab = "bottom:calc(50% + 6px)";
     return button(
       "point:" + i,
       `<span class="val ${pos ? "" : "neg"}" style="height:${size}%;${pos ? "bottom" : "top"}:50%"></span>${i === st.point ? `<span class="amt" style="${lab}">${pos ? "+" : "−"}${Math.abs(d.dv)}k</span>` : ""}<span class="xlabel">${d.short}</span>`,
       "col " + (i === st.point ? "active" : ""),
       `aria-pressed="${i === st.point}" aria-label="${d.label}, ${change(d.dv)}"`,
     );
   })
   .join("")}
 </div><div class="chartLegend"><span><i class="legend" style="background:#0caac3"></i>Above plan</span><span><i class="legend" style="background:#90b3c0"></i>Below plan</span><span><i class="legend" style="background:#eca62d"></i>Selected</span></div></div>`;
}
const amountRow = (label, v) => split(label, "<b>" + v + "</b>", "metricRow");
function sales() {
  const d = periodData(st.period)[st.point];
  const groupCTA = group("period", ["Weekly", "4-4-5 periods"], st.period, "Time scale");
  return (
    header("Quarter 2 &nbsp; / &nbsp; Sales team", "Booked revenue", groupCTA) +
    `<div class="analytics stageBody"><div class="vizArea">
 <div class="headMetrics">${pair("Quarter total", quantity(gross)) + pair("Goal", "$650,000") + pair("Difference", "+" + quantity(total), "positive")}</div>
 ${plot()}</div><aside class="detailPanel">
 <div><div class="kicker">Selected ${st.period ? "period" : "week"}</div><h2>${d.label}</h2></div>
 <div>${amountRow("Booked", quantity(d.actual)) + amountRow("Plan", quantity(d.target))}<div style="margin-top:11px" class="${d.dv > 0 ? "gto" : "ato"}">${change(d.dv)}</div></div>
 <p>${d.desc}</p><div class="actions">${button("toBrief", ic("note") + "Draft from selection")}${st.period ? button("drill", "See weeks " + ic("next"), "textbtn") : ""}</div>
 </aside></div>`
  );
}

function littleGraph(src, light = false) {
  const arr = periodData(src.period),
    width = 320 / arr.length,
    lim = src.period ? 30 : 20;
  return `<svg class="miniChart" viewBox="0 0 324 158" aria-label="Sales versus plan. ${arr[src.point]?.label || "Quarter"}, ${change(arr[src.point]?.dv ?? total)}." role="img"><path d="M2 80H322" stroke="${light ? "#7faab8" : "#86a9b7"}"/>
 ${arr
   .map((d, i) => {
     const diff = (d.dv * 76) / lim,
       w = width * 0.64,
       x = 2 + (i + 0.18) * width,
       y = diff > 0 ? 80 - diff : 80;
     const color =
       i === src.point
         ? "#eda724"
         : d.dv > 0
           ? light
             ? "#42d5ed"
             : "#119cbc"
           : light
             ? "#b2cdd3"
             : "#a5bcc4";
     return `<rect x="${x}" y="${y}" width="${w}" height="${Math.abs(diff)}" fill="${color}"/>`;
   })
   .join("")}
 </svg>`;
}
function brief() {
  const d = currentSource(),
    added = st.added;
  const draft = st.writing
    ? `<div class="writer"><label class="meta" for="draftText">Opening paragraph</label><textarea id="draftText" maxlength="360" rows="5">${esc(st.edit)}</textarea><div class="actions">${button("saveDraft", ic("check") + "Done", "primary", st.edit.trim() ? "" : "disabled")}${button("cancelEdit", "Cancel", "textbtn")}</div></div>`
    : `<div class="prose"><p>${esc(st.draft)}</p></div>`;
  const suggestion = added
    ? `<div class="final"><p>${d.label} closed <span class="underline">${change(d.dv)}</span> at ${quantity(d.actual)}. ${d.desc}${button("goSales", "1", "inlineCite", 'aria-label="Open cited sales data"')}</p>
 <div class="editLink"><span class="saved">${ic("check")}Source linked</span>${button("undoInsert", ic("undo") + "Undo insert", "textbtn")}</div></div>`
    : `<div class="pull"><div class="smallHead">${ic("spark")}Suggested finding</div><p>${sourceCopy(d)}</p>
 <div class="actions">${button("insert", ic("plus") + (st.prior ? "Replace finding" : "Insert with source")) + (st.prior ? button("keepSource", "Keep previous", "textbtn") : button("goSales", "Change data", "textbtn"))}</div></div>`;
  return (
    header(
      "Writing &nbsp; / &nbsp; Team report",
      "Quarterly brief",
      button("goPresent", ic("screen") + "Preview slides", "primary", st.writing ? "disabled" : ""),
    ) +
    `<div class="authoring stageBody"><div class="docWrap">
 <article class="doc">${split('<span class="meta">Team notes &nbsp; / &nbsp; Q2</span>', !st.writing ? button("edit", ic("edit") + "Edit intro", "textbtn") : '<span class="tag">Editing</span>', "docHead")}
 <h2>Sales review</h2>${draft}
 ${!added && st.prior ? '<p class="hint">Current finding · ' + sourceCopy(periodData(st.prior.period)[st.prior.point]) + "</p>" : ""}${suggestion}
 </article></div>
 <aside class="asideSources"><div class="kicker">Source 01</div><h2>${d.label} sales</h2>
 <div class="sourceFig"><strong>${change(d.dv)}</strong>${littleGraph(st.source)}<div class="sm">Q2 &nbsp; · &nbsp; ${st.source.period ? "Fiscal periods" : "Weekly sales"} vs. plan</div></div>
 <div>${amountRow("Booked", quantity(d.actual)) + amountRow("Plan", quantity(d.target))}</div>
 <div class="sm">${d.desc}</div>
 ${button("goSales", "Inspect in Sales " + ic("next"), "secondary")}
 </aside></div>`
  );
}
function slides() {
  const saved = savedSource(),
    d = saved ? periodData(saved.period)[saved.point] : currentSource();
  return [
    {
      name: "Quarterly total",
      cat: "Q2 booked revenue",
      amount: quantity(gross),
      line: quantity(total) + " above plan",
      sub: "Quarter goal &nbsp; / &nbsp; $650,000",
    },
    ...(saved
      ? [
          {
            name: d.label,
            cat: d.label + " sales",
            amount: quantity(d.actual),
            line: change(d.dv),
            sub: esc(d.desc),
          },
        ]
      : []),
    {
      name: "Team notes",
      cat: "Team notes",
      text: st.draft,
      sub: "Sales review &nbsp; / &nbsp; Quarter 2",
    },
  ];
}
function showScreen() {
  const items = slides();
  st.slide = Math.min(st.slide, items.length - 1);
  const s = items[st.slide],
    phase = st.slide + 1;
  return `<div class="bigDisplay" aria-label="Shared slide">
 ${split(`<div class="sumName">${symbol}${s.cat}</div>`, `<span class="sm">${phase} &nbsp; / &nbsp; ${items.length}</span>`)}
 <div class="audWords">${s.amount ? `<div class="audNumber">${s.amount}</div><div class="audLabel">${s.line}</div>` : `<p class="audNote ${s.text.length > 145 ? "long" : ""}">${esc(s.text)}</p>`}</div>
 ${s.amount ? `<div class="audChart">${littleGraph(st.slide ? savedSource() : { period: 0, point: -1 }, true)}</div>` : ""}
 <div class="audBottom">${s.sub}</div></div>`;
}
function navSlides() {
  const arr = slides();
  return `<div class="slideNav"><div class="group">${button("slidePrev", ic("back"), "textbtn", 'aria-label="Previous slide" ' + (st.slide === 0 ? "disabled" : ""))}${button("slideNext", ic("arrow"), "textbtn", 'aria-label="Next slide" ' + (st.slide === arr.length - 1 ? "disabled" : ""))}<span>${arr[st.slide].name}</span></div>
 <div class="stepsRow">${arr.map(({ name }, i) => button("slide:" + i, "", "step", `aria-label="Slide ${i + 1} · ${name}" aria-pressed="${i === st.slide}"`)).join("")}</div></div>`;
}
function present() {
  const active = st.presenting,
    display = st.dest === 0 ? "Studio display" : "Meeting window";
  const preview = showScreen() + navSlides();
  const act = active
    ? button("stop", ic("stop") + "End sharing", "primary stop")
    : button("share", ic("play") + "Start presentation");
  if (st.meetingView) {
    return `<div class="displayOnly">${preview}<div class="split headerBack">${button("audience", ic("prev") + "Presenter view", "secondary")}<span class="sm">Audience preview &nbsp; / &nbsp; ${display}</span>${active ? act : ""}</div></div>`;
  }
  return (
    header(
      "Quarterly brief &nbsp; / &nbsp; Presentation",
      active ? "Presenting" : "Room preview",
      button("audience", ic("screen") + "Audience view", "secondary"),
    ) +
    `<div class="sharing"><div>
 ${split(`<span class="meta">${active ? "Now showing" : "Audience preview"}</span>`, active ? tag(ic("check") + display, "ok") : tag("Private preview"), "audienceHead")}
 ${preview}
 </div><aside class="presentSide">
 <div><label for="dest" class="kicker">Show on</label><select id="dest" ${active ? "disabled" : ""}><option value="0" ${st.dest === 0 ? "selected" : ""}>Studio display</option><option value="1" ${st.dest === 1 ? "selected" : ""}>Meeting window</option></select></div>
 <p class="sm">${slides().length} slides from the quarterly brief. ${active ? "This is a local simulation." : "Only the slides will appear in the audience view."}</p>
 ${act}
 <div class="private"><label for="private" class="meta">${ic("lock")}Private notes</label><textarea id="private" rows="5" spellcheck="false" maxlength="640">${esc(st.privateNote)}</textarea></div>
 ${!active ? button("view:4", ic("prev") + "Edit the brief", "textbtn") : ""}
 </aside></div>`
  );
}
function render(focus = "", msg = "") {
  app.innerHTML = screen();
  if (page === 6) Atlas.mount();
  const tab = app.querySelector("[aria-current=page]");
  document.title = "Relay · " + views[page];
  if (tab) {
    const bar = tab.closest("nav");
    if (tab.offsetLeft + tab.offsetWidth > bar.clientWidth - 22 && bar.scrollWidth > bar.clientWidth)
      bar.scrollLeft = tab.offsetLeft - bar.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2;
  }
  if (focus) {
    const el = app.querySelector(focus[0] === "#" ? focus : '[data-act="' + focus + '"]');
    if (el && !el.disabled) {
      el.focus({ preventScroll: true });
      if (el.closest(".tabset"))
        el.closest(".tabset").scrollLeft =
          el.offsetLeft -
          el.closest(".tabset").offsetLeft -
          (el.closest(".tabset").clientWidth - el.offsetWidth) / 2;
    }
  }
  if (msg) live.textContent = msg;
}
function moveTo(n, f = "", push = true) {
  if (n === page) return;
  if (page === 5) {
    st.presenting = false;
    st.meetingView = false;
  }
  if (push) setRoute(n);
  st.lastPage[Number(page >= 6)] = page;
  page = n;
  render(f || "view:" + n, views[n]);
  window.scrollTo({ top: 0, behavior: "instant" });
}
function onAction(k) {
  const [a, index] = k.split(":"),
    i = Number(index);
  let focus = k,
    info = "",
    target = "";
  const t = st.thread;
  switch (a) {
    case "otherSet":
      moveTo(st.lastPage[Number(page < 6)]);
      return;
    case "view":
      if (page === 2 && i === 1) {
        st.thread = 0;
        st.revision = false;
      }
      moveTo(i);
      return;
    case "reset":
      dialog.showModal();
      return;
    case "cancelReset":
      dialog.close();
      return;
    case "confirmReset":
      dialog.close();
      st = initial();
      page = 0;
      setRoute(0);
      render("view:0", "Reset complete");
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    case "route":
      st.route = i;
      info = i ? "Coffee stop added. Arrive at 8:55 AM." : "Direct route. Arrive at 8:48 AM.";
      break;
    case "closeSteps":
      focus = "steps";
    case "steps":
      st.steps = !st.steps;
      target = ".pass";
      info = st.steps ? "Directions opened" : "Flight details";
      break;
    case "thread":
      st.thread = i;
      st.revision = false;
      st.reason = "";
      info = senders[i][1];
      break;
    case "discount":
      st.discount = i;
      info = cash(cost()) + " annually";
      break;
    case "slot":
      st.meeting = i;
      break;
    case "layout":
      st.layout = i;
      break;
    case "approve":
      st.decision[t] = [
        {
          status: "Approved",
          text: `Approved at ${st.discount}% off for 48 seats. Annual total is ${cash(cost())}.`,
        },
        {
          status: "Confirmed",
          text: `Tuesday at ${timeslots[st.meeting]} Phoenix time works for me. See you at the west entrance.`,
        },
        {
          status: "Confirmed",
          text: `Please reserve the ${setups[st.layout || 0].toLowerCase()} layout.`,
        },
      ][t];
      focus = "undoReply";
      info = st.decision[t].text;
      break;
    case "undoReply":
      st.decision[t] = null;
      st.revision = false;
      focus = "approve";
      info = "Reply undone";
      break;
    case "askReply":
      st.revision = true;
      st.reason = initialReply[t];
      focus = "#reason";
      target = ".revise";
      break;
    case "cancelReply":
      st.revision = false;
      focus = "askReply";
      break;
    case "customReply":
      if (!st.reason.trim()) return;
      st.decision[t] = { status: "Replied", text: st.reason.trim() };
      st.revision = false;
      focus = "undoReply";
      info = "Reply added to sample thread";
      break;
    case "crm":
    case "field":
      st.reviewRow = i;
      info = reviewFields[i][0] + (i === 0 && !st.applied ? " differs. Order 48. CRM 46." : " matches.");
      break;
    case "seats":
      st.seats = 48;
      st.applied = true;
      st.defer = false;
      focus = "undoSeats";
      info = "Seat count updated to 48.";
      break;
    case "undoSeats":
      st.seats = 46;
      st.applied = false;
      st.reviewRow = 0;
      focus = "seats";
      info = "Seat count restored to 46.";
      break;
    case "keep":
      st.defer = true;
      focus = "returnSeats";
      info = "Review paused";
      break;
    case "returnSeats":
      st.thread = 0;
      moveTo(1);
      return;
    case "period":
      if (i !== st.period) {
        st.point = i ? (st.point < 4 ? 0 : st.point < 8 ? 1 : 2) : [0, 4, 8][st.point];
        st.period = i;
      }
      break;
    case "drill":
      st.point = [0, 4, 8][st.point];
      st.period = 0;
      focus = "point:" + st.point;
      break;
    case "point":
      st.point = i;
      info = sourceCopy(periodData(st.period)[i]);
      break;
    case "toBrief":
      if (st.source.period !== st.period || st.source.point !== st.point) {
        if (st.added) st.prior = { ...st.source };
        st.source = { period: st.period, point: st.point };
        st.added =
          !!st.prior && st.prior.period === st.source.period && st.prior.point === st.source.point;
        if (st.added) st.prior = null;
      }
      moveTo(4);
      return;
    case "goSales":
      st.point = st.source.point;
      st.period = st.source.period;
      moveTo(3);
      return;
    case "insert":
      st.added = true;
      focus = "undoInsert";
      info = "Finding inserted with source";
      break;
    case "undoInsert":
      if (st.prior) {
        st.source = st.prior;
        st.prior = null;
        st.added = true;
        focus = "goSales";
        info = "Previous source restored";
      } else {
        st.added = false;
        focus = "insert";
        info = "Finding removed";
      }
      break;
    case "keepSource":
      st.source = st.prior;
      st.prior = null;
      st.added = true;
      focus = "goSales";
      break;
    case "edit":
      st.edit = st.draft;
      st.writing = true;
      focus = "#draftText";
      break;
    case "saveDraft":
      if (!st.edit.trim()) return;
      st.draft = st.edit.trim();
      st.writing = false;
      focus = "edit";
      info = "Introduction updated";
      break;
    case "cancelEdit":
      st.writing = false;
      focus = "edit";
      break;
    case "goPresent":
      st.slide = st.added ? 1 : 0;
      moveTo(5);
      return;
    case "slideNext":
      st.slide = Math.min(st.slide + 1, slides().length - 1);
      if (st.slide === slides().length - 1) focus = "slidePrev";
      break;
    case "slidePrev":
      st.slide = Math.max(st.slide - 1, 0);
      if (!st.slide) focus = "slideNext";
      break;
    case "slide":
      st.slide = i;
      break;
    case "share":
      st.presenting = true;
      target = ".bigDisplay";
      focus = "stop";
      info = "Presentation started locally. Private notes hidden.";
      break;
    case "stop":
      st.presenting = st.meetingView = false;
      focus = "share";
      info = "Presentation stopped";
      break;
    case "audience":
      st.meetingView = !st.meetingView;
      info = st.meetingView ? "Audience view" : "Presenter view";
      target = ".bigDisplay";
      break;
    default:
      if (page >= 6) Scenes.act(a, i, k);
      return;
  }
  render(focus, info);
  if (a === "point") {
    app.querySelectorAll(".val").forEach((el) => (el.style.animation = "none"));
  }
  if (a === "steps") {
    app.querySelector(".routeTrace").style.animation = "none";
  }
  if (target && window.innerWidth <= 740)
    app.querySelector(target)?.scrollIntoView({ block: "nearest" });
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-act]");
  if (!b || b.disabled) return;
  onAction(b.dataset.act);
});
document.addEventListener("input", (e) => {
  const { id, value } = e.target;
  if (page >= 6) Scenes.input(id, value);
  if (id === "private") st.privateNote = value;
  if (id === "draftText") {
    st.edit = value;
    app.querySelector('[data-act="saveDraft"]').disabled = !value.trim();
  }
  if (id === "reason") {
    st.reason = value;
    app.querySelector('[data-act="customReply"]').disabled = !value.trim();
  }
  if (id === "dest") {
    st.dest = Number(value);
    render("#dest");
  }
});
document.addEventListener("keydown", (e) => {
  if (dialog.open || e.target.closest("input,textarea,select")) return;
  if (page === 5) {
    if (e.key === "ArrowRight") onAction("slideNext");
    if (e.key === "ArrowLeft") onAction("slidePrev");
    if (e.key === "Escape") {
      if (st.meetingView) onAction("audience");
      else if (st.presenting) onAction("stop");
    }
  }
  if (page === 3 && e.target.closest(".chart") && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
    e.preventDefault();
    onAction(
      "point:" +
        Math.max(
          0,
          Math.min(periodData(st.period).length - 1, st.point + (e.key === "ArrowRight" ? 1 : -1)),
        ),
    );
  }
});
render();
