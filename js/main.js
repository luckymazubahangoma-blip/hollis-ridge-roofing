(() => {
  const modelViewer = document.querySelector("#house-model");
  if (modelViewer) {
    fetch("images/modern-house.glb.gz.b64")
      .then((response) => {
        if (!response.ok) throw new Error("House model asset could not be loaded");
        return response.text();
      })
      .then(async (encoded) => {
        const binary = atob(encoded.trim());
        const compressed = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i += 1) compressed[i] = binary.charCodeAt(i);
        const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"));
        const modelBlob = await new Response(stream).blob();
        modelViewer.src = URL.createObjectURL(new Blob([modelBlob], { type: "model/gltf-binary" }));
      })
      .catch((error) => {
        console.error(error);
        modelViewer.innerHTML = '<span class="model-loading">The house model is unavailable right now.</span>';
      });
  }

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