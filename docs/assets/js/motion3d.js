(function () {
  var reduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch =
    window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  // 1. Living Constellation Particle Canvas
  if (!reduced) {
    var canvas = document.createElement("canvas");
    canvas.className = "kvs-docs-bg-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);
    var ctx = canvas.getContext("2d");

    var w = 0;
    var h = 0;
    var nodes = [];
    var count = window.innerWidth < 768 ? 22 : 42;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    for (var i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: 1.6 + Math.random() * 2.2,
        c: i % 3 === 0 ? "#ff9933" : "#46dff0",
      });
    }

    function tick() {
      if (!document.hidden && ctx) {
        ctx.clearRect(0, 0, w, h);
        for (var i = 0; i < nodes.length; i++) {
          var n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;

          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = n.c;
          ctx.fill();

          for (var j = i + 1; j < nodes.length; j++) {
            var m = nodes[j];
            var dx = n.x - m.x;
            var dy = n.y - m.y;
            var d = Math.sqrt(dx * dx + dy * dy);
            if (d < 155) {
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.strokeStyle =
                "rgba(42, 72, 121, " + ((1 - d / 155) * 0.25).toFixed(3) + ")";
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // 2. Scroll Reveal & Cursor Spotlight Tilt on .card-wrap
  var cards = document.querySelectorAll(".card-wrap");
  if (cards.length) {
    cards.forEach(function (card) {
      if (!reduced) {
        card.classList.add("kvs-docs-reveal");
      }
      if (!reduced && !isTouch) {
        card.addEventListener("mousemove", function (e) {
          var r = card.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width;
          var y = (e.clientY - r.top) / r.height;
          var ry = (x - 0.5) * 8;
          var rx = -(y - 0.5) * 8;
          card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
          card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
          card.style.transform =
            "perspective(950px) rotateX(" +
            rx.toFixed(2) +
            "deg) rotateY(" +
            ry.toFixed(2) +
            "deg) translateZ(6px)";
          card.style.boxShadow =
            "0 26px 56px rgba(14, 17, 51, 0.16), 0 0 22px rgba(70, 223, 240, 0.18)";
        });
        card.addEventListener("mouseleave", function () {
          card.style.transform = "";
          card.style.boxShadow = "";
        });
      }
    });

    if (!reduced && "IntersectionObserver" in window) {
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      cards.forEach(function (c) {
        obs.observe(c);
      });
    } else {
      cards.forEach(function (c) {
        c.classList.add("is-visible");
      });
    }
  }

  // 3. Lightweight Smooth Anchor Scrolling for Docs
  if (!reduced) {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }
})();
