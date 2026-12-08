// "Remember it" box: a concept's peg word, its hook, and the whole list it belongs to
// (from the Concepts app, via BANK.mem). Used by index.html and sample-final.html.
(function () {
  const CONCEPTS = "https://claudekovalenko.github.io/going-deeper-greek-concepts/";
  const e$ = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const css = document.createElement("style");
  css.textContent = `.mem{margin-top:10px;padding:10px 12px;border-radius:10px;background:color-mix(in srgb,var(--paper,#fff) 84%,#7c4dff);font-size:15px;line-height:1.45;white-space:normal;text-align:left}
.mem .l{display:block;font-size:11px;letter-spacing:.06em;text-transform:uppercase;opacity:.75;margin-bottom:4px}
.mem .peg{font-size:17px;margin-bottom:4px}.mem .peg b{font-size:19px}
.mem .ml{margin-top:8px;font-size:13px;opacity:.8}
.mem .mg{margin-top:4px}.mem .mg span{display:inline-block;padding:2px 8px;margin:2px 2px 0 0;border-radius:999px;border:1px solid color-mix(in srgb,currentColor 25%,transparent);font-size:14px}
.mem .mg span.on{background:#7c4dff;color:#fff;border-color:#7c4dff;font-weight:700}
.mem .acro{margin-top:8px;padding:6px 8px;border:1px dashed #7c4dff;border-radius:8px;font-size:14px}.mem .acro b{color:#5b2fd6}.mem .mw{margin-top:8px;font-size:13px;opacity:.85}
.mem a{display:block;margin-top:8px;font-weight:700;color:var(--accent,#3b5bdb);text-decoration:none}`;
  document.head.appendChild(css);
  window.memHTML = function (e) {
    if (!e) return "";
    const M = (window.BANK && BANK.mem) || {}, m = e.mid && M[e.mid];
    if (!m) return e.mnemonic ? `<div class="mem"><b class="l">Remember it</b>${e$(e.mnemonic)}</div>` : "";
    const st = m.groups ? m : M["set:" + m.set];
    const lists = st ? st.groups.filter((g) => g.tiles.length).map((g) => `<div class="mg">${g.key && g.tiles.some(([t]) => t.length <= 2) ? `<b>${e$(g.key)}</b> ` : ""}${g.tiles.map(([t, n]) => `<span class="${t === m.tile ? "on" : ""}">${e$(t)}${t.length <= 2 ? ` <small>${e$(n.replace(/\s*\(.*?\)/g, ""))}</small>` : ""}</span>`).join("")}</div>`).join("") : "";
    const total = st ? st.groups.reduce((n, g) => n + g.tiles.length, 0) : 0;
    return `<div class="mem"><b class="l">Remember it</b>
      ${m.tile ? `<div class="peg">Peg word: <b>${e$(m.tile)}</b> → ${e$(e.name)}</div>` : ""}
      ${m.mn ? `<div>${e$(m.mn)}</div>` : ""}
      ${st && st.acro ? `<div class="acro"><b>🔤 ${e$(st.acro)}</b><div>${e$(st.acroExp).replace(/(^|· |— |: |\. )(\p{L})/gu, '$1<b>$2</b>')}</div></div>` : ""}
      ${st ? `<div class="ml">The ${e$(st.setName)} list — say all ${total}${m.tile ? ", yours is filled in" : ""}:</div>${lists}` : ""}
      ${m.why || (st && !m.tile && st.masterWhy) ? `<div class="mw">${e$(m.why || st.masterWhy)}</div>` : ""}
      ${st ? `<a href="${CONCEPTS}#/recite/${e$(m.set)}" target="_blank" rel="noopener">Recite this list in the Concepts app →</a>` : ""}</div>`;
  };
})();
