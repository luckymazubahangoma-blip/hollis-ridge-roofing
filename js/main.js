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


  // Lenis smooths desktop wheel scrolling. Mobile keeps native compositor scrolling,
  // which avoids adding a JavaScript animation loop to touch gestures.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchLayout = window.matchMedia("(max-width: 780px), (pointer: coarse)").matches;
  let lenis = null;

  if (!reduceMotion && !isTouchLayout && window.Lenis && window.gsap) {
    lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      anchors: true
    });

    lenis.on("scroll", () => {
      if (window.ScrollTrigger) ScrollTrigger.update();
    });

    gsap.ticker.add((time) => lenis.raf(time * 1000));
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


  const demoForm = document.querySelector("#contact-demo-form");
  if (demoForm) {
    demoForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const feedback = document.querySelector("#contact-form-feedback");
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = "This is a website concept, so your details have not been sent or stored. On a live site, this form would securely deliver your request to the roofing team.";
        feedback.focus?.();
      }
      demoForm.reset();
    });
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Give every interior page the same scroll-reveal rhythm as the home page.
  // The home page already has deliberately placed reveal classes, so leave it untouched.
  if (!document.querySelector(".hero-grid")) {
    const revealSelectors = [
      "main > section > .container > *",
      "main > section > .container > div > *",
      "main > section > .container > div > div > *",
      "main > section article",
      "main > section .service-detail__photo",
      "main > section .service-detail__copy",
      "main > section .contact-hero__copy",
      "main > section .contact-hero__visual",
      "main > section .contact-form-card"
    ];
    const targets = new Set();
    revealSelectors.forEach((selector) => document.querySelectorAll(selector).forEach((element) => {
      if (!element.closest("footer") && !element.matches("script, style, .reveal")) targets.add(element);
    }));
    targets.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 65}ms`);
    });
  }

  const revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  // A single IntersectionObserver is lighter than creating a ScrollTrigger for every text item.
  document.body.classList.add("motion-ready");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

  revealItems.forEach((item) => observer.observe(item));


})();
