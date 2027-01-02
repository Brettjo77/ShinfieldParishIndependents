/* Shinfield Parish Independents: menu button and sign-up form checks. The site works fully without this file. */
(function () {
  "use strict";

  // Menu: on narrow screens the button shows and hides the main navigation.
  var button = document.querySelector(".menu-button");
  var nav = document.getElementById("main-nav");
  if (button && nav) {
    var wide = window.matchMedia("(min-width: 60em)");
    var setOpen = function (open) {
      button.setAttribute("aria-expanded", open ? "true" : "false");
      nav.setAttribute("data-collapsed", open ? "false" : "true");
    };
    button.hidden = false;
    setOpen(false);
    button.addEventListener("click", function () {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && button.getAttribute("aria-expanded") === "true" && !wide.matches) {
        setOpen(false);
        button.focus();
      }
    });
  }

  // Movement: things rise into view as you scroll, and numbers count up. Skipped if you ask for reduced motion.
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal, .ballot");
  if (still || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var countUp = function (el) {
      var m = /^(\D*)(\d+)$/.exec(el.textContent.trim());
      if (!m) return;
      var end = Number(m[2]), start = null;
      var tick = function (now) {
        if (start === null) start = now;
        var p = Math.min((now - start) / 900, 1);
        el.textContent = m[1] + Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    };
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e, i) {
        if (!e.isIntersecting) return;
        e.target.style.setProperty("--d", (i * 0.09) + "s");
        e.target.classList.add("in");
        var n = e.target.querySelector(".fact-number");
        if (n) countUp(n);
        seen.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { seen.observe(el); });
  }

  // Countdown to polling day. Hidden without JavaScript and after the day itself.
  var count = document.querySelector(".countdown");
  if (count) {
    var until = new Date(count.getAttribute("data-until") + "T22:00:00");
    var days = Math.ceil((until - new Date()) / 86400000);
    if (days > 0) {
      count.querySelector(".countdown-n").textContent = days;
      if (days === 1) count.querySelector(".countdown-label").textContent = "day until you vote";
      count.hidden = false;
    }
  }

  var form = document.querySelector("form[data-validate]");
  if (!form) return;

  // ?role=candidate, join, advocate or steering pre-ticks the matching box.
  var role = new URLSearchParams(window.location.search).get("role");
  if (role) {
    var box = form.querySelector('input[data-role="' + role.replace(/[^a-z]/g, "") + '"]');
    if (box) box.checked = true;
  }

  var summary = document.getElementById("error-summary");
  var list = summary.querySelector("ul");
  var emailOk = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); };

  var checks = [
    { id: "name", field: "field-name", target: "name", test: function () { return document.getElementById("name").value.trim() !== ""; }, msg: "Enter your full name" },
    // Email has two messages: one when it is empty, one when it is in the wrong format.
    { id: "email", field: "field-email", target: "email", test: function () { return document.getElementById("email").value.trim() !== ""; }, msg: "Enter your email address",
      test2: function () { return emailOk(document.getElementById("email").value.trim()); }, msg2: "Enter an email address in the correct format, like name@example.com" },
    { id: "help", field: "field-help", target: "help-candidate", test: function () { return form.querySelectorAll('#help input:checked').length > 0; }, msg: "Select at least one way you'd like to help" },
    { id: "consent", field: "field-consent", target: "consent", test: function () { return document.getElementById("consent").checked; }, msg: "Select the box to agree to us keeping your details" }
  ];

  var describe = function (el, errorId, on) {
    var ids = (el.getAttribute("aria-describedby") || "").split(" ").filter(function (x) { return x && x !== errorId; });
    if (on) ids.unshift(errorId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  form.addEventListener("submit", function (e) {
    var errors = [];
    checks.forEach(function (c) {
      var ok = c.test();
      c.text = c.msg;
      if (ok && c.test2) {
        ok = c.test2();
        c.text = c.msg2;
      }
      var error = document.getElementById(c.id + "-error");
      var wrap = document.getElementById(c.field);
      var describedEl = document.getElementById(c.id === "help" ? "help" : c.target);
      error.hidden = ok;
      error.textContent = ok ? "" : "Error: " + c.text;
      wrap.classList.toggle("field-has-error", !ok);
      describe(describedEl, c.id + "-error", !ok);
      if (c.id !== "help") {
        if (ok) describedEl.removeAttribute("aria-invalid");
        else describedEl.setAttribute("aria-invalid", "true");
      }
      if (!ok) errors.push(c);
    });
    if (errors.length) {
      e.preventDefault();
      list.innerHTML = "";
      errors.forEach(function (c) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + c.target;
        a.textContent = c.text;
        a.addEventListener("click", function (ev) {
          ev.preventDefault();
          document.getElementById(c.target).focus();
        });
        li.appendChild(a);
        list.appendChild(li);
      });
      summary.hidden = false;
      summary.setAttribute("aria-labelledby", "error-summary-title");
      summary.focus();
    } else {
      summary.hidden = true;
    }
  });
})();
