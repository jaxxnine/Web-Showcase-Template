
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


    // Show CV button functionality
    function showCV() {
      window.open('CV/J_CV.pdf', '_blank');
    }

  //hero fade out on scroll
  /*window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  hero.style.opacity = 1 - Math.min(window.scrollY / window.innerHeight, 1);
});*/

  