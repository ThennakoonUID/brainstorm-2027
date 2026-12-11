
/* =========================================
   BRAINSTORM 2027
   PROMETHEUS BLUE EDITION
========================================= */


/* =========================================
   EVENT CONFIGURATION

   Update this section when official event
   details become available.
========================================= */

const CONFIG = {

    showIntro: true,

    registrationURL: "",

    registrationDate: "",

    // Example:
    // registrationDate:
    // "2027-03-15T09:00:00+05:30",

    guidelinesURL: "",

    proposalURL: "",

    socialLinks: {

        facebook: "",

        instagram: "",

        linkedin: "",

        youtube: ""

    },


    /* EVENT TIMELINE */

    timeline: [

        {
            phase: "PHASE 01",

            title: "Registration Opens",

            description:
                "Assemble your team and prepare to begin your mission.",

            date: "To be announced",

            icon: "fa-user-plus"
        },

        {
            phase: "PHASE 02",

            title: "Proposal Submission",

            description:
                "Transform your idea into an innovative biomedical engineering proposal.",

            date: "To be announced",

            icon: "fa-file-lines"
        },

        {
            phase: "PHASE 03",

            title: "Proposal Deadline",

            description:
                "Submit your completed proposal for the evaluation process.",

            date: "To be announced",

            icon: "fa-clock"
        },

        {
            phase: "PHASE 04",

            title: "Video Submission",

            description:
                "Present the vision, purpose and impact of your proposed innovation.",

            date: "To be announced",

            icon: "fa-video"
        },

        {
            phase: "PHASE 05",

            title: "Semi Finals",

            description:
                "Present your innovation to the evaluation panel and advance to the final stage.",

            date: "To be announced",

            icon: "fa-microphone"
        },

        {
            phase: "PHASE 06",

            title: "Grand Finale",

            description:
                "Celebrate exceptional innovations and showcase the next evolution of healthcare.",

            date: "To be announced",

            icon: "fa-trophy"
        }

    ],


    /* ORGANIZING COMMITTEE */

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


/* =========================================
   GLOBAL SETTINGS
========================================= */

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


/* =========================================
   INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeLoader();

    renderTimeline();

    renderCommittee();

    renderSocialLinks();

    configureLinks();

    initializeNavigation();

    initializeScrollEffects();

    initializeReveal();

    initializeCountdown();

    initializeFAQ();

    initializeStars();

    initializeDNA();

    initializeNetwork();

});


/* =========================================
   CINEMATIC INTRO
========================================= */

function initializeLoader() {

    const loader = document.getElementById("loader");

    if (!loader) return;

    if (
        !CONFIG.showIntro ||
        reducedMotion.matches
    ) {

        loader.remove();

        return;

    }

    let alreadyVisited = false;

    try {

        alreadyVisited =
            sessionStorage.getItem("brainstorm-intro")
            === "seen";

    } catch (error) {

        // Continue normally if storage is unavailable.

    }

    if (alreadyVisited) {

        loader.remove();

        return;

    }

    loader.classList.add("active");

    try {

        sessionStorage.setItem(
            "brainstorm-intro",
            "seen"
        );

    } catch (error) {

        // Storage is optional.

    }

    setTimeout(() => {

        loader.classList.add("hidden");

        setTimeout(() => {

            loader.remove();

        }, 650);

    }, 1100);

}


/* =========================================
   MOBILE NAVIGATION
========================================= */

function initializeNavigation() {

    const toggle = document.getElementById(
        "menu-toggle"
    );

    const links = document.getElementById(
        "nav-links"
    );

    function closeMenu() {

        links.classList.remove("open");

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

        toggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    }

    toggle.addEventListener("click", () => {

        const isOpen = links.classList.toggle("open");

        toggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        toggle.innerHTML = isOpen

            ? '<i class="fa-solid fa-xmark"></i>'

            : '<i class="fa-solid fa-bars"></i>';

    });

    links.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {

            closeMenu();

        }

    });

}


/* =========================================
   SCROLL EFFECTS
========================================= */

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

    let scheduled = false;

    function updateScroll() {

        const scrollY = window.scrollY;

        const totalHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = totalHeight > 0

            ? (scrollY / totalHeight) * 100

            : 0;

        progress.style.width =
            `${Math.min(100, Math.max(0, percentage))}%`;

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

            if (
                section.getBoundingClientRect().top
                <= 160
            ) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(link => {

            const active =

                link.getAttribute("href") ===
                `#${currentSection}`;

            link.classList.toggle(
                "active",
                active
            );

            if (active) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

        scheduled = false;

    }

    window.addEventListener(

        "scroll",

        () => {

            if (!scheduled) {

                scheduled = true;

                requestAnimationFrame(updateScroll);

            }

        },

        { passive: true }

    );

    window.addEventListener("resize", updateScroll);

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: reducedMotion.matches

                ? "auto"

                : "smooth"

        });

    });

    updateScroll();

}


/* =========================================
   SCROLL REVEAL
========================================= */

function initializeReveal() {

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {

        return;

    }

    document.documentElement.classList.add("js");

    const elements = document.querySelectorAll(
        ".reveal"
    );

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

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


/* =========================================
   TIMELINE GENERATOR
========================================= */

function renderTimeline() {

    const container = document.getElementById(
        "timeline-items"
    );

    CONFIG.timeline.forEach(item => {

        const article = document.createElement(
            "article"
        );

        article.className = "timeline-item reveal";

        article.innerHTML = `

            <div class="timeline-node"></div>

            <div class="timeline-card">

                <span class="timeline-phase"></span>

                <h3></h3>

                <p></p>

                <span class="timeline-date">

                    <i class="fa-solid fa-calendar-days"></i>

                    <span></span>

                </span>

            </div>

        `;

        article.querySelector(
            ".timeline-phase"
        ).textContent = item.phase;

        const heading = article.querySelector("h3");

        const icon = document.createElement("i");

        icon.className = `fa-solid ${item.icon}`;

        icon.setAttribute("aria-hidden", "true");

        icon.style.marginRight = "10px";

        icon.style.color = "var(--cyan)";

        heading.append(

            icon,

            document.createTextNode(item.title)

        );

        article.querySelector(
            "p"
        ).textContent = item.description;

        article.querySelector(
            ".timeline-date span"
        ).textContent = item.date;

        container.appendChild(article);

    });

}


/* =========================================
   COMMITTEE GENERATOR
========================================= */

function renderCommittee() {

    const container = document.getElementById(
        "committee-items"
    );

    CONFIG.committee.forEach((member, index) => {

        const card = document.createElement(
            "article"
        );

        card.className = "member-card reveal";

        card.innerHTML = `

            <div class="member-header">

                <span class="member-id"></span>

                <span class="status-dot"></span>

            </div>

            <div class="member-avatar">

                <div class="avatar-ring"></div>

                <div class="avatar-ring second"></div>

                <div class="member-photo">

                    <i class="fa-solid fa-user-astronaut"></i>

                </div>

            </div>

            <h3></h3>

            <p class="member-role"></p>

            <div class="member-footer">

                <span>CREW PROFILE</span>

                <div class="member-social"></div>

            </div>

        `;

        card.querySelector(
            ".member-id"
        ).textContent =

            `CREW-${String(index + 1).padStart(3, "0")}`;

        card.querySelector(
            "h3"
        ).textContent = member.name;

        card.querySelector(
            ".member-role"
        ).textContent = member.role;


        /* Add committee member photograph */

        if (member.image) {

            const image = document.createElement("img");

            image.alt = member.name;

            image.addEventListener("load", () => {

                card.querySelector(
                    ".member-photo"
                ).replaceChildren(image);

            });

            image.src = member.image;

        }


        /* Social links */

        const socials = card.querySelector(
            ".member-social"
        );

        if (member.email) {

            const email = document.createElement("a");

            email.href = `mailto:${member.email}`;

            email.setAttribute(
                "aria-label",
                `Email ${member.name}`
            );

            email.innerHTML =

                '<i class="fa-regular fa-envelope"></i>';

            socials.appendChild(email);

        }

        if (member.linkedin) {

            const linkedin = document.createElement("a");

            linkedin.href = member.linkedin;

            linkedin.target = "_blank";

            linkedin.rel = "noopener noreferrer";

            linkedin.setAttribute(
                "aria-label",
                `${member.name} on LinkedIn`
            );

            linkedin.innerHTML =

                '<i class="fa-brands fa-linkedin-in"></i>';

            socials.appendChild(linkedin);

        }

        container.appendChild(card);

    });

}


/* =========================================
   SOCIAL MEDIA
========================================= */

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


/* =========================================
   DOCUMENT AND REGISTRATION LINKS
========================================= */

function configureLinks() {

    function configureLink(id, url) {

        const link = document.getElementById(id);

        if (!link) return;

        if (url) {

            link.href = url;

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            link.classList.remove("is-disabled");

            link.removeAttribute("aria-disabled");

        } else {

            link.removeAttribute("href");

            link.removeAttribute("target");

            link.setAttribute(
                "aria-disabled",
                "true"
            );

            link.classList.add("is-disabled");

        }

    }

    configureLink(

        "guidelines-link",

        CONFIG.guidelinesURL

    );

    configureLink(

        "proposal-link",

        CONFIG.proposalURL

    );

    // Registration availability is handled
    // by initializeCountdown().

}


/* =========================================
   COUNTDOWN
========================================= */

function initializeCountdown() {

    const status = document.getElementById(
        "registration-status"
    );

    const link = document.getElementById(
        "registration-link"
    );

    const days = document.getElementById("days");

    const hours = document.getElementById("hours");

    const minutes = document.getElementById("minutes");

    const seconds = document.getElementById("seconds");


    function setRegistrationState(open) {

        if (open && CONFIG.registrationURL) {

            link.href = CONFIG.registrationURL;

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            link.removeAttribute("aria-disabled");

            link.classList.remove("is-disabled");

            link.innerHTML = `

                Register Now

                <i class="fa-solid fa-arrow-right"></i>

            `;

        } else {

            link.removeAttribute("href");

            link.removeAttribute("target");

            link.setAttribute(
                "aria-disabled",
                "true"
            );

            link.classList.add("is-disabled");

            link.innerHTML = `

                Registration Coming Soon

                <i class="fa-solid fa-lock"></i>

            `;

        }

    }

    if (!CONFIG.registrationDate) {

        setRegistrationState(
            Boolean(CONFIG.registrationURL)
        );

        status.textContent = CONFIG.registrationURL

            ? "Registration is now open."

            : "Awaiting official mission launch.";

        return;

    }

    const targetDate = new Date(

        CONFIG.registrationDate

    ).getTime();

    if (!Number.isFinite(targetDate)) {

        status.textContent =

            "Registration date to be confirmed.";

        setRegistrationState(false);

        return;

    }

    let timer;

    let registrationOpen = null;

    function updateCountdown() {

        const difference = targetDate - Date.now();

        if (difference <= 0) {

            days.textContent = "00";

            hours.textContent = "00";

            minutes.textContent = "00";

            seconds.textContent = "00";

            status.textContent = CONFIG.registrationURL

                ? "Mission access granted. Registration is open."

                : "Official registration link coming soon.";

            setRegistrationState(true);

            clearInterval(timer);

            return;

        }

        if (registrationOpen !== false) {

            setRegistrationState(false);

            registrationOpen = false;

        }

        const d = Math.floor(

            difference / 86400000

        );

        const h = Math.floor(

            difference / 3600000 % 24

        );

        const m = Math.floor(

            difference / 60000 % 60

        );

        const s = Math.floor(

            difference / 1000 % 60

        );

        days.textContent = String(d).padStart(2, "0");

        hours.textContent = String(h).padStart(2, "0");

        minutes.textContent = String(m).padStart(2, "0");

        seconds.textContent = String(s).padStart(2, "0");

        status.textContent =

            "Countdown to mission launch.";

    }

    timer = setInterval(updateCountdown, 1000);

    updateCountdown();

}


/* =========================================
   FAQ ACCORDION
========================================= */

function initializeFAQ() {

    const items = document.querySelectorAll(
        ".faq-item"
    );

    items.forEach(item => {

        item.addEventListener("toggle", () => {

            if (item.open) {

                items.forEach(other => {

                    if (other !== item) {

                        other.open = false;

                    }

                });

            }

        });

    });

}


/* =========================================
   SHARED CANVAS ANIMATION SYSTEM

   Supports:
   - High-DPI displays
   - Responsive canvas resizing
   - Reduced motion
   - Off-screen animation pausing
========================================= */

function createCanvasAnimation(
    canvasId,
    drawFunction,
    resizeFunction
) {

    const canvas = document.getElementById(canvasId);

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;

    let height = 0;

    let frameId = null;

    let visible = true;

    let elapsed = 0;

    let lastTime = null;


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

        if (resizeFunction) {

            resizeFunction(width, height);

        }

        drawFunction(

            ctx,

            width,

            height,

            elapsed,

            0

        );

    }


    function animate(time) {

        frameId = null;

        const delta = lastTime === null

            ? 0

            : Math.min(time - lastTime, 50);

        lastTime = time;

        elapsed += delta;

        drawFunction(

            ctx,

            width,

            height,

            elapsed,

            delta

        );

        if (

            visible &&

            !document.hidden &&

            !reducedMotion.matches

        ) {

            frameId = requestAnimationFrame(animate);

        }

    }


    function updateAnimation() {

        if (frameId !== null) {

            cancelAnimationFrame(frameId);

            frameId = null;

        }

        lastTime = null;

        if (

            visible &&

            !document.hidden &&

            !reducedMotion.matches

        ) {

            frameId = requestAnimationFrame(animate);

        } else {

            drawFunction(

                ctx,

                width,

                height,

                elapsed,

                0

            );

        }

    }


    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            entries => {

                visible = entries[0].isIntersecting;

                updateAnimation();

            }

        );

        observer.observe(canvas);

    }

    if ("ResizeObserver" in window) {

        const observer = new ResizeObserver(

            resizeCanvas

        );

        observer.observe(canvas);

    } else {

        window.addEventListener(

            "resize",

            resizeCanvas

        );

    }

    document.addEventListener(

        "visibilitychange",

        updateAnimation

    );

    if (reducedMotion.addEventListener) {

        reducedMotion.addEventListener(

            "change",

            updateAnimation

        );

    }

    resizeCanvas();

    updateAnimation();

}


/* =========================================
   GRAPHIC 01 - ANIMATED STAR FIELD
========================================= */

function initializeStars() {

    let stars = [];


    function generateStars(width, height) {

        const count = Math.min(

            220,

            Math.max(

                70,

                Math.floor(width * height / 9000)

            )

        );

        stars = Array.from(

            { length: count },

            () => ({

                x: Math.random() * width,

                y: Math.random() * height,

                radius: 0.4 + Math.random() * 1.3,

                alpha: 0.25 + Math.random() * 0.65,

                speed: 0.2 + Math.random() * 1.0,

                phase: Math.random() * Math.PI * 2,

                drift: 0.001 + Math.random() * 0.008

            })

        );

    }


    function drawStars(
        ctx,
        width,
        height,
        time,
        delta
    ) {

        ctx.clearRect(

            0, 0, width, height

        );

        stars.forEach(star => {

            star.y += star.drift * delta;

            if (star.y > height) {

                star.y = 0;

            }

            const twinkle =

                0.65 +

                0.35 *

                Math.sin(

                    time * 0.001 *

                    star.speed +

                    star.phase

                );

            ctx.beginPath();

            ctx.arc(

                star.x,

                star.y,

                star.radius,

                0,

                Math.PI * 2

            );

            ctx.fillStyle =

                `rgba(175, 224, 255, ${star.alpha * twinkle})`;

            ctx.fill();

        });

    }


    createCanvasAnimation(

        "star-canvas",

        drawStars,

        generateStars

    );

}


/* =========================================
   GRAPHIC 02 - DNA HOLOGRAM
========================================= */

function initializeDNA() {

    const particles = Array.from(

        { length: 45 },

        () => ({

            angle: Math.random() * Math.PI * 2,

            radius: 0.25 + Math.random() * 0.20,

            size: 0.7 + Math.random() * 1.5,

            speed: 0.08 + Math.random() * 0.2

        })

    );


    function drawDNA(
        ctx,
        width,
        height,
        time
    ) {

        ctx.clearRect(

            0, 0, width, height

        );

        const centerX = width / 2;

        const centerY = height / 2;

        const size = Math.min(width, height);

        const amplitude = size * 0.155;

        const helixHeight = height * 0.68;

        const phase =

            reducedMotion.matches

                ? 0.6

                : time * 0.001;

        const segments = 64;

        const strandA = [];

        const strandB = [];


        /* Orbiting particles */

        particles.forEach(particle => {

            const angle =

                particle.angle +

                phase * particle.speed;

            const x =

                centerX +

                Math.cos(angle) *

                size *

                particle.radius;

            const y =

                centerY +

                Math.sin(angle) *

                size *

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

                "rgba(117, 207, 249, 0.35)";

            ctx.fill();

        });


        /* DNA geometry */

        for (let i = 0; i <= segments; i++) {

            const progress = i / segments;

            const angle =

                progress * Math.PI * 5 +

                phase;

            const y =

                centerY -

                helixHeight / 2 +

                progress * helixHeight;

            const x1 =

                centerX +

                Math.sin(angle) *

                amplitude;

            const x2 =

                centerX -

                Math.sin(angle) *

                amplitude;

            const z1 = Math.cos(angle);

            const z2 = -z1;

            strandA.push({

                x: x1,

                y,

                z: z1

            });

            strandB.push({

                x: x2,

                y,

                z: z2

            });


            /* Molecular bonds */

            if (i % 3 === 0) {

                const gradient =

                    ctx.createLinearGradient(

                        x1, y,

                        x2, y

                    );

                gradient.addColorStop(

                    0,

                    "#74d4ff"

                );

                gradient.addColorStop(

                    0.5,

                    "#32618c"

                );

                gradient.addColorStop(

                    1,

                    "#9aeaff"

                );

                ctx.beginPath();

                ctx.moveTo(x1, y);

                ctx.lineTo(x2, y);

                ctx.lineWidth = 1.2;

                ctx.strokeStyle = gradient;

                ctx.stroke();

            }

        }


        /* DNA backbone strands */

        function drawStrand(points, color) {

            for (

                let i = 0;

                i < points.length - 1;

                i++

            ) {

                const point = points[i];

                const next = points[i + 1];

                const depth = (point.z + 1) / 2;

                ctx.beginPath();

                ctx.moveTo(point.x, point.y);

                ctx.lineTo(next.x, next.y);

                ctx.lineWidth = 1.5 + depth * 3;

                ctx.strokeStyle =

                    `rgba(${color}, ${0.25 + depth * 0.7})`;

                ctx.lineCap = "round";

                ctx.shadowColor = "#6ecaff";

                ctx.shadowBlur = 5 + depth * 5;

                ctx.stroke();

            }

            ctx.shadowBlur = 0;

        }

        drawStrand(

            strandA,

            "109, 208, 255"

        );

        drawStrand(

            strandB,

            "75, 150, 226"

        );


        /* Molecular nodes */

        const nodes = [

            ...strandA.filter(

                (_, i) => i % 3 === 0

            ),

            ...strandB.filter(

                (_, i) => i % 3 === 0

            )

        ];

        nodes.sort(

            (a, b) => a.z - b.z

        );

        nodes.forEach(node => {

            const depth =

                (node.z + 1) / 2;

            const radius =

                2 + depth * 4;

            const gradient =

                ctx.createRadialGradient(

                    node.x - radius * 0.3,

                    node.y - radius * 0.3,

                    0,

                    node.x,

                    node.y,

                    radius

                );

            gradient.addColorStop(

                0,

                "#e0fbff"

            );

            gradient.addColorStop(

                0.35,

                "#80d8ff"

            );

            gradient.addColorStop(

                1,

                "#22618c"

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

            ctx.shadowColor = "#65cfff";

            ctx.shadowBlur = depth * 10;

            ctx.fill();

        });

        ctx.shadowBlur = 0;

    }


    createCanvasAnimation(

        "dna-canvas",

        drawDNA

    );

}


/* =========================================
   GRAPHIC 03 - MOLECULAR NETWORK
========================================= */

function initializeNetwork() {

    let nodes = [];


    function generateNodes(width, height) {

        const numberOfNodes = Math.min(

            65,

            Math.max(

                25,

                Math.floor(width * height / 22000)

            )

        );

        nodes = Array.from(

            { length: numberOfNodes },

            () => ({

                x: Math.random() * width,

                y: Math.random() * height,

                vx: (Math.random() - 0.5) * 0.025,

                vy: (Math.random() - 0.5) * 0.025,

                size: 1 + Math.random() * 2

            })

        );

    }


    function drawNetwork(
        ctx,
        width,
        height,
        time,
        delta
    ) {

        ctx.clearRect(

            0, 0, width, height

        );


        /* Move network nodes */

        nodes.forEach(node => {

            node.x += node.vx * delta;

            node.y += node.vy * delta;

            if (

                node.x <= 0 ||

                node.x >= width

            ) {

                node.vx *= -1;

            }

            if (

                node.y <= 0 ||

                node.y >= height

            ) {

                node.vy *= -1;

            }

            node.x = Math.max(

                0,

                Math.min(width, node.x)

            );

            node.y = Math.max(

                0,

                Math.min(height, node.y)

            );

        });


        /* Connect nearby molecular nodes */

        const maxDistance = 155;

        for (

            let i = 0;

            i < nodes.length;

            i++

        ) {

            for (

                let j = i + 1;

                j < nodes.length;

                j++

            ) {

                const dx =

                    nodes[i].x -

                    nodes[j].x;

                const dy =

                    nodes[i].y -

                    nodes[j].y;

                const distance =

                    Math.sqrt(

                        dx * dx +

                        dy * dy

                    );

                if (distance < maxDistance) {

                    const opacity =

                        (1 - distance / maxDistance) *

                        0.35;

                    ctx.beginPath();

                    ctx.moveTo(

                        nodes[i].x,

                        nodes[i].y

                    );

                    ctx.lineTo(

                        nodes[j].x,

                        nodes[j].y

                    );

                    ctx.strokeStyle =

                        `rgba(110, 185, 235, ${opacity})`;

                    ctx.lineWidth = 0.8;

                    ctx.stroke();

                }

            }

        }


        /* Render nodes */

        nodes.forEach(node => {

            ctx.beginPath();

            ctx.arc(

                node.x,

                node.y,

                node.size,

                0,

                Math.PI * 2

            );

            ctx.fillStyle =

                "rgba(135, 215, 255, 0.75)";

            ctx.shadowColor = "#80d8f4";

            ctx.shadowBlur = 8;

            ctx.fill();

        });

        ctx.shadowBlur = 0;

    }


    createCanvasAnimation(

        "network-canvas",

        drawNetwork,

        generateNodes

    );

}
