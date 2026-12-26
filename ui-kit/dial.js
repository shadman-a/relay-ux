"use strict";
function RelayDial(remaining, total, caption = "Time left") {
  const svg = (w, h, items) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${items}</svg>`;
  const safe = document.createElement("span");
  safe.textContent = caption;
  if (
    !Number.isSafeInteger(remaining) ||
    remaining < 0 ||
    !Number.isSafeInteger(total) ||
    remaining > total
  )
    throw new RangeError("Invalid time window");
  const ratio = total ? remaining / total : 0;
  const mins = remaining === 1 ? "minute" : "minutes";
  return `<div class="countDial">
      ${svg(
        386,
        346,
        `<defs><linearGradient id="arcTime" x2="1" y2="1">
      <stop stop-color="#01d3ce"/><stop offset="1" stop-color="#0064f3"/></linearGradient></defs>
      <g transform="translate(193 172)" fill="none">
        <circle r="155" stroke="#8bbfda" stroke-width=".7" stroke-dasharray="87 24 202 18"/>
        <circle r="144" stroke="#96cee7" stroke-width="7" stroke-dasharray="1 5.03"/>
        <circle r="129" stroke="#afd6eb66" stroke-width="14"/>
        <circle r="129" stroke="url(#arcTime)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${100 * ratio} 100" pathLength="100" transform="rotate(-90)"/>
        <circle r="110" stroke="#fff" stroke-width="1.6"/>
        <g transform="rotate(${ratio * 360}) translate(0 -129)">
          <circle r="13" fill="white" stroke="#0072ce" stroke-width="1.5"/>
          <circle r="6" fill="#037ce9"/>
        </g>
      </g>`,
      )}
      <div><span class="meta">${safe.innerHTML}</span><strong>${remaining}</strong><span>${mins}</span></div></div>`;
}
