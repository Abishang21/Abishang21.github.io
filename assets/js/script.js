/* ==========================================================
   SCROLL REVEAL
========================================================== */

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const fields = new FormData(contactForm);
        const name = fields.get("name").trim();
        const email = fields.get("email").trim();
        const subject = fields.get("subject").trim() || "Portfolio enquiry";
        const message = fields.get("body").trim();
        const status = document.getElementById("message-status");

        if (!name || !message) {
            status.textContent = "Please enter your name and a message.";
            document.getElementById(!name ? "message-name" : "message-body").focus();
            return;
        }

        const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
        if (fields.get("provider") === "gmail") {
            const draftUrl = new URL("https://mail.google.com/mail/");
            draftUrl.search = new URLSearchParams({
                view: "cm",
                fs: "1",
                to: "mueniabishang@gmail.com",
                su: subject,
                body
            }).toString();
            // Keep this synchronous with the submit gesture so browsers allow the tab.
            window.open(draftUrl.href, "_blank", "noopener,noreferrer");
            status.replaceChildren(document.createTextNode("Review and send your draft in Gmail. You may need to sign in. If a tab did not open, "));
            const retryLink = document.createElement("a");
            retryLink.href = draftUrl.href;
            retryLink.target = "_blank";
            retryLink.rel = "noopener noreferrer";
            retryLink.textContent = "open your Gmail draft here";
            status.append(retryLink, ".");
        } else {
            window.location.href = `mailto:mueniabishang@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            status.textContent = "Your default email app has been requested to open a draft. If nothing opens, choose Gmail above and try again. Your message has not been sent.";
        }
    });
}

const revealElements = document.querySelectorAll(

    "section, .impact-card, .portfolio-card, .tech-card, .education-card, .experience-card, .card"

);

const revealObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

},{

    threshold:0.15

});

revealElements.forEach((element,index)=>{

    element.classList.add("hidden");

    element.style.transitionDelay = `${index * 80}ms`;

    revealObserver.observe(element);

});
/* ==========================================================
   ANIMATED COUNTERS
========================================================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            let count = 0;

            const speed = target / 50;

            const updateCounter = ()=>{

                if(count < target){

                    count += speed;

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(updateCounter);

                }else{

                    if(counter.classList.contains("plus")){

                        counter.innerText = target + "+";

                    }else{

                        counter.innerText = target;

                    }

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach(counter=>{

    counterObserver.observe(counter);

});

/* ==========================================================
   ACTIVE NAVIGATION
========================================================== */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", ()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

/* ==========================================================
   NAVBAR SCROLL EFFECT
========================================================== */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 40){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});
