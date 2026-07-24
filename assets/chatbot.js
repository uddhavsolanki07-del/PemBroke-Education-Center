(function () {
  var FAQ = [
    {
      q: "What programmes do you offer?",
      a: "We offer two programmes: <strong>The Full Journey</strong> (Grade 10 onwards, 18–24 months — full profile-building through application) and <strong>The Application Circle</strong> (Grade 11–12, 4–6 months — for students who are ready to apply).",
      links: [["Explore Programmes", "programmes.html"]]
    },
    {
      q: "How much do your services cost?",
      a: "Every engagement is scoped individually based on the programme and where your student is starting from, so we don't publish a flat rate. The clearest way to get exact numbers for your situation is a free consultation.",
      links: [["Book a Free Consultation", "consultation.html"]]
    },
    {
      q: "Do you help with scholarships?",
      a: "Yes — scholarships and full tuition waivers are central to what we do, not an afterthought. Pembroke students have been placed with full or partial tuition waivers at universities including Columbia, Caltech, and Boston University.",
      links: [["See Success Stories", "stories.html"]]
    },
    {
      q: "Where are you located?",
      a: "We're based in Mumbai, India, and work strictly by appointment. Consultations can also be conducted over video call, wherever you are.",
      links: [["Contact Us", "contact.html"]]
    },
    {
      q: "Which countries do you cover?",
      a: "Our counsellors specialise in the United States (Ivy League and top research universities), the United Kingdom (Oxbridge and the Russell Group), Europe (including scholarship-focused programmes like Sciences Po), as well as Canada and Australia.",
      links: [["Meet the Counsellors", "about.html"]]
    },
    {
      q: "What grade should my child be in to start?",
      a: "The Full Journey is designed for students from Grade 10 onwards. The Application Circle suits students in Grade 11–12 who've already built their profile. Not sure which fits? A free consultation is the fastest way to find out.",
      links: [["Book a Free Consultation", "consultation.html"]]
    },
    {
      q: "How do I book a consultation?",
      a: "You can book directly on our Consultation page — it's a free, no-obligation call to discuss your student's goals and the right path forward.",
      links: [["Book Now", "consultation.html"]]
    }
  ];

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function buildWidget() {
    var root = el("div", "pec-chat-root");

    var toggle = el("button", "pec-chat-toggle");
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Open chat assistant");
    toggle.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>';

    var panel = el("div", "pec-chat-panel");
    panel.style.display = "none";

    var header = el("div", "pec-chat-header");
    header.innerHTML = '<span>Pembroke Assistant</span>';
    var closeBtn = el("button", "pec-chat-close", "&times;");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close chat");
    header.appendChild(closeBtn);

    var body = el("div", "pec-chat-body");
    var intro = el("div", "pec-chat-msg pec-chat-msg-bot", "Hi! I'm here to help with quick questions about Pembroke Education Circle. Pick one below, or message us on WhatsApp for anything else.");
    body.appendChild(intro);

    var chips = el("div", "pec-chat-chips");
    FAQ.forEach(function (item) {
      var chip = el("button", "pec-chat-chip", item.q);
      chip.type = "button";
      chip.addEventListener("click", function () {
        var userMsg = el("div", "pec-chat-msg pec-chat-msg-user", item.q);
        body.appendChild(userMsg);
        var botMsg = el("div", "pec-chat-msg pec-chat-msg-bot", item.a);
        body.appendChild(botMsg);
        if (item.links) {
          var linkRow = el("div", "pec-chat-links");
          item.links.forEach(function (l) {
            var a = el("a", "pec-chat-link", l[0]);
            a.href = l[1];
            linkRow.appendChild(a);
          });
          body.appendChild(linkRow);
        }
        body.scrollTop = body.scrollHeight;
      });
      chips.appendChild(chip);
    });
    body.appendChild(chips);

    var footer = el("div", "pec-chat-footer");
    var waLink = el("a", "pec-chat-whatsapp-link", "Message us on WhatsApp →");
    waLink.href = "https://wa.me/919560386953";
    waLink.target = "_blank";
    waLink.rel = "noopener";
    footer.appendChild(waLink);

    panel.appendChild(header);
    panel.appendChild(body);
    panel.appendChild(footer);

    function openPanel() {
      panel.style.display = "flex";
      toggle.setAttribute("aria-expanded", "true");
    }
    function closePanel() {
      panel.style.display = "none";
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", function () {
      if (panel.style.display === "none") openPanel(); else closePanel();
    });
    closeBtn.addEventListener("click", closePanel);

    root.appendChild(panel);
    root.appendChild(toggle);
    document.body.appendChild(root);
  }

  function buildWhatsApp() {
    var a = el("a", "pec-whatsapp-float");
    a.href = "https://wa.me/919560386953";
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", "Message Pembroke Education Circle on WhatsApp");
    a.innerHTML = '<svg width="28" height="28" viewBox="0 0 32 32" fill="#ffffff"><path d="M16.004 3C9.376 3 4 8.373 4 15c0 2.34.66 4.523 1.804 6.383L4 29l7.803-1.76A11.93 11.93 0 0 0 16.004 27C22.632 27 28 21.627 28 15S22.632 3 16.004 3zm6.94 16.98c-.29.816-1.435 1.5-2.352 1.694-.626.132-1.444.238-4.2-.902-3.526-1.46-5.796-5.04-5.973-5.276-.17-.235-1.427-1.9-1.427-3.62 0-1.722.9-2.567 1.222-2.92.32-.353.7-.44.933-.44.233 0 .467.002.67.012.214.01.502-.081.786.6.29.7.986 2.42 1.072 2.596.086.176.144.383.03.618-.116.235-.174.383-.343.588-.17.206-.357.46-.51.618-.17.176-.348.367-.15.72.2.353.884 1.46 1.9 2.365 1.306 1.164 2.407 1.524 2.76 1.694.352.17.557.147.762-.088.206-.235.878-1.024 1.113-1.377.235-.353.47-.294.79-.176.32.117 2.037.96 2.386 1.135.348.176.58.264.665.412.088.147.088.847-.203 1.663z"></path></svg>';
    document.body.appendChild(a);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { buildWhatsApp(); buildWidget(); });
  } else {
    buildWhatsApp();
    buildWidget();
  }
})();
