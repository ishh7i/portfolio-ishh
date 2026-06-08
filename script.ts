const logo = document.querySelector(".logo");

logo?.addEventListener("mouseenter", () => {
    logo.classList.add("active");
});

logo?.addEventListener("mouseleave", () => {
    logo.classList.remove("active");
});