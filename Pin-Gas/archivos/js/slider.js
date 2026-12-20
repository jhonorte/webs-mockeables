const PinGasSlider = {
  init: function (root) {
    if (!root) {
      return;
    }

    var track = root.querySelector(".slider-track");
    var slides = root.querySelectorAll(".slide");
    var prev = root.querySelector("[data-slider-prev]");
    var next = root.querySelector("[data-slider-next]");
    var dotsWrap = root.querySelector(".slider-dots");
    var index = 0;
    var timer = null;
    var total = slides.length;

    if (!track || total === 0) {
      return;
    }

    function irA(nuevo) {
      index = (nuevo + total) % total;
      track.style.transform = "translateX(-" + index * 100 + "%)";
      slides.forEach(function (slide, i) {
        slide.setAttribute("aria-hidden", i === index ? "false" : "true");
      });
      if (dotsWrap) {
        dotsWrap.querySelectorAll(".slider-dot").forEach(function (dot, i) {
          if (i === index) {
            dot.setAttribute("aria-current", "true");
          } else {
            dot.removeAttribute("aria-current");
          }
        });
      }
    }

    function detener() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function iniciar() {
      detener();
      timer = setInterval(function () {
        irA(index + 1);
      }, 5000);
    }

    if (dotsWrap) {
      dotsWrap.innerHTML = "";
      slides.forEach(function (_, i) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slider-dot";
        dot.setAttribute("aria-label", "Ir a la diapositiva " + (i + 1));
        dot.addEventListener("click", function () {
          irA(i);
          iniciar();
        });
        dotsWrap.appendChild(dot);
      });
    }

    if (prev) {
      prev.addEventListener("click", function () {
        irA(index - 1);
        iniciar();
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        irA(index + 1);
        iniciar();
      });
    }

    root.addEventListener("mouseenter", detener);
    root.addEventListener("mouseleave", iniciar);
    root.addEventListener("focusin", detener);
    root.addEventListener("focusout", function (evento) {
      if (!root.contains(evento.relatedTarget)) {
        iniciar();
      }
    });

    irA(0);
    iniciar();
  }
};
