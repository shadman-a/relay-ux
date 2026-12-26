"use strict";
// New examples share the shell, navigation, focus handling and reset behavior in main.js.
const Scenes = (() => {
  const names = ["Globe", "Arrival", "Reply", "Focus", "Desk", "Sources", "Kitchen"];
  const times = ["3:07", "0:38", "1:02", "1:24", "2:22", "3:44", "5:42"];
  const moments = [
    "Globe to map",
    "Hotel arrival",
    "A promise in a reply",
    "Five-minute mode",
    "From phone to desk",
    "Research in context",
    "Cooking together",
  ];
  const promises = ["first thing tomorrow", "tomorrow at 10", "tomorrow afternoon"];
  const draft = (i) => `I’ll review the proposal ${promises[i]}.`;
  const windowSizes = [2, 5, 10];
  const tasks = [
    {
      id: 0,
      minutes: 2,
      name: "Approve the proof",
      from: "Maya Chen",
      type: "Voicemail",
      detail: "The printer can still fit us in today. Is the courtyard drawing ready for the cover?",
      answers: ["Use the courtyard", "Hold the print run"],
    },
    {
      id: 1,
      minutes: 1,
      name: "Pick a meeting point",
      from: "Qin Li",
      type: "Message",
      detail: "I’ll meet you at Park Station. Which exit is closest to the site?",
      answers: ["North exit", "South exit"],
    },
    {
      id: 2,
      minutes: 3,
      name: "Choose a delivery",
      from: "Dani Torres",
      type: "Delivery",
      detail: "The nursery has the trees ready for Friday. When will the crew be there to unload?",
      answers: ["8 to 10 AM", "2 to 4 PM"],
    },
    {
      id: 3,
      minutes: 7,
      name: "Review the estimate",
      from: "Sam Bell",
      type: "Estimate",
      detail:
        "The timber benches cost $1,200 each. The stone ones cost $1,500. We have $5,000 for four.",
      answers: ["Timber · $4,800", "Request a new quote"],
    },
  ];
  function initial() {
    return {
      atlas: Atlas.initial(),
      arrived: false,
      fields: [true, true, false],
      sharing: false,
      stopped: false,
      body: draft(0),
      manuallyPicked: null,
      booked: null,
      ignored: false,
      budget: new RelayBudget(tasks),
      task: 0,
      replies: [],
      sheet: 0,
      device: 1,
      notes: ["", "", ""],
      links: [false, false, false],
      batch: 1,
      listed: false,
      restocked: false,
      cooking: -1,
    };
  }
  const model = () => st.scenes;
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const pick = (key, body, chosen, cls = "lineChoice", attrs = "") =>
    button(key, body, cls, `aria-pressed="${chosen}" ${attrs}`);
  const flow = (...nodes) => `<div class="actions">${nodes.join("")}</div>`;
  const hint = (icon, label) => `<span class="hintcap sm">${ic(icon)}${label}</span>`;
  const label = (v) => `<span class="meta">${v}</span>`;
  const scene = (title, left, right, kind) =>
    title +
    `<div class="scenes stageBody ${kind}"><section class="work">${left}</section><aside class="related">${right}</aside></div>`;
  const svg = (w, h, content, text = "") =>
    `<svg viewBox="0 0 ${w} ${h}" ${text ? `role="img" aria-label="${text}"` : 'aria-hidden="true"'}>${content}</svg>`;

  // Arrival. The traveler can see the exact combination of fields before sharing.
  const fields = [
    ["Arrival time", "6:42 PM"],
    ["Luggage", "2 bags"],
    ["Room preference", "High floor"],
  ];
  function skyline() {
    function building(x, width, height, color, face, lit) {
      const columns = Math.floor(width / 8);
      return `<g transform="translate(${x} ${236 - height})">
        <path fill="${color}" d="M0 0h${width}v${height}H0z"/>
        <path fill="${face}" d="M${width} 0l12 7v${height}h-12z"/>
        ${repeat(Math.floor((height - 6) / 10), (r) =>
          repeat(
            columns,
            (c) =>
              `<rect x="${4 + c * 8}" y="${6 + r * 10}" width="4" height="5" fill="${(r * 5 + c * 9 + x) % 11 === 2 ? "#ffe593" : lit}"/>`,
          ),
        )}
      </g>`;
    }
    return svg(
      760,
      296,
      `
      <defs><linearGradient id="evening" x2="0" y2="1"><stop stop-color="#d7eff7"/><stop offset=".78" stop-color="#fff3cf"/></linearGradient></defs>
      <path fill="url(#evening)" d="M0 0h760v296H0z"/>
      <circle cx="572" cy="93" r="51" fill="#ffd177"/>
      <path stroke="white" stroke-width="3" opacity=".72" d="M0 107h208m-100 6h131M506 78h232m-257-5h112M251 45h100m-70 6h145"/>
      <path fill="#adcfd7" d="M0 170Q127 127 220 162T399 153T611 166T760 139V273H0Z"/>
      <g fill="#86b6c6">${repeat(39, (i) => `<rect x="${i * 20 - 5}" y="${179 - ((i * 47) % 61)}" width="${12 + ((i * 7) % 16)}" height="116"/>`)}</g>
      <path fill="#528ea6" d="M192 177V80h-4v-5h3V66h4V36h2V19h2v17h2v30h4v9h3v5h-5v97Z"/>
      <path stroke="#dbf0ef" stroke-width="2" d="M191 69h14m-14 4h14"/>
      <path fill="#4386a2" d="M445 185V90q17-8 34 0v95Z"/><path stroke="#87bbcb" stroke-width="28" stroke-dasharray="2 3" d="M462 99v78"/>
      ${[
        [53, 40, 112],
        [110, 43, 86],
        [160, 23, 100],
        [235, 56, 125],
        [267, 54, 134],
        [341, 31, 94],
        [390, 33, 115],
        [512, 64, 71],
        [608, 33, 117],
        [709, 38, 96],
      ]
        .map((p) => building(...p, "#5799af", "#307592", "#91c1cc"))
        .join("")}
      ${[
        [-18, 70, 86],
        [75, 47, 59],
        [200, 28, 77],
        [250, 33, 51],
        [316, 47, 63],
        [419, 34, 81],
        [477, 49, 55],
        [576, 28, 79],
        [679, 38, 94],
        [726, 37, 102],
      ]
        .map((p) => building(...p, "#1f647d", "#11556f", "#49869c"))
        .join("")}
      <path d="M0 215q101-28 201-1t207-1 195-6 157-7V296H0Z" fill="#2c6599"/>
      ${repeat(24, (i) => `<circle cx="${i * 33}" cy="${222 + Math.sin(i * 0.91) * 9}" r="${9 + (i % 4) * 4}" fill="#2c6599"/>`)}
      <path fill="none" stroke-width="3" stroke="#8cb7bf" d="M0 270H285Q333 270 370 250T460 228H760"/>
      <path fill="none" stroke-width="5" stroke="#63eeff" d="M68 270H285Q333 270 370 250T460 228H657"/>
      <g fill="#fff" stroke="#00a5c7" stroke-width="4"><circle cx="68" cy="270" r="7"/><circle cx="657" cy="228" r="8"/></g>
      <circle cx="370" cy="250" r="17" fill="#007da2" stroke="#fff" stroke-width="3"/>
      <path fill="white" d="m377 243-6 15-2-6-7-1Z"/>
      <g fill="none" stroke="#fff" stroke-width="1.5"><circle cx="657" cy="177" r="32" stroke-dasharray="28 5"/><path d="M657 145V96L623 62h-87"/><path d="M518 43h-8v22h8"/></g>
      <text x="519" y="57" fill="#154991" font-weight="600" font-size="16">Park Hotel</text>
      <path d="M657 215c-4-6-20-24-20-37a20 20 0 1 1 40 0c0 13-16 31-20 37" fill="#fff"/><circle cx="657" cy="178" r="9" fill="#007899"/>
      `,
    );
  }
  function arrival() {
    const s = model(),
      count = s.fields.filter(Boolean).length;
    return scene(
      header(
        "Johannesburg   /   Airport transfer",
        s.arrived ? "Welcome to Park Hotel" : "On the way to the hotel",
        hint("time", s.arrived ? "Checked in" : "18 min to check-in"),
      ),
      `<div class="cityArt">${skyline()}</div>
       <div class="tripLine">${pair("From", "O.R. Tambo")} ${ic("next")} ${pair("To", "Park Hotel")} ${pair("Arrival", "6:42 PM")}</div>
       <div class="fieldSet">${label("Details for the hotel")}
       <div class="fieldRow">${fields
         .map(([name, value], i) =>
           pick(
             "detail:" + i,
             `<span class="checkBox">${s.fields[i] ? ic("check") : ""}</span>${pair(name, value)}`,
             s.fields[i],
             "consent",
             s.sharing || s.arrived ? "disabled" : "",
           ),
         )
         .join("")}</div></div>`,
      `<div>${label(s.arrived ? "Access expired" : s.sharing ? "Shared now" : "Recipient preview")}<h2>Front desk</h2></div>
       ${hint("pin", "Park Hotel · Reservation 314")}
       <div class="receipt">${
         count
           ? fields
               .map(([name, value], i) => (s.fields[i] ? split(name, `<strong>${value}</strong>`) : ""))
               .join("")
           : "<p>No details selected.</p>"
       }</div>
       <p class="sm">${
         s.arrived
           ? "Checked in. All access has expired."
           : s.sharing
             ? "Only these details are visible until check-in."
             : s.stopped
               ? "Sharing stopped. The desk no longer has access."
               : "Choose what the front desk can see until check-in."
       }</p>
       <div class="bottom">${hint("lock", "Your live location stays private.")}
       ${
         s.arrived
           ? button("restartTrip", "Start another trip")
           : s.sharing
             ? flow(button("stopSharing", "Stop sharing", "secondary"), button("checkIn", "Check in"))
             : button("shareTrip", ic("send") + "Share once", "primary", count ? "" : "disabled")
       }</div>`,
      "arrivalScene",
    );
  }

  // Reply. Parse only the phrases this example offers. A vague message never books a slot.
  const slots = ["8:30 AM", "9:00 AM", "10:00 AM", "10:30 AM", "2:00 PM"];
  const occupied = { 0: "Team check-in", 2: "Supplier call" };
  function proposed() {
    const s = model();
    if (s.booked !== null) return s.booked;
    if (s.manuallyPicked !== null) return s.manuallyPicked;
    if (s.ignored) return null;
    const matches = promises
      .map((p, i) => (s.body.toLowerCase().includes(p) ? i : -1))
      .filter((i) => i >= 0);
    if (matches.length !== 1) return null;
    return [1, 3, 4][matches[0]];
  }
  function schedule() {
    const s = model(),
      slot = proposed(),
      saved = s.booked !== null;
    const caption = saved
      ? "Review saved with the proposal attached."
      : s.ignored
        ? "Suggestion dismissed. Choose any open time."
        : slot === null
          ? "Choose a time or try one of the phrases."
          : s.manuallyPicked !== null
            ? "You picked this time."
            : slot === 3
              ? "10 AM is busy. The next opening is 10:30."
              : slot === 1
                ? "Your first free half hour starts at 9."
                : "Your afternoon opens at 2.";
    return `<div>${label("Tomorrow   /   Wednesday")}<h2>${saved ? "On your calendar" : "Find 30 minutes"}</h2></div>
      <div class="diary">${slots
        .map((time, i) => {
          const selected = slot === i;
          const text = selected ? "Review proposal" : occupied[i] || "Available";
          const row = `<span class="num">${time}</span><span>${text}</span>${selected ? ic(saved ? "check" : "calendar") : ""}`;
          return occupied[i] || saved
            ? `<div class="appt ${selected ? "booked" : ""}">${row}</div>`
            : pick("chooseTime:" + i, row, selected, "appt");
        })
        .join("")}</div>
      <p class="sm" aria-live="polite">${caption}</p>
      <div class="bottom">${
        saved
          ? flow(button("view:10", "Open at desk"), button("undoPlan", ic("undo") + "Undo", "textbtn"))
          : flow(
              button(
                "book",
                "Save review",
                "primary",
                slot === null || !s.body.trim() ? "disabled" : "",
              ),
              button("dismiss", "Dismiss", "textbtn", slot === null ? "disabled" : ""),
            )
      }</div>`;
  }
  function reply() {
    const s = model(),
      saved = s.booked !== null;
    return scene(
      header("Qin Li   /   Project mail", "Courtyard proposal", hint("note", "One attachment")),
      `<div class="mailFrom"><span class="senderDot">QL</span><div><strong>Qin Li</strong><p class="sm">To you · 6:24 PM</p></div></div>
       <p class="sceneQuote">Could you check the planting plan before I send it to the client?</p>
       <div class="attachment">${ic("note")} Courtyard proposal <span class="sm">3 pages</span></div>
       <div class="replyArea"><label for="promise" class="meta">Your reply</label>
        <textarea id="promise" rows="3" maxlength="320" ${saved ? "readonly" : ""}>${esc(s.body)}</textarea>
        ${
          saved
            ? hint("calendar", `Review tomorrow at ${slots[s.booked]} · 30 min`)
            : `<div class="phrases"><span class="sm">Try</span>${promises.map((p, i) => button("promise:" + i, p, "phrase")).join("")}</div>`
        }
       </div>`,
      schedule(),
      "replyScene",
    );
  }

  // Focus. The line is a countdown driven by completed tasks, never by a real clock.
  function focus() {
    const s = model(),
      b = s.budget;
    const selected = b.available.find((t) => t.id === s.task) || b.available[0];
    const last = s.replies.at(-1);
    const line = `<div class="platform">${RelayDial(b.remaining, b.minutes, "Next train")}
    <div class="destination"><strong>Park Station</strong><p class="sm">Platform 2</p></div></div>`;
    const queue = `<div class="taskList">${split(label("Fits your wait"), `<span class="sm">${b.done.length} of ${tasks.length} done</span>`)}
      ${
        b.available
          .map((task) =>
            pick(
              "task:" + task.id,
              `<span>${task.name}<small>${task.from}</small></span>
        <span class="sm">${task.minutes} min</span>${ic("arrow")}`,
              selected === task,
              "queueItem",
            ),
          )
          .join("") || `<p>${b.remaining ? "Save the longer tasks for later." : "Time to board."}</p>`
      }</div>`;
    const detail = selected
      ? `<div>${label(selected.type === "Voicemail" ? "Voicemail   /   Transcript" : selected.type)}<h2>${selected.from}</h2></div>
      ${
        selected.type === "Voicemail"
          ? `<div class="voice" aria-hidden="true">${repeat(75, (i) => `<i style="height:${6 + Math.round(28 * Math.abs(Math.sin(i * 0.35) * Math.sin(i * 0.8)))}px"></i>`)}</div>`
          : ""
      }
      <p class="sceneQuote">${selected.detail}</p>
      <div class="vstack">${label(`Reply   /   ${selected.minutes} min`)}
      ${selected.answers.map((a, i) => button("doTask:" + i, a, i === 0 ? "primary" : "secondary")).join("")}</div>`
      : `<div>${label("Your queue")}<h2>${b.remaining ? "All caught up" : "Train arriving"}</h2></div>
       <p>${b.done.length} completed. ${tasks.length - b.done.length} saved for later.</p>
       <div class="vstack">${s.replies.map((r) => `<div><strong>${r.from}</strong><p>${r.answer}</p></div>`).join("")}</div>
       ${button("restartWait", "Start another wait", "secondary")}`;
    return scene(
      header(
        "In transit   /   Quick replies",
        "Before the train",
        group(
          "window",
          windowSizes.map((v) => v + " min"),
          windowSizes.indexOf(b.minutes),
          "Set a new wait time",
        ),
      ),
      line + queue,
      detail +
        `<div class="bottom">${
          last
            ? split(
                `<p class="sm">${last.from} · ${last.answer}</p>`,
                button("undoTask", ic("undo") + "Undo", "textbtn"),
              )
            : hint("time", "Each reply uses its estimated time.")
        }</div>`,
      "focusScene",
    );
  }

  // Desk and Sources use the same page index, notes and citations.
  const sheets = [
    {
      name: "Planting plan",
      detail: "Space for 12 trees",
      asset: "tree",
      before: "The new courtyard makes room for ",
      phrase: "12 shade trees",
      after: " along the east edge.",
      source: "Nursery order",
      ref: "Plant schedule · Line 04",
      caption: "Six pairs of serviceberry trees arrive on Friday.",
    },
    {
      name: "Water use",
      detail: "30% less water",
      asset: "chart",
      before: "Drip irrigation would use ",
      phrase: "30% less water",
      after: " than the existing sprinklers each week.",
      source: "Water estimate",
      ref: "Irrigation study · Table 2",
      caption: "The estimate drops from 1,000 to 700 liters per week.",
    },
    {
      name: "Opening day",
      detail: "Four weeks on site",
      asset: "calendar",
      before: "The crew needs ",
      phrase: "four weeks on site",
      after: " to finish the courtyard before opening day.",
      source: "Crew schedule",
      ref: "Build plan · Phase 1",
      caption: "Two weeks for paving, one for planting and one for inspection.",
    },
  ];
  function garden() {
    // Axonometric section. Keep every element in the same projected coordinate system.
    const pt = (x, y, z = 0) => [300 + x * 1.22 - y * 1.08, 20 + x * 0.49 + y * 0.52 - z];
    const rect = (x, y, w, h, z) =>
      [pt(x, y, z), pt(x + w, y, z), pt(x + w, y + h, z), pt(x, y + h, z)].join(" ");
    function slab(x, y, w, d, h, top, front = "#86b3d2", side = "#528baa") {
      return `<polygon points="${[pt(x + w, y), pt(x + w, y + d), pt(x + w, y + d, h), pt(x + w, y, h)].join(" ")}" fill="${side}"/>
        <polygon points="${[pt(x, y + d), pt(x + w, y + d), pt(x + w, y + d, h), pt(x, y + d, h)].join(" ")}" fill="${front}"/>
        <polygon points="${rect(x, y, w, d, h)}" fill="${top}"/>`;
    }
    function tree(x, y, n) {
      const [a, b] = pt(x, y, 12),
        scale = 0.91 + (n % 3) * 0.11;
      return `<g transform="translate(${a} ${b}) scale(${scale})">
        <ellipse cx="10" cy="2" rx="18" ry="5" fill="#256c8b" opacity=".22"/>
        <path stroke="#195a6e" stroke-width="2" d="M0 0v-39"/>
        <path fill="${n % 2 ? "#54c2a9" : "#91d891"}" d="M-15-31 -9-44 3-49 13-39 16-23 10-15 -6-14 -13-21Z"/>
        <path fill="#027c80" d="M3-49 13-39 16-23 10-15 -6-14 1-24Z" opacity=".57"/>
        <path fill="#d4ffdc" d="M-15-31 -9-44 3-49 -3-35Z" opacity=".8"/>
        <path fill="none" stroke="#fff" stroke-opacity=".6" stroke-width=".8" d="M-13-21-3-35 13-39 1-24-13-21M3-49-3-35 1-24 10-15M-6-14 1-24 16-23"/>
      </g>`;
    }
    return svg(
      630,
      290,
      `<path fill="#eaf7ff" d="M0 0h630v290H0Z"/>
      <g stroke="#8ec2e4" stroke-width=".55" fill="none" opacity=".55">${repeat(
        30,
        (i) =>
          `<polyline points="${pt(-300, i * 20 - 140)} ${pt(500, i * 20 - 140)}"/><polyline points="${pt(i * 20 - 140, -250)} ${pt(i * 20 - 140, 600)}"/>`,
      )}</g>
      ${slab(18, 10, 211, 249, 9, "#fff")}
      ${slab(30, 22, 72, 222, 11, "#bee9ce", "#9ec8bd", "#82bcbe")}
      ${slab(145, 22, 72, 222, 11, "#b4e5bd", "#9ec8bd", "#82bcbe")}
      ${repeat(20, (i) => slab(104, 15 + 12 * i, 39, 11, 10, "#e5f0f9", "#c9e3f0", "#bdd8e9"))}
      ${[60, 186].map((x) => `<polyline points="${pt(x, 24, 12)} ${pt(x, 240, 12)}" fill="none" stroke="#0097fa" stroke-dasharray="3 3" stroke-width="2"/>`).join("")}
      ${repeat(6, (j) => tree(60, 44 + 35 * j, j))}
      ${repeat(6, (j) => tree(186, 44 + 35 * j, j + 1))}
      <path d="M46 73h103l73 20m195 126 46 22h116" stroke="#3385b5" stroke-width="1.4" fill="none"/>
      <g font-size="14" font-weight="500" fill="#2a587b"><text x="46" y="64">West row</text><text x="467" y="231">East row</text></g>
      <path d="M534 77h58m-58-4v8m58-8v8" stroke="#3579a8" stroke-width="2"/>
      <text x="534" y="66" fill="#366a88" font-size="14">Site plan</text>`,
      "Two rows of six trees on either side of the main path.",
    );
  }
  function drawing(i) {
    if (i === 0) return garden();
    if (i === 1)
      return svg(
        630,
        290,
        `<path fill="#eff7fa" d="M0 0h630v290H0Z"/>
      <g fill="#234d5c" font-size="20"><text x="35" y="52">Sprinklers</text><text x="35" y="171">Drip irrigation</text></g>
      <path d="M35 65h552v54H35Z" fill="#a3c7d4"/><path d="M35 184h386.4v54H35Z" fill="#007da3"/>
      <g font-size="24" font-weight="600"><text x="54" y="101" fill="#11394a">1,000 L</text><text x="54" y="220" fill="#fff">700 L</text></g>
      <text x="451" y="220" fill="#416d0a" font-size="26">−30%</text>`,
        sheets[i].caption,
      );
    return svg(
      630,
      290,
      `<path fill="#eff7fa" d="M0 0h630v290H0Z"/>
      ${repeat(
        4,
        (j) => `<text x="${34 + j * 144}" y="43" font-size="19" fill="#366174">Week ${j + 1}</text>
      <path stroke="#c0d6df" d="M${34 + j * 144} 58v205"/>`,
      )}
      ${["Paving", "Planting", "Inspection"]
        .map(
          (name, j) => `<g transform="translate(${[34, 322, 466][j]} ${69 + 65 * j})">
      <rect width="${j ? 134 : 278}" height="51" fill="${["#116a8a", "#077a80", "#527718"][j]}"/>
      <text x="14" y="33" font-size="19" fill="#fff">${name}</text></g>`,
        )
        .join("")}`,
      sheets[i].caption,
    );
  }
  function pageList() {
    const s = model();
    return `<div class="pageStrip">${sheets
      .map((item, i) =>
        pick(
          "sheet:" + i,
          `<span class="thumbnail">${drawing(i)}</span>
        <span><small>0${i + 1}${s.links[i] ? " · Cited" : ""}</small>${item.name}</span>`,
          s.sheet === i,
          "sheetPick",
        ),
      )
      .join("")}</div>`;
  }
  function desk() {
    const s = model(),
      i = s.sheet,
      item = sheets[i];
    const time = s.booked !== null ? `Review · Wednesday at ${slots[s.booked]}` : "Proposal from Qin Li";
    return scene(
      header(
        "Workspace   /   " + time,
        "Courtyard proposal",
        group("device", ["Phone", "Desk"], s.device, "Reading surface"),
      ),
      `<div class="deskCanvas">${s.device ? sheets.map((sheet, j) => (i === j ? "" : button("sheet:" + j, drawing(j) + sheet.name, "edgePage " + (j === (i + 1) % 3 ? "rightPage" : "leftPage")))).join("") : ""}<div class="paperSheet">
         ${split(label("Page 0" + (i + 1)), label("Courtyard"))}<h2>${item.name}</h2>
         ${drawing(i)}<div class="split wrap"><p>${item.detail}</p>${s.links[i] ? tag(ic("check") + "Source attached", "ok") : ""}</div>
       </div></div>${pageList()}`,
      `<div>${label("Page " + (i + 1) + " of 3")}<h2>${item.name}</h2></div>
        <p>${item.before}${item.phrase}${item.after}</p>
        <div class="vstack"><label class="meta" for="pageNote">Note on this page</label>
        <textarea id="pageNote" maxlength="240" rows="3" placeholder="Add a note…">${esc(s.notes[i])}</textarea>
        <p class="sm">Your page and notes follow you between phone and desk.</p></div>
        <div class="bottom">${flow(
          button("device:" + (1 - s.device), s.device ? "Move to phone" : "Open on desk"),
          button("view:11", s.links[i] ? "View source" : "Check source", "textbtn"),
        )}
        ${button("view:8", s.booked !== null ? "Review appointment" : "See Qin’s message", "deskMail")}</div>`,
      "deskScene " + (s.device ? "largeDesk" : "smallDesk"),
    );
  }
  function evidence() {
    const s = model(),
      i = s.sheet,
      item = sheets[i];
    return scene(
      header(
        "Proposal   /   Supporting material",
        "Check the details",
        hint("note", s.links.filter(Boolean).length + " of 3 cited"),
      ),
      `<div class="evidenceDoc">${label("Client brief   /   Courtyard")}
       <h2>A cooler place to meet</h2>
       <div class="linkedText">${sheets
         .map(
           (d, j) =>
             `<p>${d.before}${pick(
               "claim:" + j,
               d.phrase + (s.links[j] ? `<sup>[${j + 1}]</sup>` : ""),
               i === j,
               "claim",
             )}${d.after}</p>`,
         )
         .join("")}</div>
       <div class="bottom">${
         s.links.some(Boolean)
           ? label("References") +
             sheets
               .map((d, j) =>
                 s.links[j] ? button("citation:" + j, `[${j + 1}]  ${d.ref}`, "refLink") : "",
               )
               .join("")
           : hint("spark", "Choose an underlined phrase to inspect its source.")
       }</div></div>`,
      `<div>${label("Source " + (i + 1) + "   /   " + item.ref)}<h2>${item.source}</h2></div>
       <div class="proofImage">${drawing(i)}</div>
       <p>${item.caption}</p>
       <div class="bottom">${flow(
         s.links[i]
           ? button("cite", ic("undo") + "Remove citation", "secondary")
           : button("cite", ic("plus") + "Cite source"),
         button("view:10", "See page " + (i + 1), "textbtn"),
       )}</div>`,
      "proofScene",
    );
  }

  // Kitchen. Scale a recipe and compare it with the same pantry throughout the session.
  const pantry = [
    { name: "Pancake mix", units: "g", amount: 150, stock: 500 },
    { name: "Milk", units: "ml", amount: 160, stock: 400 },
    { name: "Eggs", units: "", amount: 1, stock: 1 },
    { name: "Blueberries", units: "g", amount: 60, stock: 150 },
  ];
  function ingredientGlass(item, index) {
    const shapes = [
      '<path d="M27 31h75L95 102H32Zm8 13h59m-48-13V14h38v17M55 55h20v24H55zM85 32v68M40 32v68"/>',
      '<path d="M50 12h30v12H50zm3 12v9q0 5-10 16-5 4-5 12v40h54V61q0-9-6-14-9-10-9-14v-9M39 59h52M46 64v28m26-27h11m-6 8h6m-11 8h11m-6 8h6"/>',
      '<path d="M46 102C5 102 26 38 46 38s41 64 0 64Zm25-2c38 15 43-45 23-59-7-6-18 2-24 11M34 79q0-14 8-23M86 55q5 1 5 11"/>',
      '<path d="M19 72h92q-4 22-26 30H45Q23 94 19 72ZM26 70a13 13 0 1 1 23 0M53 70a13 13 0 1 1 23 0M80 70a13 13 0 1 1 23 0M39 49a13 13 0 1 1 23 0M67 49a13 13 0 1 1 23 0M54 29a13 13 0 1 1 22 0M25 81h77"/>',
    ];
    const need = index === 2 ? model().batch + 1 : Number(item.need.split(" ")[0]);
    const stock = Number(item.stock.split(" ")[0]);
    return `<figure class="glassIngredient ${item.missing ? "insufficient" : ""}">
      ${svg(
        130,
        146,
        `<ellipse cx="65" cy="108" rx="57" ry="9" fill="#ffffff66" stroke="currentColor" stroke-opacity=".45"/>
        <g fill="none" stroke="currentColor" stroke-width="1.95" stroke-linejoin="round" stroke-linecap="round">${shapes[index]}</g>
        <path d="M11 134H119" stroke="#a3c9d9" stroke-width="3"/>
        <path d="M11 134H${11 + 108 * Math.min(1, stock / need)}" stroke="currentColor" stroke-width="3"/>
        <path stroke="#fff" stroke-width="5" stroke-dasharray="1.5 4.5" d="M11 134H119"/>`,
      )}
      <figcaption><b>${item.need}</b>${item.name}</figcaption>
    </figure>`;
  }
  function ingredients() {
    const s = model();
    return pantry.map((p) => {
      const need = p.amount * (s.batch + 1),
        stock = s.restocked ? Math.max(p.stock, need) : p.stock;
      const format = (n) => (n + " " + p.units).trim();
      return {
        name: p.name,
        need: format(need),
        stock: format(stock),
        missing: stock < need ? format(need - stock) : "",
      };
    });
  }
  function kitchen() {
    const s = model(),
      items = ingredients(),
      short = items.filter((p) => p.missing);
    const count = (s.batch + 1) * 6,
      step = s.cooking;
    const instructions = [
      [
        "Mix the batter",
        `Whisk ${items[2].need} ${s.batch ? "eggs" : "egg"} with ${items[1].need} of milk. Stir in ${items[0].need} of pancake mix until just combined.`,
      ],
      [
        "Fold in the fruit",
        `Gently fold ${items[3].need} of blueberries into the batter. Keep a few for the top.`,
      ],
      [
        "Cook in batches",
        `Spoon ${count} small pancakes onto a warm nonstick griddle in batches. Flip when bubbles break on top and cook until golden and set through.`,
      ],
      ["Breakfast is ready", `Stack the ${count} pancakes and top with the reserved berries.`],
    ];
    const recipe = `<div class="recipeArt">${items.map(ingredientGlass).join("")}</div>
      <div class="pantryList"><div class="supply meta"><span>Ingredient</span><span>Need</span><span>On hand</span></div>
        ${items
          .map(
            (
              p,
              j,
            ) => `<div class="supply ${p.missing ? "short" : ""}"><span>${p.name}</span><strong>${p.need}</strong>
          <span>${p.stock}${p.missing ? ' <span class="sr">Short</span>' : ""}</span></div>`,
          )
          .join("")}</div>`;
    let next;
    if (step >= 0) {
      next = `<div>${label(step === 3 ? "Done" : `Step ${step + 1} of 3`)}<h2>${instructions[step][0]}</h2></div>
        <div class="progressLine"><i style="width:${Math.min(100, ((step + 1) * 100) / 3)}%"></i></div>
        <p class="sceneQuote">${instructions[step][1]}</p>
        <div class="bottom">${flow(
          button("cook:" + (step - 1), step === 0 ? "Back to pantry" : "Previous", "secondary"),
          button("cook:" + [1, 2, 3, -1][step], ["Next step", "Next step", "Finish", "Done"][step]),
        )}</div>`;
    } else if (short.length) {
      next = `<div>${label(s.listed ? "Shopping list" : "Pantry check")}<h2>${s.listed ? "On your list" : "Running short"}</h2></div>
        <p>${s.listed ? "Pick up these amounts to finish the batch." : `For ${count} pancakes, you still need`}</p>
        <div class="receipt">${short.map((p) => split(p.name, `<strong>+${p.missing}</strong>`)).join("")}</div>
        <div class="bottom">${
          s.listed
            ? flow(button("restock", ic("check") + "Mark picked up"), button("list", "Undo", "textbtn"))
            : flow(
                button("list", ic("plus") + "Add to list"),
                button("batch:0", "Make 6 instead", "textbtn"),
              )
        }</div>`;
    } else {
      next = `<div>${label("Pantry check")}<h2>Ready to cook</h2></div>
        <p>You have enough of all four ingredients for ${count} pancakes.</p>
        ${hint("time", "3 steps · About " + (10 + 5 * (s.batch + 1)) + " min")}
        <div class="bottom">${flow(
          button("cook:0", "Start cooking"),
          s.restocked ? button("restock", "Undo pickup", "textbtn") : "",
        )}</div>`;
    }
    return scene(
      header(
        "Kitchen   /   Weekend breakfast",
        "Blueberry pancakes",
        step < 0
          ? group(
              "batch",
              ["6", "12", "18"].map((t) => t + " pcs"),
              s.batch,
              "Pancakes per batch",
            )
          : hint("time", count + " pancakes"),
      ),
      recipe,
      next,
      "kitchenScene",
    );
  }

  function input(id, value) {
    const s = model();
    if (id === "pageNote") s.notes[s.sheet] = value;
    if (id === "promise") {
      s.body = value;
      s.manuallyPicked = null;
      s.ignored = false;
      app.querySelector(".replyScene .related").innerHTML = schedule();
    }
  }
  function act(key, i, focus) {
    const s = model();
    if (page === 6) return Atlas.act(key, i, focus);
    let message = "",
      target = "";
    switch (key) {
      case "detail":
        if (s.sharing) return;
        s.fields[i] = !s.fields[i];
        message = fields[i][0] + (s.fields[i] ? " included." : " hidden.");
        break;
      case "shareTrip":
        s.sharing = true;
        focus = "stopSharing";
        message = "Sharing selected details with the sample front desk.";
        break;
      case "checkIn":
        s.arrived = true;
        s.fields.fill(false);
        s.sharing = false;
        focus = "restartTrip";
        message = "Checked in. All access has expired.";
        break;
      case "restartTrip":
        s.arrived = false;
        s.stopped = false;
        s.fields = initial().fields;
        focus = "detail:0";
        break;
      case "stopSharing":
        s.sharing = false;
        s.stopped = true;
        focus = "shareTrip";
        message = "Access revoked.";
        break;
      case "promise":
        const matching = promises.find((phrase) => s.body.toLowerCase().includes(phrase));
        if (matching) {
          const start = s.body.toLowerCase().indexOf(matching);
          s.body = s.body.slice(0, start) + promises[i] + s.body.slice(start + matching.length);
        } else {
          s.body = s.body.trim()
            ? s.body.trim().replace(/[.!?]+$/, "") + " " + promises[i] + "."
            : draft(i);
        }
        s.manuallyPicked = null;
        s.ignored = false;
        message = "Suggested time " + slots[proposed()];
        break;
      case "dismiss":
        s.ignored = true;
        s.manuallyPicked = null;
        focus = "#promise";
        message = "Nothing scheduled.";
        break;
      case "chooseTime":
        s.manuallyPicked = i;
        message = slots[i] + " selected.";
        break;
      case "book":
        if (proposed() === null || !s.body.trim()) return;
        s.booked = proposed();
        focus = "view:10";
        message = "Saved for " + slots[s.booked] + ".";
        break;
      case "undoPlan":
        s.booked = null;
        focus = "book";
        message = "Appointment removed.";
        break;
      case "window":
      case "restartWait":
        if (key === "window" && windowSizes[i] === s.budget.minutes) return;
        s.budget.reset(windowSizes[i] || s.budget.minutes);
        s.replies = [];
        s.task = 0;
        if (key === "restartWait") focus = "task:0";
        message = "New wait. " + s.budget.available.length + " tasks fit.";
        break;
      case "task":
        s.task = i;
        message = tasks[i].name;
        target = ".related";
        break;
      case "doTask": {
        const task = s.budget.available.find((t) => t.id === s.task) || s.budget.available[0];
        if (!task || !s.budget.complete(task.id)) return;
        s.replies.push({ from: task.from, answer: task.answers[i] });
        s.task = s.budget.available[0]?.id;
        focus = s.task === undefined ? "restartWait" : "task:" + s.task;
        message = task.answers[i] + ". " + s.budget.remaining + " minutes left.";
        target = ".taskList";
        break;
      }
      case "undoTask":
        s.task = s.budget.undo().id;
        s.replies.pop();
        focus = "task:" + s.task;
        message = "Reply undone.";
        target = ".taskList";
        break;
      case "sheet":
      case "claim":
      case "citation":
        s.sheet = i;
        target = key === "sheet" ? ".deskCanvas" : ".related";
        message = key === "sheet" ? sheets[i].name : sheets[i].caption;
        break;
      case "device":
        s.device = i;
        message = (i ? "Desk" : "Phone") + " open to " + sheets[s.sheet].name;
        target = ".deskCanvas";
        break;
      case "cite":
        s.links[s.sheet] = !s.links[s.sheet];
        message = s.links[s.sheet] ? "Citation added." : "Citation removed.";
        break;
      case "batch":
        if (s.batch === i) return;
        s.batch = i;
        s.listed = s.restocked = false;
        message =
          (i + 1) * 6 +
          " pancakes. Pantry reset. " +
          ingredients().filter((x) => x.missing).length +
          " shortages.";
        break;
      case "list":
        s.listed = !s.listed;
        focus = s.listed ? "restock" : "list";
        message = s.listed ? "Missing ingredients added to list." : "List cleared.";
        break;
      case "restock":
        s.restocked = !s.restocked;
        focus = s.restocked ? "cook:0" : "restock";
        message = s.restocked ? "Pantry updated." : "Pickup undone.";
        break;
      case "cook":
        s.cooking = i;
        focus = "cook:" + (i === 3 ? -1 : i + 1);
        target = ".related";
        message = i === 3 ? "Breakfast is ready." : i < 0 ? "Pantry" : "Step " + (i + 1);
        break;
      default:
        return;
    }
    render(focus, message);
    if (target && innerWidth <= 740) app.querySelector(target)?.scrollIntoView({ block: "nearest" });
  }
  return {
    names,
    times,
    moments,
    initial,
    input,
    act,
    views: [Atlas.view, arrival, reply, focus, desk, evidence, kitchen],
  };
})();
