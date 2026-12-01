// Opens and closes the Abstract / BibTeX panels under each publication entry.
document.addEventListener("click", function (event) {
  var button = event.target.closest(".pub__toggle");
  if (!button) return;
  var panel = document.getElementById(button.getAttribute("aria-controls"));
  if (!panel) return;
  var open = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!open));
  panel.hidden = open;
});

// Personal page timeline: the Earlier / Later buttons scroll it sideways, and
// switch off at either end. The buttons stay hidden if this script never runs.
document.querySelectorAll(".timeline").forEach(function (timeline) {
  var scroller = timeline.querySelector(".timeline__scroller");
  var controls = timeline.querySelector(".timeline__controls");
  var earlier = controls.querySelector('[data-dir="-1"]');
  var later = controls.querySelector('[data-dir="1"]');
  var smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function update() {
    var max = scroller.scrollWidth - scroller.clientWidth;
    earlier.disabled = scroller.scrollLeft <= 2;
    later.disabled = scroller.scrollLeft >= max - 2;
    controls.hidden = max <= 2;
  }

  controls.addEventListener("click", function (event) {
    var button = event.target.closest("[data-dir]");
    if (!button) return;
    scroller.scrollBy({
      left: Number(button.dataset.dir) * scroller.clientWidth * 0.6,
      behavior: smooth ? "smooth" : "auto"
    });
  });

  scroller.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
});
