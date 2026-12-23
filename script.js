// MOBILE NAVIGATION

const menu = document.getElementById("menu");

const navbar = document.getElementById("navbar");

menu.addEventListener("click", function () {

    navbar.classList.toggle("active");

});


// CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

    });

});


// BACK TO TOP BUTTON

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});


// SCROLL TO TOP

topButton.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    if (!name || !email || !message) {

        alert("Please fill all the fields!");

        return;

    }


    const subject = encodeURIComponent(
        "Portfolio Contact - " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );


    window.location.href =
        "mailto:pmadhumitha3307@gmail.com?subject=" +
        subject + "&body=" + body;

});


// CURRENT YEAR

document.querySelector("footer p").innerHTML =
    "© " + new Date().getFullYear() +
    " Madhumitha P. All rights reserved.";