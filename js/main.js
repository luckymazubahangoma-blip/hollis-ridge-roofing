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


  // FAQ disclosure: animate the panel height so answers open and close smoothly.
  document.querySelectorAll(".faq-item").forEach((item) => {
    const summary = item.querySelector("summary");
    const answer = item.querySelector("p");
    if (!summary || !answer) return;

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const summaryHeight = summary.getBoundingClientRect().height;
      const currentHeight = item.getBoundingClientRect().height;

      if (item.open) {
        if (reduceMotion) {
          item.open = false;
          item.style.height = "";
          item.style.overflow = "";
          return;
        }
        const animation = item.animate(
          [{ height: currentHeight + "px" }, { height: summaryHeight + "px" }],
          { duration: 260, easing: "cubic-bezier(.22,.72,.18,1)" }
        );
        item.style.overflow = "hidden";
        animation.onfinish = () => {
          item.open = false;
          item.style.height = "";
          item.style.overflow = "";
        };
      } else {
        item.open = true;
        const expandedHeight = summaryHeight + answer.getBoundingClientRect().height;
        if (reduceMotion) return;
        item.style.height = summaryHeight + "px";
        item.style.overflow = "hidden";
        const animation = item.animate(
          [{ height: summaryHeight + "px" }, { height: expandedHeight + "px" }],
          { duration: 320, easing: "cubic-bezier(.22,.72,.18,1)" }
        );
        animation.onfinish = () => {
          item.style.height = "";
          item.style.overflow = "";
        };
      }
    });
  });

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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