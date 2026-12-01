// The only script on the site: opens and closes the Abstract / BibTeX panels
// under each publication entry.
document.addEventListener("click", function (event) {
  var button = event.target.closest(".pub__toggle");
  if (!button) return;
  var panel = document.getElementById(button.getAttribute("aria-controls"));
  if (!panel) return;
  var open = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!open));
  panel.hidden = open;
});
