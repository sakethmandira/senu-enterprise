/* =================================
   EMAILJS CONFIGURATION
================================= */

const EMAILJS_PUBLIC_KEY = "7MA1EPWjE5FnbUBk1";

const EMAILJS_SERVICE_ID = "service_eom4t4f";

const EMAILJS_TEMPLATE_ID = "template_c5xc8my";


emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY
});


/* =================================
   MOBILE MENU
================================= */

const menuButton =
    document.getElementById("menuButton");

const navMenu =
    document.getElementById("navMenu");


menuButton.addEventListener("click", () => {

    navMenu.classList.toggle("show");

});


const navLinks =
    document.querySelectorAll(".nav-menu a");


navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

    });

});


/* =================================
   ACTIVE NAVIGATION
================================= */

const sections =
    document.querySelectorAll("section");

const navigationLinks =
    document.querySelectorAll(".nav-menu a");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            current =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");


        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


/* =================================
   CONTACT FORM
================================= */

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");


contactForm.addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();


        /* Get form values */

        const name =
            document.getElementById("name")
            .value.trim();


        const email =
            document.getElementById("email")
            .value.trim();


        const subject =
            document.getElementById("subject")
            .value.trim();


        const message =
            document.getElementById("message")
            .value.trim();


        /* Validate */

        if (
            !name ||
            !email ||
            !subject ||
            !message
        ) {

            formMessage.textContent =
                "Please fill in all fields.";

            return;

        }


        /* Button */

        const submitButton =
            contactForm.querySelector(
                "button[type='submit']"
            );


        submitButton.disabled = true;

        submitButton.innerHTML =
            "Sending...";


        try {

            /* ============================
               EMAILJS SEND
            ============================ */

            const templateParams = {

                from_name: name,

                from_email: email,

                subject: subject,

                message: message

            };


            await emailjs.send(

                EMAILJS_SERVICE_ID,

                EMAILJS_TEMPLATE_ID,

                templateParams

            );


            /* ============================
               WHATSAPP
            ============================ */

            const whatsappNumber =
                "94701977944";


            const whatsappMessage =
                "Hello SenU Enterprise!\n\n" +

                "New Website Inquiry\n\n" +

                "Name: " +
                name +
                "\n" +

                "Email: " +
                email +
                "\n" +

                "Subject: " +
                subject +
                "\n\n" +

                "Message:\n" +
                message;


            const whatsappURL =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(
                    whatsappMessage
                );


            window.open(
                whatsappURL,
                "_blank"
            );


            /* Success */

            formMessage.textContent =
                "Message sent successfully!";


            contactForm.reset();


        }

        catch (error) {

            console.error(
                "EmailJS Error:",
                error
            );


            formMessage.textContent =
                "Failed to send message. Please try again.";

        }


        submitButton.disabled = false;


        submitButton.innerHTML =
            'Send Message <span>→</span>';

    }
);


/* =================================
   SCROLL REVEAL
================================= */

const revealElements =
    document.querySelectorAll(
        ".about-card, .service-card, .why-panel, .contact-form"
    );


const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.style.opacity =
                        "1";


                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(25px)";

    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";


    observer.observe(element);

});


/* =================================
   WEBSITE STATUS
================================= */

console.log(
    "SenU Enterprise website loaded successfully."
);