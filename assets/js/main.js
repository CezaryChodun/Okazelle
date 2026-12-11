(function () {
  "use strict";

  var countdown = document.querySelector("[data-countdown]");
  var note = document.querySelector("[data-countdown-note]");
  var year = document.querySelector("[data-year]");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  if (countdown) {
    var target = new Date(countdown.dataset.target);
    var units = {
      days: countdown.querySelector('[data-unit="days"]'),
      hours: countdown.querySelector('[data-unit="hours"]'),
      minutes: countdown.querySelector('[data-unit="minutes"]'),
      seconds: countdown.querySelector('[data-unit="seconds"]'),
    };

    var pad = function (value) {
      return String(value).padStart(2, "0");
    };

    var timer = null;

    var render = function () {
      var diff = target.getTime() - Date.now();

      if (diff <= 0) {
        countdown.innerHTML =
          '<p class="countdown__done">Już otwarte! Zapraszamy do sklepu.</p>';
        if (note) {
          note.textContent = "Sklep jest otwarty.";
        }
        if (timer) {
          window.clearInterval(timer);
        }
        return;
      }

      var days = Math.floor(diff / 86400000);
      diff -= days * 86400000;
      var hours = Math.floor(diff / 3600000);
      diff -= hours * 3600000;
      var minutes = Math.floor(diff / 60000);
      diff -= minutes * 60000;
      var seconds = Math.floor(diff / 1000);

      units.days.textContent = pad(days);
      units.hours.textContent = pad(hours);
      units.minutes.textContent = pad(minutes);
      units.seconds.textContent = pad(seconds);
    };

    if (!isNaN(target.getTime())) {
      render();
      timer = window.setInterval(render, 1000);
    }
  }

  document.querySelectorAll("[data-placeholder]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
    });
  });
})();
