const navButton = document.querySelector(".nav");
if (navButton) {
  navButton.addEventListener("click", () => {
    navButton.animate([
      { transform: "translateY(-50%) scale(1)" },
      { transform: "translateY(-50%) scale(1.05)" },
      { transform: "translateY(-50%) scale(1)" }
    ], {
      duration: 220,
      easing: "ease-out"
    });
  });
}
