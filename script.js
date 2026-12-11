
/* ========================================
   BRAINSTORM 2027
   WEBSITE CONFIGURATION
======================================== */

const CONFIG = {

    // Add official Google Form URL when available.

    registrationURL: "",

    // Enter official registration opening date.
    // Example: "2027-03-15T09:00:00+05:30"

    registrationDate: "",

    // Enable once official documents are uploaded.

    guidelinesURL: "",
    proposalURL: "",

    // Official social media profile URLs.

    socialLinks: {

        facebook: "",
        instagram: "",
        linkedin: "",
        youtube: ""

    },

    // Update dates when officially confirmed.

    timeline: [

        {
            phase: "PHASE 01",
            title: "Registration Opens",
            description:
                "Assemble your team and prepare to begin your mission.",
            date: "To be announced"
        },

        {
            phase: "PHASE 02",
            title: "Proposal Submission",
            description:
                "Transform your innovative idea into a structured biomedical engineering proposal.",
            date: "To be announced"
        },

        {
            phase: "PHASE 03",
            title: "Proposal Deadline",
            description:
                "Submit your final proposal for the evaluation process.",
            date: "To be announced"
        },

        {
            phase: "PHASE 04",
            title: "Video Submission",
            description:
                "Present the vision, purpose and potential impact of your solution.",
            date: "To be announced"
        },

        {
            phase: "PHASE 05",
            title: "Semi Finals",
            description:
                "Present your innovation to the evaluation panel.",
            date: "To be announced"
        },

        {
            phase: "PHASE 06",
            title: "Grand Finale",
            description:
                "Showcase the future of healthcare and celebrate outstanding innovations.",
            date: "To be announced"
        }

    ],

    // Replace placeholder details with actual committee members.

    committee: [

        {
            name: "To be announced",
            role: "IEEE EMBS Chairperson",
            image: "",
            email: "",
            linkedin: ""
        },

        {
            name: "To be announced",
            role: "Event Co-Chair",
            image: "",
            email: "",
            linkedin: ""
        },

        {
            name: "To be announced",
            role: "Event Co-Chair",
            image: "",
            email: "",
            linkedin: ""
        },

        {
            name: "To be announced",
            role: "Delegate Handling Lead",
            image: "",
            email: "",
            linkedin: ""
        },

        {
            name: "To be announced",
            role: "Design Lead",
            image: "",
            email: "",
            linkedin: ""
        },

        {
            name: "To be announced",
            role: "Editorial Lead",
            image: "",
            email: "",
            linkedin: ""
        },

        {
            name: "To be announced",
            role: "Marketing Lead",
            image: "",
            email: "",
            linkedin: ""
        },

        {
            name: "To be announced",
            role: "Finance Lead",
            image: "",
            email: "",
            linkedin: ""
        }

    ]

};


/* ========================================
   INITIALIZATION
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    renderTimeline();
    renderCommittee();
    renderSocialLinks();

    configureLinks();
    initializeNavigation();
    initializeScrollEffects();
    initializeReveal();
    initializeCountdown();
    initializeFAQ();
    initializeDNA();

});


/* ========================================
   MOBILE NAVIGATION
======================================== */

function initializeNavigation() {

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    function closeMenu() {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });

}


/* ========================================
   SCROLL EFFECTS
======================================== */

function initializeScrollEffects() {

    const navbar = document.getElementById("navbar");

    const progress = document.getElementById(
        "scroll-progress"
    );

    const backToTop = document.getElementById(
        "back-to-top"
    );

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navLinks = document.querySelectorAll(
        ".nav-links a"
    );

    function updateScroll() {

        const scrollY = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = scrollHeight > 0
            ? (scrollY / scrollHeight) * 100
            : 0;

        progress.style.width = `${percentage}%`;

        navbar.classList.toggle(
            "scrolled",
            scrollY > 30
        );

        backToTop.classList.toggle(
            "visible",
            scrollY > 500
        );

        let currentSection = "home";

        sections.forEach(section => {

            if (scrollY >= section.offsetTop - 150) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(link => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") ===
                    `#${currentSection}`
            );

        });

    }

    window.addEventListener(
        "scroll",
        updateScroll,
        { passive: true }
    );

    window.addEventListener("resize", updateScroll);

    backToTop.addEventListener("click", () => {

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });

    });

    updateScroll();

}


/* ========================================
   REVEAL ANIMATIONS
======================================== */

function initializeReveal() {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }

    document.documentElement.classList.add("js");

    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08
        }

    );

    elements.forEach(element => {

        observer.observe(element);

    });

}


/* ========================================
   TIMELINE GENERATOR
======================================== */

function renderTimeline() {

    const timeline = document.getElementById(
        "timeline-items"
    );

    CONFIG.timeline.forEach(item => {

        const element = document.createElement("article");

        element.className = "timeline-item reveal";

        element.innerHTML = `

            <span class="timeline-dot"></span>

            <div class="timeline-content">

                <span class="timeline-phase"></span>

                <h3></h3>

                <p></p>

                <span class="timeline-date"></span>

            </div>

        `;

        element.querySelector(
            ".timeline-phase"
        ).textContent = item.phase;

        element.querySelector(
            "h3"
        ).textContent = item.title;

        element.querySelector(
            "p"
        ).textContent = item.description;

        element.querySelector(
            ".timeline-date"
        ).textContent = item.date;

        timeline.appendChild(element);

    });

}


/* ========================================
   COMMITTEE GENERATOR
======================================== */

function renderCommittee() {

    const committee = document.getElementById(
        "committee-items"
    );

    CONFIG.committee.forEach((member, index) => {

        const card = document.createElement("article");

        card.className = "member-card reveal";

        card.innerHTML = `

            <div class="member-photo">

                <i class="fa-solid fa-user-astronaut"></i>

            </div>

            <span class="member-id"></span>

            <h3></h3>

            <p class="member-role"></p>

            <div class="member-social"></div>

        `;

        card.querySelector(".member-id").textContent =
            `CREW-${String(index + 1).padStart(3, "0")}`;

        card.querySelector("h3").textContent =
            member.name;

        card.querySelector(".member-role").textContent =
            member.role;

        if (member.image) {

            const image = document.createElement("img");

            image.src = member.image;
            image.alt = member.name;
            image.loading = "lazy";

            image.addEventListener("load", () => {

                card.querySelector(
                    ".member-photo"
                ).replaceChildren(image);

            });

        }

        const socials = card.querySelector(".member-social");

        if (member.email) {

            const emailLink = document.createElement("a");

            emailLink.href = `mailto:${member.email}`;

            emailLink.setAttribute(
                "aria-label",
                `Email ${member.name}`
            );

            emailLink.innerHTML =
                '<i class="fa-regular fa-envelope"></i>';

            socials.appendChild(emailLink);

        }

        if (member.linkedin) {

            const linkedIn = document.createElement("a");

            linkedIn.href = member.linkedin;
            linkedIn.target = "_blank";
            linkedIn.rel = "noopener noreferrer";

            linkedIn.setAttribute(
                "aria-label",
                `${member.name} LinkedIn`
            );

            linkedIn.innerHTML =
                '<i class="fa-brands fa-linkedin-in"></i>';

            socials.appendChild(linkedIn);

        }

        committee.appendChild(card);

    });

}


/* ========================================
   SOCIAL MEDIA LINKS
======================================== */

function renderSocialLinks() {

    const container = document.getElementById(
        "social-links"
    );

    const icons = {

        facebook: "fa-facebook-f",
        instagram: "fa-instagram",
        linkedin: "fa-linkedin-in",
        youtube: "fa-youtube"

    };

    Object.entries(CONFIG.socialLinks).forEach(
        ([platform, url]) => {

            if (!url) return;

            const link = document.createElement("a");

            link.href = url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            link.setAttribute(
                "aria-label",
                platform
            );

            link.innerHTML =
                `<i class="fa-brands ${icons[platform]}"></i>`;

            container.appendChild(link);

        }
    );

}


/* ========================================
   REGISTRATION AND DOCUMENT LINKS
======================================== */

function configureLinks() {

    const registrationLink = document.getElementById(
        "registration-link"
    );

    const guidelinesLink = document.getElementById(
        "guidelines-link"
    );

    const proposalLink = document.getElementById(
        "proposal-link"
    );

    function configureExternalLink(element, url) {

        if (url) {

            element.href = url;
            element.target = "_blank";
            element.rel = "noopener noreferrer";

        } else {

            element.removeAttribute("href");

            element.setAttribute(
                "aria-disabled",
                "true"
            );

            element.classList.add("is-disabled");

        }

    }

    configureExternalLink(
        guidelinesLink,
        CONFIG.guidelinesURL
    );

    configureExternalLink(
        proposalLink,
        CONFIG.proposalURL
    );

    configureExternalLink(
        registrationLink,
        CONFIG.registrationURL
    );

    if (CONFIG.registrationURL) {

        registrationLink.innerHTML = `

            Register Now
            <i class="fa-solid fa-arrow-right"></i>

        `;

    }

}


/* ========================================
   COUNTDOWN TIMER
======================================== */

function initializeCountdown() {

    const status = document.getElementById(
        "registration-status"
    );

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (!CONFIG.registrationDate) {

        status.textContent = CONFIG.registrationURL
            ? "Registration is available."
            : "Registration details coming soon.";

        return;

    }

    const targetDate = new Date(
        CONFIG.registrationDate
    ).getTime();

    if (!Number.isFinite(targetDate)) {

        status.textContent =
            "Registration date to be confirmed.";

        return;

    }

    let timer;

    function updateCountdown() {

        const difference = targetDate - Date.now();

        if (difference <= 0) {

            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";

            status.textContent = CONFIG.registrationURL
                ? "Registration is now available."
                : "Official registration link coming soon.";

            clearInterval(timer);

            return;

        }

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        daysElement.textContent =
            String(days).padStart(2, "0");

        hoursElement.textContent =
            String(hours).padStart(2, "0");

        minutesElement.textContent =
            String(minutes).padStart(2, "0");

        secondsElement.textContent =
            String(seconds).padStart(2, "0");

        status.textContent =
            "Countdown to registration opening.";

    }

    timer = setInterval(updateCountdown, 1000);

    updateCountdown();

}


/* ========================================
   FAQ
======================================== */

function initializeFAQ() {

    const questions = document.querySelectorAll(".faq-item");

    questions.forEach(question => {

        question.addEventListener("toggle", () => {

            if (question.open) {

                questions.forEach(other => {

                    if (other !== question) {

                        other.open = false;

                    }

                });

            }

        });

    });

}


/* ========================================
   ANIMATED 3D DNA HELIX
======================================== */

function initializeDNA() {

    const canvas = document.getElementById("dna-canvas");

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let width = 0;
    let height = 0;

    let animationFrame = null;
    let inView = true;

    const particleCount = 55;

    const particles = Array.from(
        { length: particleCount },
        () => ({

            angle: Math.random() * Math.PI * 2,

            radius: 0.32 + Math.random() * 0.17,

            size: 0.6 + Math.random() * 1.7,

            speed: 0.1 + Math.random() * 0.3

        })
    );

    function resizeCanvas() {

        const rect = canvas.getBoundingClientRect();

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        width = rect.width;
        height = rect.height;

        canvas.width = Math.round(width * dpr);

        canvas.height = Math.round(height * dpr);

        ctx.setTransform(
            dpr, 0,
            0, dpr,
            0, 0
        );

    }

    function drawDNA(time) {

        ctx.clearRect(
            0,
            0,
            width,
            height
        );

        const t = reducedMotion.matches
            ? 0.6
            : time * 0.00065;

        const centerX = width / 2;
        const centerY = height / 2;

        const helixHeight = height * 0.72;
        const amplitude = width * 0.145;

        const segments = 48;

        const strandA = [];
        const strandB = [];

        // Orbiting particles

        particles.forEach(particle => {

            const angle =
                particle.angle +
                t * particle.speed;

            const x =
                centerX +
                Math.cos(angle) *
                width *
                particle.radius;

            const y =
                centerY +
                Math.sin(angle) *
                height *
                particle.radius;

            ctx.beginPath();

            ctx.arc(
                x,
                y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                "rgba(54, 133, 150, 0.35)";

            ctx.fill();

        });

        // Calculate two rotating DNA strands

        for (let i = 0; i <= segments; i++) {

            const progress = i / segments;

            const angle =
                progress * Math.PI * 5 + t;

            const y =
                centerY -
                helixHeight / 2 +
                progress * helixHeight;

            const x1 =
                centerX +
                Math.sin(angle) * amplitude;

            const x2 =
                centerX -
                Math.sin(angle) * amplitude;

            const depth1 = Math.cos(angle);
            const depth2 = -depth1;

            strandA.push({
                x: x1,
                y,
                depth: depth1
            });

            strandB.push({
                x: x2,
                y,
                depth: depth2
            });

            // Molecular connecting rods

            if (i % 2 === 0) {

                const gradient = ctx.createLinearGradient(
                    x1, y, x2, y
                );

                gradient.addColorStop(
                    0,
                    "rgba(38, 119, 131, 0.6)"
                );

                gradient.addColorStop(
                    0.5,
                    "rgba(130, 193, 205, 0.3)"
                );

                gradient.addColorStop(
                    1,
                    "rgba(38, 119, 131, 0.6)"
                );

                ctx.beginPath();
                ctx.moveTo(x1, y);
                ctx.lineTo(x2, y);

                ctx.lineWidth = 1.3;
                ctx.strokeStyle = gradient;

                ctx.stroke();

            }

        }

        // Draw the two backbone strands

        function drawStrand(points, color) {

            for (let i = 0; i < points.length - 1; i++) {

                const point = points[i];

                const next = points[i + 1];

                const depth =
                    (point.depth + 1) / 2;

                ctx.beginPath();

                ctx.moveTo(point.x, point.y);

                ctx.lineTo(next.x, next.y);

                ctx.lineWidth = 1.5 + depth * 3;

                ctx.strokeStyle =
                    `rgba(${color}, ${0.3 + depth * 0.65})`;

                ctx.lineCap = "round";

                ctx.stroke();

            }

        }

        drawStrand(strandA, "25, 91, 108");
        drawStrand(strandB, "58, 160, 177");

        // Draw molecular nodes from back to front

        const nodes = [
            ...strandA.filter((_, i) => i % 2 === 0),
            ...strandB.filter((_, i) => i % 2 === 0)
        ];

        nodes.sort(
            (a, b) => a.depth - b.depth
        );

        nodes.forEach(node => {

            const depth = (node.depth + 1) / 2;

            const radius = 2 + depth * 3.5;

            const gradient = ctx.createRadialGradient(

                node.x - radius * 0.3,
                node.y - radius * 0.3,
                0,

                node.x,
                node.y,
                radius

            );

            gradient.addColorStop(
                0,
                "#f4ffff"
            );

            gradient.addColorStop(
                0.4,
                "#78bbc7"
            );

            gradient.addColorStop(
                1,
                "#2c7485"
            );

            ctx.beginPath();

            ctx.arc(
                node.x,
                node.y,
                radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = gradient;

            ctx.fill();

        });

    }

    function animate(time) {

        animationFrame = null;

        drawDNA(time);

        if (
            !reducedMotion.matches &&
            inView &&
            !document.hidden
        ) {

            animationFrame =
                requestAnimationFrame(animate);

        }

    }

    function restartAnimation() {

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

            animationFrame = null;

        }

        drawDNA(performance.now());

        if (
            !reducedMotion.matches &&
            inView &&
            !document.hidden
        ) {

            animationFrame =
                requestAnimationFrame(animate);

        }

    }

    function handleResize() {

        resizeCanvas();
        restartAnimation();

    }

    window.addEventListener(
        "resize",
        handleResize
    );

    document.addEventListener(
        "visibilitychange",
        restartAnimation
    );

    reducedMotion.addEventListener(
        "change",
        restartAnimation
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            inView = entries[0].isIntersecting;

            restartAnimation();

        });

        observer.observe(canvas);

    }

    resizeCanvas();
    restartAnimation();

}
