// Small extras for branpap.com. Every page can be read without them.

// 1. Email links: the address is assembled here so simple scrapers don't harvest it.
document.querySelectorAll("[data-email]").forEach(function (el) {
  var addr = el.getAttribute("data-user") + "@" + el.getAttribute("data-domain");
  var subject = el.getAttribute("data-subject");
  el.href = "mailto:" + addr + (subject ? "?subject=" + encodeURIComponent(subject) : "");
  if (el.hasAttribute("data-show")) el.textContent = addr;
});

// 2. Footnotes: tap or click a pink number to read the note (works on phones too).
(function () {
  var open = null;
  function close() {
    if (!open) return;
    open.btn.setAttribute("aria-expanded", "false");
    open.pop.remove();
    open = null;
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".fn");
    if (!btn) { if (open && !e.target.closest(".fn-pop")) close(); return; }
    var was = open && open.btn === btn;
    close();
    if (was) return;
    var pop = document.createElement("div");
    pop.className = "fn-pop";
    pop.setAttribute("role", "note");
    pop.textContent = btn.getAttribute("data-note");
    document.body.appendChild(pop);
    var r = btn.getBoundingClientRect();
    var w = pop.offsetWidth;
    var left = Math.min(Math.max(12, r.left + window.scrollX - w / 2 + r.width / 2), document.documentElement.clientWidth - w - 12);
    pop.style.left = left + "px";
    pop.style.top = (r.bottom + window.scrollY + 8) + "px";
    btn.setAttribute("aria-expanded", "true");
    open = { btn: btn, pop: pop };
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();

// 3. Writing page filters.
(function () {
  var bar = document.querySelector(".filters");
  if (!bar) return;
  var cards = document.querySelectorAll("[data-kind]");
  bar.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    bar.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    var k = b.getAttribute("data-filter");
    cards.forEach(function (c) {
      c.hidden = !(k === "all" || c.getAttribute("data-kind") === k);
    });
  });
})();

// 4. Drafting only: a button that numbers the text still waiting for Bran's words.
// Remove data-copy="..." from a piece of text once it's final. The button goes away when
// none are left, and never shows on the live site.
(function () {
  if (/(^|\.)branpap\.com$/.test(location.hostname) || !document.querySelector("[data-copy]")) return;
  var button = document.createElement("button");
  button.type = "button";
  button.className = "copy-toggle";
  function show(on) {
    document.documentElement.classList.toggle("show-copy", on);
    button.textContent = on ? "Hide text numbers" : "Show text numbers";
  }
  button.addEventListener("click", function () { show(!document.documentElement.classList.contains("show-copy")); });
  show(false);
  document.body.appendChild(button);
})();
