console.log("Portfolio Loaded");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });

});

const text = `Hi! I'm Ishika Sharma, a B.Tech Computer Science student passionate about Android Development and UI/UX Design. I enjoy building modern, user-friendly applications using Kotlin, Jetpack Compose, and other development tools. I'm constantly exploring new technologies, improving my design skills, and creating projects that help me grow as a developer.`;

const typingText = document.getElementById("typing-text");

let index = 0;

function typeWriter() {

    if (index < text.length) {

        typingText.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter, 30);

    }

}

window.onload = typeWriter;

const aboutSection = document.querySelector("#about");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            typeWriter();
            observer.disconnect();

        }

    });

});

observer.observe(aboutSection);