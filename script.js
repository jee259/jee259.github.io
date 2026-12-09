/* script.js — client-side interactivity for the portfolio site. */

(function () {
  "use strict";

  // --- Dynamic greeting based on the time of day -------------------------
  var greetingEl = document.getElementById("greeting");
  var hour = new Date().getHours();
  if (hour < 12) {
    greetingEl.textContent = "Good morning";
  } else if (hour < 18) {
    greetingEl.textContent = "Good afternoon";
  } else {
    greetingEl.textContent = "Good evening";
  }

  // --- Live clock ---------------------------------------------------------
  var clockEl = document.getElementById("clock");
  function tick() {
    var now = new Date();
    var hh = String(now.getHours()).padStart(2, "0");
    var mm = String(now.getMinutes()).padStart(2, "0");
    var ss = String(now.getSeconds()).padStart(2, "0");
    clockEl.textContent = hh + ":" + mm + ":" + ss;
  }
  tick();
  setInterval(tick, 1000);

  // --- Footer year --------------------------------------------------------
  document.getElementById("year").textContent = String(new Date().getFullYear());

  // --- Dark / light theme toggle -----------------------------------------
  var toggle = document.getElementById("theme-toggle");
  toggle.addEventListener("click", function () {
    var dark = document.body.classList.toggle("dark");
    toggle.textContent = dark ? "☀️" : "🌙";
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  });
  try {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark");
      toggle.textContent = "☀️";
    }
  } catch (e) {}

  // --- Mobile menu --------------------------------------------------------
  var menu = document.getElementById("menu-toggle");
  var links = document.getElementById("nav-links");
  menu.addEventListener("click", function () {
    links.classList.toggle("open");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { links.classList.remove("open"); }
  });

  // --- Contact form (client-side validation) ------------------------------
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();
    var valid = name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && message;
    status.textContent = valid
      ? "Thanks, " + name + "! Your message has been validated."
      : "Please fill in every field with a valid email.";
  });
})();
