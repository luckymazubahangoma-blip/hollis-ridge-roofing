(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButton.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 780) closeMenu();
    });
  }


  // Lenis smooths mouse-wheel scrolling on desktop and respects reduced-motion preferences.
  // Touch devices keep their native scrolling (syncTouch off), which is smoother on phones
  // than a JavaScript copy of it.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;

  if (!reduceMotion && window.Lenis && window.gsap) {
    lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      anchors: true
    });

    lenis.on("scroll", () => {
      if (window.ScrollTrigger) ScrollTrigger.update();
    });

    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // FAQ disclosure: animate to the real content height without scroll anchoring jumps.
  document.querySelectorAll(".faq-item").forEach((item) => {
    const summary = item.querySelector("summary");
    const answer = item.querySelector("p");
    if (!summary || !answer) return;

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      const isOpen = item.open;
      const startHeight = item.getBoundingClientRect().height;
      const summaryHeight = summary.getBoundingClientRect().height;

      if (reduceMotion) {
        item.open = !isOpen;
        item.style.height = "";
        return;
      }

      if (window.gsap) {
        gsap.killTweensOf(item);
        if (isOpen) {
          gsap.to(item, {
            height: summaryHeight,
            duration: 0.34,
            ease: "power2.inOut",
            onComplete: () => {
              item.open = false;
              gsap.set(item, { clearProps: "height,overflow" });
            }
          });
        } else {
          item.open = true;
          item.style.height = startHeight + "px";
          item.style.overflow = "hidden";
          const targetHeight = item.scrollHeight;
          gsap.to(item, {
            height: targetHeight,
            duration: 0.46,
            ease: "power3.out",
            onComplete: () => gsap.set(item, { clearProps: "height,overflow" })
          });
        }
      } else {
        if (isOpen) {
          const animation = item.animate(
            [{ height: startHeight + "px" }, { height: summaryHeight + "px" }],
            { duration: 340, easing: "cubic-bezier(.22,.72,.18,1)" }
          );
          item.style.overflow = "hidden";
          animation.onfinish = () => {
            item.open = false;
            item.style.height = "";
            item.style.overflow = "";
          };
        } else {
          item.open = true;
          item.style.height = startHeight + "px";
          item.style.overflow = "hidden";
          const animation = item.animate(
            [{ height: startHeight + "px" }, { height: item.scrollHeight + "px" }],
            { duration: 460, easing: "cubic-bezier(.22,.72,.18,1)" }
          );
          animation.onfinish = () => {
            item.style.height = "";
            item.style.overflow = "";
          };
        }
      }
    });
  });

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  document.body.classList.add("motion-ready");

  const startReveals = () => {
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(element,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true
            }
          }
        );
      });
    } else {
      const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

      revealItems.forEach((item) => observer.observe(item));
    }
  };

  if (document.readyState === "complete") {
    startReveals();
  } else {
    window.addEventListener("load", startReveals, { once: true });
  }
})();
