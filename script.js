
    // Scroll reveal animation
   const fades = document.querySelectorAll(".fade");

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
          else {
            entry.target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    fades.forEach(el => observer.observe(el));


    // Open CV in new tab
    function showCV() {
      // Replace the URL below with the link to your CV
      window.open('*ADD YOU CV HERE*', '_blank');
    }

  //hero fade out on scroll, uncomment if u know whats ure doing
  /*window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  hero.style.opacity = 1 - Math.min(window.scrollY / window.innerHeight, 1);
  });*/

  