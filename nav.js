// Footer date

const date = document.getElementById("date");

date.innerHTML = new Date().getFullYear();


// Select elements

const navbar = document.getElementById("nav");
const navToggle = document.querySelector(".nav-toggle");
const linksContainer = document.querySelector(".links-container");
const links = document.querySelector(".links");
const topLink = document.querySelector(".top-link");
const scrollLinks = document.querySelectorAll(".scroll-link");


// Responsive navbar

navToggle.addEventListener("click", function () {

    const containerHeight =
        linksContainer.getBoundingClientRect().height;

    const linksHeight =
        links.getBoundingClientRect().height;

    if (containerHeight === 0) {

        linksContainer.style.height = `${linksHeight}px`;
        navToggle.setAttribute("aria-expanded", "true");

    } else {

        linksContainer.style.height = 0;
        navToggle.setAttribute("aria-expanded", "false");

    }
});


// Fixed navbar and back to top button

window.addEventListener("scroll", function () {

    const scrollHeight = window.scrollY;

    const navHeight =
        navbar.getBoundingClientRect().height;

    if (scrollHeight > navHeight) {

        navbar.classList.add("fixed-nav");

    } else {

        navbar.classList.remove("fixed-nav");

    }

    if (scrollHeight > 500) {

        topLink.classList.add("show-link");

    } else {

        topLink.classList.remove("show-link");

    }
});


// Smooth scroll

scrollLinks.forEach(function (link) {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const id = e.currentTarget
            .getAttribute("href")
            .slice(1);

        const element = document.getElementById(id);

        if (!element) return;

        // Close mobile navigation

        linksContainer.style.height = 0;
        navToggle.setAttribute("aria-expanded", "false");

        const navHeight =
            navbar.getBoundingClientRect().height -
            linksContainer.getBoundingClientRect().height;

        let position =
            element.getBoundingClientRect().top +
            window.scrollY -
            navHeight;

        if (id === "home") {
            position = 0;
        }

        window.scrollTo({
            left: 0,
            top: position,
            behavior: "smooth"
        });

    });
});


// Reset mobile menu when resizing

window.addEventListener("resize", function () {

    if (window.innerWidth > 768) {
        linksContainer.style.height = "";
        navToggle.setAttribute("aria-expanded", "false");
    }

});