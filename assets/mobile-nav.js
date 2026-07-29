(function () {
  function init() {
    var header = document.querySelector("header");
    if (!header) return;
    var bar = header.querySelector(":scope > div");
    var desktopNav = header.querySelector("nav");
    var cta = header.querySelector('a[href="consultation.html"]');
    if (!bar || !desktopNav) return;

    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "pec-mobile-toggle";
    toggle.setAttribute("aria-label", "Open menu");
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML =
      '<svg class="pec-icon-open" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0f1b3d" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>' +
      '<svg class="pec-icon-close" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0f1b3d" stroke-width="2" stroke-linecap="round" style="display:none"><line x1="5" y1="5" x2="19" y2="19"></line><line x1="19" y1="5" x2="5" y2="19"></line></svg>';

    // Insert the toggle just before the CTA button (or at the end of the bar if no CTA found)
    if (cta) bar.insertBefore(toggle, cta);
    else bar.appendChild(toggle);

    var panel = document.createElement("div");
    panel.className = "pec-mobile-panel";

    var navClone = desktopNav.cloneNode(true);
    navClone.removeAttribute("class");
    navClone.className = "pec-mobile-links";
    Array.prototype.forEach.call(navClone.querySelectorAll("a"), function (a) {
      a.removeAttribute("class");
    });
    panel.appendChild(navClone);

    if (cta) {
      var ctaClone = cta.cloneNode(true);
      ctaClone.classList.add("pec-mobile-cta");
      panel.appendChild(ctaClone);
    }

    document.body.appendChild(panel);

    function positionPanel() {
      panel.style.top = header.offsetHeight + "px";
    }
    positionPanel();
    window.addEventListener("resize", positionPanel);

    function closeMenu() {
      panel.classList.remove("pec-mobile-panel-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector(".pec-icon-open").style.display = "";
      toggle.querySelector(".pec-icon-close").style.display = "none";
      document.body.style.overflow = "";
    }
    function openMenu() {
      panel.classList.add("pec-mobile-panel-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.querySelector(".pec-icon-open").style.display = "none";
      toggle.querySelector(".pec-icon-close").style.display = "";
      document.body.style.overflow = "hidden";
    }
    toggle.addEventListener("click", function () {
      if (panel.classList.contains("pec-mobile-panel-open")) closeMenu();
      else openMenu();
    });
    panel.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeMenu();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
