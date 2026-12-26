"use strict";
// Keep the scene controls outside the work surface. The shell shares the same action
// dispatcher as the original examples so a scene switch never discards a draft.
const Vision = (() => {
  const order = [6, 0, 7, 1, 8, 9, 2, 10, 3, 4, 11, 5, 12];
  const glyph = [
    "M3 15l8-5V4a1.5 1.5 0 0 1 3 0v6l8 5v2l-8-2.5v4.7l2 2v.5l-3.5-.8-3.5.8v-.5l2-2v-4.7L3 17Z",
    "M3 13V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 3v-3M7 9h10m-10 4h6",
    "M5 4h14v16H5zM2 12h20M9 8h6M9 16l2 1.5 4-3",
    "M3 13h18M6 6v5m4-9v9m4 4v6m4-13v3",
    "M4 21h15M5 17l1-4L17 2l4 4-11 11-5 1ZM15 4l4 4",
    "M2 5h20v13H2ZM10 9l5 3-5 3ZM7 21h10",
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20M4 6q8 5 16 0M4 18q8-5 16 0",
    "M4 21V9l5-1v13M9 21V4l10-2v19M2 21h20M13 8h2m-2 4h2m-2 4h2",
    "M3 6h18v15H3zM3 10h18M7 3v5m10-5v5M8 15l3 3 5-5",
    "M19.4 4.6A10 10 0 1 1 8 2.8M12 2v3m4-2-.8 2M12 8v4l3 2",
    "M3 4h18v12H3zM12 16v4M7 20h10M8 7v6M11 7h7m-7 3h4",
    "M9 12a6 6 0 1 0 12 0 6 6 0 1 0-12 0M15 12a6 6 0 1 0-12 0 6 6 0 1 0 12 0",
    "M2 18h20M3 15a9 9 0 0 1 18 0H3Zm9-9V3m-2 0h4M6 21h12",
  ];
  const descriptions = [
    "Find your gate",
    "Approve in place",
    "Check the order",
    "Explore the quarter",
    "Write with data",
    "Share a slide",
    "Explore 60 sites",
    "Choose what to share",
    "Schedule a promise",
    "Fit the time left",
    "Move between devices",
    "Trace a claim",
    "Scale a recipe",
  ];
  const paths = {
    overview: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    expand: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
    restore: "M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3",
    film: "M9 7l8 5-8 5ZM22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
    kit: "M12 2 1 8l11 6 11-6ZM2 12l10 6 10-6M2 16l10 6 10-6",
    book: "M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14",
  };
  const icon = (key) =>
    `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.48" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[key] || glyph[key]}"/></svg>`;
  const sceneIcon = (index) => `<span class="lens">${icon(index)}</span>`;
  function layout(n, body) {
    const [m, s] = film[n].split(":").map(Number);
    const dock = order
      .map((i) =>
        button(
          "view:" + i,
          sceneIcon(i) + `<span>${views[i]}</span>`,
          "portal",
          `aria-label="${views[i]}" title="${descriptions[i]}" ${n === i ? 'aria-current="page"' : ""}`,
        ),
      )
      .join("");
    return `<header class="visBar">
        <div class="visMark">${symbol}<span>Relay</span></div>
        ${button("overview", icon("overview") + "<span>Scenes</span>", "overviewButton", 'aria-haspopup="dialog" aria-label="All scenes" title="All scenes (G)"')}
        <div class="visLinks">
          <a href="${anchor}&amp;t=${m * 60 + s}s" class="filmCue" target="_blank" rel="noopener" title="${originals[n]} in Productivity Future Vision">${icon("film")}<span>Film</span> ${film[n]}</a>
          <a href="./docs/" target="_blank" rel="noopener" aria-label="Interaction guide">${icon("book")}<span>Guide</span></a>
          <a href="./ui-kit/" target="_blank" rel="noopener" aria-label="UI kit">${icon("kit")}<span>UI kit</span></a>
          ${button("reset", ic("reset"), "reset", 'aria-label="Reset demo" title="Reset demo"')}
          ${button("expand", icon(document.fullscreenElement ? "restore" : "expand"), "expand", 'aria-label="Toggle full screen" title="Full screen"')}
        </div>
      </header>
      <main class="shell"><div class="pageView">${body}</div></main>
      <div class="dockArea"><nav class="dock" aria-label="Scenes">${dock}</nav></div>`;
  }
  function showAll() {
    const gallery = document.getElementById("gallery");
    gallery.innerHTML = `<div class="split"><h2 id="galleryTitle">Scenes</h2>${button("closeGallery", ic("close"), "closeGallery", 'aria-label="Close"')}</div>
      <div class="galleryGrid">${order.map((i) => button("pickScene:" + i, sceneIcon(i) + `<span>${views[i]}<small>${descriptions[i]}</small></span>`, "sceneTile", `aria-pressed="${i === page}"`)).join("")}</div>
      <div class="galleryFoot"><span>Sample data · Changes stay in this tab</span><a href="./docs/Relay-UX.pdf" target="_blank" rel="noopener">PDF guide</a><a href="https://github.com/shadman-a/relay-ux/tree/future" target="_blank" rel="noopener">GitHub</a></div>`;
    gallery.showModal();
    gallery.querySelector('[aria-pressed="true"]').focus();
  }
  let previous = -1;
  function position(n) {
    const dock = app.querySelector(".dock");
    if (!dock) return;
    const tab = dock.querySelector("[aria-current]");
    dock.scrollLeft = tab.offsetLeft - (dock.clientWidth - tab.offsetWidth) / 2;
    if (previous >= 0 && previous !== n && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const dir = order.indexOf(n) < order.indexOf(previous) ? -1 : 1;
      app.querySelector(".pageView").animate(
        [
          {
            opacity: 0.36,
            transform: "translate3d(" + dir * 32 + "px,8px,0) scale(.988)",
            filter: "blur(1px)",
          },
          { opacity: 1, transform: "translate3d(0,0,0) scale(1)", filter: "blur(0)" },
        ],
        { duration: 340, easing: "cubic-bezier(.16,.77,.22,1)" },
      );
    }
    previous = n;
  }
  document.addEventListener("keydown", (e) => {
    if (
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.target.closest("input,select,textarea,dialog") ||
      document.querySelector("dialog[open]") ||
      st.meetingView
    )
      return;
    if (e.key.toLowerCase() === "g") {
      e.preventDefault();
      showAll();
      return;
    }
    const arrows = e.target.closest(".dock") && ["ArrowLeft", "ArrowRight"].includes(e.key);
    if (arrows || e.key === "[" || e.key === "]") {
      const from = arrows ? Number(e.target.closest("button").dataset.act.split(":")[1]) : page;
      const offset = ["ArrowLeft", "["].includes(e.key) ? -1 : 1;
      e.preventDefault();
      e.stopImmediatePropagation();
      moveTo(order[(order.indexOf(from) + offset + order.length) % order.length]);
    }
  });
  document.addEventListener("fullscreenchange", () => {
    const b = app.querySelector(".expand");
    if (b) b.innerHTML = icon(document.fullscreenElement ? "restore" : "expand");
  });
  async function expand() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      document.body.classList.toggle("quietMode");
    }
  }
  return { layout, position, showAll, expand };
})();
