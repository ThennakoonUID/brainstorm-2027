
/* ==================================================
   BRAINSTORM 2027
   REALISTIC 3D DNA MOLECULAR HOLOGRAM

   Compatible with the existing Prometheus
   Blue Edition and dual-theme system.
================================================== */

(() => {

    "use strict";

    /* ==============================================
       DNA CONFIGURATION
    ============================================== */

    const DNA_CONFIG = {

        // Diagonal orientation

        tiltAngle: 35,

        // Axial rotation speed

        rotationSpeed: 0.65,

        // Number of complete DNA twists

        turns: 2.8,

        // Number of visible base pairs

        basePairs: 30,

        // Number of backbone curve segments

        segments: 180,

        // Relative DNA dimensions

        helixLength: 0.74,

        helixRadius: 0.105,

        // Perspective strength

        perspective: 650,

        // Molecular particle count

        particles: 65,

        // Mouse interaction

        mouseInteraction: true,

        mouseSensitivity: 0.16,

        // Slowly changing orientation

        floatingMotion: true,

        // Atom glow intensity

        glowIntensity: 0.65,

        // Atom colours

        colors: {

            backbone: "#63b5e6",

            backboneSecondary: "#478ec8",

            adenine: "#a4eaff",

            thymine: "#7899dd",

            guanine: "#83d9d1",

            cytosine: "#b4b8f4",

            shadow: "#102c46",

            highlight: "#f1fcff"

        }

    };


    /* ==============================================
       REPLACE ORIGINAL DNA FUNCTION

       The existing script.js calls initializeDNA()
       when the DOM is ready.

       Replace that function with this new version.
    ============================================== */

    window.initializeDNA = function initializeDNA3D() {

        const canvas = document.getElementById(
            "dna-canvas"
        );

        if (!canvas) return;

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        const frame = canvas.closest(".visual-frame");

        const motionPreference = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );


        /* ==========================================
           GLOBAL ANIMATION VARIABLES
        ========================================== */

        let width = 0;

        let height = 0;

        let sceneSize = 0;

        let animationFrame = null;

        let previousTime = null;

        let elapsed = 0;

        let visible = true;

        let mouseX = 0;

        let mouseY = 0;

        let targetMouseX = 0;

        let targetMouseY = 0;

        let particles = [];


        /* ==========================================
           UTILITY FUNCTIONS
        ========================================== */

        function clamp(value, min, max) {

            return Math.min(

                max,

                Math.max(min, value)

            );

        }

        function radians(degrees) {

            return degrees * Math.PI / 180;

        }

        function interpolate(a, b, t) {

            return a + (b - a) * t;

        }

        function interpolatePoint(a, b, t) {

            return {

                x: interpolate(a.x, b.x, t),

                y: interpolate(a.y, b.y, t),

                z: interpolate(a.z, b.z, t)

            };

        }


        /* ==========================================
           RESIZE CANVAS
        ========================================== */

        function resizeCanvas() {

            const rect = canvas.getBoundingClientRect();

            const dpr = Math.min(

                window.devicePixelRatio || 1,

                2

            );

            width = rect.width;

            height = rect.height;

            sceneSize = Math.min(width, height);

            canvas.width = Math.round(width * dpr);

            canvas.height = Math.round(height * dpr);

            ctx.setTransform(

                dpr, 0,

                0, dpr,

                0, 0

            );

            generateParticles();

            drawScene(elapsed);

        }


        /* ==========================================
           GENERATE FLOATING PARTICLES
        ========================================== */

        function generateParticles() {

            particles = Array.from(

                { length: DNA_CONFIG.particles },

                () => ({

                    x: (Math.random() - 0.5) * 2,

                    y: (Math.random() - 0.5) * 2,

                    z: (Math.random() - 0.5) * 2,

                    size: 0.4 + Math.random() * 1.7,

                    phase: Math.random() * Math.PI * 2,

                    speed: 0.1 + Math.random() * 0.3,

                    opacity: 0.15 + Math.random() * 0.4

                })

            );

        }


        /* ==========================================
           3D ROTATION MATRICES
        ========================================== */

        function rotateX(point, angle) {

            const cos = Math.cos(angle);

            const sin = Math.sin(angle);

            return {

                x: point.x,

                y: point.y * cos - point.z * sin,

                z: point.y * sin + point.z * cos

            };

        }

        function rotateY(point, angle) {

            const cos = Math.cos(angle);

            const sin = Math.sin(angle);

            return {

                x: point.x * cos + point.z * sin,

                y: point.y,

                z: -point.x * sin + point.z * cos

            };

        }

        function rotateZ(point, angle) {

            const cos = Math.cos(angle);

            const sin = Math.sin(angle);

            return {

                x: point.x * cos - point.y * sin,

                y: point.x * sin + point.y * cos,

                z: point.z

            };

        }


        /* ==========================================
           TRANSFORM 3D MOLECULAR COORDINATES
        ========================================== */

        function transformPoint(point, time) {

            const floatingAngle =

                DNA_CONFIG.floatingMotion &&
                !motionPreference.matches

                    ? Math.sin(time * 0.35) * 0.055

                    : 0;

            // Tilt away from the camera.

            let transformed = rotateX(

                point,

                radians(12) +

                mouseY * DNA_CONFIG.mouseSensitivity

            );

            // Slight side-to-side movement.

            transformed = rotateY(

                transformed,

                radians(-10) +

                mouseX * DNA_CONFIG.mouseSensitivity

            );

            // Main diagonal orientation.

            transformed = rotateZ(

                transformed,

                -radians(DNA_CONFIG.tiltAngle) +

                floatingAngle

            );

            return transformed;

        }


        /* ==========================================
           PERSPECTIVE PROJECTION

           Converts 3D coordinates to screen
           coordinates.
        ========================================== */

        function project(point) {

            const focalLength =

                DNA_CONFIG.perspective *
                Math.max(sceneSize / 450, 0.65);

            const denominator = Math.max(

                focalLength - point.z,

                focalLength * 0.25

            );

            const scale = focalLength / denominator;

            return {

                x: width / 2 + point.x * scale,

                y: height / 2 + point.y * scale,

                z: point.z,

                scale: scale

            };

        }


        /* ==========================================
           DRAW 3D MOLECULAR BONDS
        ========================================== */

        function drawBond(object) {

            const a = project(object.a);

            const b = project(object.b);

            const depth = clamp(

                (object.z / (sceneSize * 0.6) + 1) / 2,

                0,

                1

            );

            const thickness =

                object.radius *

                (a.scale + b.scale) / 2;

            ctx.save();

            ctx.globalAlpha = 0.5 + depth * 0.5;

            ctx.lineCap = "round";

            /*
               Draw the molecular bond using
               multiple layers to simulate a cylinder.
            */

            // Dark outer edge

            ctx.beginPath();

            ctx.moveTo(a.x, a.y);

            ctx.lineTo(b.x, b.y);

            ctx.strokeStyle = "#102c46";

            ctx.lineWidth = thickness + 1.6;

            ctx.stroke();

            // Main bond colour

            const gradient = ctx.createLinearGradient(

                a.x,

                a.y,

                b.x,

                b.y

            );

            gradient.addColorStop(

                0,

                object.color

            );

            gradient.addColorStop(

                0.5,

                object.color

            );

            gradient.addColorStop(

                1,

                object.endColor || object.color

            );

            ctx.strokeStyle = gradient;

            ctx.lineWidth = thickness;

            ctx.stroke();

            // Fine reflected highlight

            ctx.strokeStyle = "rgba(225, 248, 255, 0.35)";

            ctx.lineWidth = thickness * 0.24;

            ctx.stroke();

            ctx.restore();

        }


        /* ==========================================
           DRAW REALISTIC SPHERICAL ATOMS
        ========================================== */

        function drawAtom(object) {

            const position = project(object.point);

            const radius =

                object.radius *

                position.scale;

            const depth = clamp(

                (object.z / (sceneSize * 0.6) + 1) / 2,

                0,

                1

            );

            ctx.save();

            ctx.globalAlpha = 0.5 + depth * 0.5;

            /*
               Radial gradient creates realistic
               light reflection on the atom surface.
            */

            const gradient = ctx.createRadialGradient(

                position.x - radius * 0.32,

                position.y - radius * 0.38,

                0,

                position.x,

                position.y,

                radius

            );

            gradient.addColorStop(

                0,

                "#ffffff"

            );

            gradient.addColorStop(

                0.15,

                DNA_CONFIG.colors.highlight

            );

            gradient.addColorStop(

                0.38,

                object.color

            );

            gradient.addColorStop(

                0.72,

                object.color

            );

            gradient.addColorStop(

                1,

                DNA_CONFIG.colors.shadow

            );

            ctx.fillStyle = gradient;

            // Controlled glow on foreground atoms

            ctx.shadowColor = object.color;

            ctx.shadowBlur =

                radius *

                DNA_CONFIG.glowIntensity *

                depth *

                1.8;

            ctx.beginPath();

            ctx.arc(

                position.x,

                position.y,

                radius,

                0,

                Math.PI * 2

            );

            ctx.fill();

            ctx.shadowBlur = 0;

            // Small specular reflection

            ctx.beginPath();

            ctx.ellipse(

                position.x - radius * 0.25,

                position.y - radius * 0.30,

                radius * 0.22,

                radius * 0.13,

                -Math.PI / 4,

                0,

                Math.PI * 2

            );

            ctx.fillStyle =

                "rgba(255, 255, 255, 0.65)";

            ctx.fill();

            ctx.restore();

        }


        /* ==========================================
           ADD MOLECULAR BOND TO SCENE
        ========================================== */

        function addBond(

            objects,

            a,

            b,

            radius,

            color,

            endColor

        ) {

            objects.push({

                type: "bond",

                a: a,

                b: b,

                z: (a.z + b.z) / 2,

                radius: radius,

                color: color,

                endColor: endColor

            });

        }


        /* ==========================================
           ADD MOLECULAR ATOM TO SCENE
        ========================================== */

        function addAtom(

            objects,

            point,

            radius,

            color

        ) {

            objects.push({

                type: "atom",

                point: point,

                z: point.z,

                radius: radius,

                color: color

            });

        }


        /* ==========================================
           FLOATING MOLECULAR PARTICLES
        ========================================== */

        function drawParticles(time) {

            particles.forEach(particle => {

                const motion =

                    Math.sin(

                        time * particle.speed +

                        particle.phase

                    );

                const x =

                    width / 2 +

                    particle.x * sceneSize * 0.45 +

                    motion * 10;

                const y =

                    height / 2 +

                    particle.y * sceneSize * 0.45 +

                    Math.cos(

                        time * particle.speed +

                        particle.phase

                    ) * 8;

                const opacity =

                    particle.opacity *

                    (0.75 + motion * 0.25);

                ctx.beginPath();

                ctx.arc(

                    x,

                    y,

                    particle.size,

                    0,

                    Math.PI * 2

                );

                ctx.fillStyle =

                    `rgba(150, 220, 255, ${opacity})`;

                ctx.fill();

            });

        }


        /* ==========================================
           CREATE 3D DNA GEOMETRY
        ========================================== */

        function createDNA(time) {

            const objects = [];

            const strandA = [];

            const strandB = [];

            const pairColors = [

                [

                    DNA_CONFIG.colors.adenine,

                    DNA_CONFIG.colors.thymine

                ],

                [

                    DNA_CONFIG.colors.guanine,

                    DNA_CONFIG.colors.cytosine

                ],

                [

                    DNA_CONFIG.colors.thymine,

                    DNA_CONFIG.colors.adenine

                ],

                [

                    DNA_CONFIG.colors.cytosine,

                    DNA_CONFIG.colors.guanine

                ]

            ];

            const length =

                sceneSize * DNA_CONFIG.helixLength;

            const radius =

                sceneSize * DNA_CONFIG.helixRadius;

            const segments = DNA_CONFIG.segments;

            const atomSize =

                Math.max(3, sceneSize * 0.009);

            const backboneThickness =

                Math.max(2, sceneSize * 0.008);

            const phase = motionPreference.matches

                ? 0.8

                : time * DNA_CONFIG.rotationSpeed;


            /* ======================================
               GENERATE THE TWO HELICAL STRANDS
            ====================================== */

            function getStrandPoint(progress, strand) {

                const theta =

                    progress *

                    Math.PI *

                    2 *

                    DNA_CONFIG.turns +

                    phase +

                    strand * Math.PI;

                const rawPoint = {

                    x: Math.cos(theta) * radius,

                    y: (progress - 0.5) * length,

                    z: Math.sin(theta) * radius

                };

                return transformPoint(rawPoint, time);

            }

            for (let i = 0; i <= segments; i++) {

                const progress = i / segments;

                strandA.push(

                    getStrandPoint(progress, 0)

                );

                strandB.push(

                    getStrandPoint(progress, 1)

                );

            }


            /* ======================================
               BUILD CONTINUOUS CURVED BACKBONES
            ====================================== */

            function buildBackbone(strand, color) {

                for (

                    let i = 0;

                    i < strand.length - 1;

                    i++

                ) {

                    addBond(

                        objects,

                        strand[i],

                        strand[i + 1],

                        backboneThickness,

                        color

                    );

                }

            }

            buildBackbone(

                strandA,

                DNA_CONFIG.colors.backbone

            );

            buildBackbone(

                strandB,

                DNA_CONFIG.colors.backboneSecondary

            );


            /* ======================================
               ADD BASE PAIRS AND BACKBONE ATOMS
            ====================================== */

            for (

                let i = 0;

                i < DNA_CONFIG.basePairs;

                i++

            ) {

                const progress =

                    i / (DNA_CONFIG.basePairs - 1);

                const a = getStrandPoint(

                    progress,

                    0

                );

                const b = getStrandPoint(

                    progress,

                    1

                );

                const basePair =

                    pairColors[i % pairColors.length];

                const center = interpolatePoint(

                    a,

                    b,

                    0.5

                );


                /*
                   First half of complementary
                   molecular base pair.
                */

                addBond(

                    objects,

                    a,

                    center,

                    backboneThickness * 0.8,

                    basePair[0]

                );


                /*
                   Second half of complementary
                   molecular base pair.
                */

                addBond(

                    objects,

                    center,

                    b,

                    backboneThickness * 0.8,

                    basePair[1]

                );


                /* Backbone molecular atoms */

                addAtom(

                    objects,

                    a,

                    atomSize * 1.2,

                    DNA_CONFIG.colors.backbone

                );

                addAtom(

                    objects,

                    b,

                    atomSize * 1.2,

                    DNA_CONFIG.colors.backboneSecondary

                );


                /* Intermediate base-pair atoms */

                for (let j = 1; j <= 4; j++) {

                    const amount = j / 5;

                    const point = interpolatePoint(

                        a,

                        b,

                        amount

                    );

                    const color = amount < 0.5

                        ? basePair[0]

                        : basePair[1];

                    addAtom(

                        objects,

                        point,

                        atomSize * 0.63,

                        color

                    );

                }

            }

            return objects;

        }


        /* ==========================================
           DRAW COMPLETE SCENE
        ========================================== */

        function drawScene(time) {

            if (width <= 0 || height <= 0) return;

            ctx.clearRect(

                0,

                0,

                width,

                height

            );


            /* Smooth mouse movement */

            mouseX +=

                (targetMouseX - mouseX) * 0.06;

            mouseY +=

                (targetMouseY - mouseY) * 0.06;


            /* Draw background particles */

            drawParticles(time);


            /* Generate molecular geometry */

            const objects = createDNA(time);


            /*
               Painter's algorithm:

               Render distant objects first and
               nearby objects last to create
               a convincing depth effect.
            */

            objects.sort(

                (a, b) => a.z - b.z

            );


            /* Render all molecular objects */

            objects.forEach(object => {

                if (object.type === "bond") {

                    drawBond(object);

                } else {

                    drawAtom(object);

                }

            });


            /* Reset canvas effects */

            ctx.globalAlpha = 1;

            ctx.shadowBlur = 0;

        }


        /* ==========================================
           ANIMATION LOOP
        ========================================== */

        function animate(timestamp) {

            animationFrame = null;

            const delta = previousTime === null

                ? 0

                : Math.min(

                    (timestamp - previousTime) / 1000,

                    0.05

                );

            previousTime = timestamp;

            elapsed += delta;

            drawScene(elapsed);

            if (

                visible &&

                !document.hidden &&

                !motionPreference.matches

            ) {

                animationFrame =

                    requestAnimationFrame(animate);

            }

        }


        /* ==========================================
           START / STOP ANIMATION
        ========================================== */

        function updateAnimation() {

            if (animationFrame !== null) {

                cancelAnimationFrame(

                    animationFrame

                );

                animationFrame = null;

            }

            previousTime = null;

            if (

                visible &&

                !document.hidden &&

                !motionPreference.matches

            ) {

                animationFrame =

                    requestAnimationFrame(animate);

            } else {

                drawScene(elapsed);

            }

        }


        /* ==========================================
           MOUSE-RESPONSIVE 3D EFFECT
        ========================================== */

        if (

            frame &&

            DNA_CONFIG.mouseInteraction

        ) {

            frame.addEventListener(

                "pointermove",

                event => {

                    if (

                        event.pointerType === "touch" ||

                        motionPreference.matches

                    ) return;

                    const rect =

                        frame.getBoundingClientRect();

                    targetMouseX = clamp(

                        (

                            event.clientX -

                            rect.left -

                            rect.width / 2

                        ) / (rect.width / 2),

                        -1,

                        1

                    );

                    targetMouseY = clamp(

                        (

                            event.clientY -

                            rect.top -

                            rect.height / 2

                        ) / (rect.height / 2),

                        -1,

                        1

                    );

                }

            );

            frame.addEventListener(

                "pointerleave",

                () => {

                    targetMouseX = 0;

                    targetMouseY = 0;

                }

            );

        }


        /* ==========================================
           RESPONSIVE CANVAS RESIZING
        ========================================== */

        if ("ResizeObserver" in window) {

            const resizeObserver = new ResizeObserver(

                resizeCanvas

            );

            resizeObserver.observe(canvas);

        } else {

            window.addEventListener(

                "resize",

                resizeCanvas

            );

        }


        /* ==========================================
           PERFORMANCE OPTIMIZATION

           Stop the DNA animation when it is
           outside the visible screen.
        ========================================== */

        if ("IntersectionObserver" in window) {

            const observer = new IntersectionObserver(

                entries => {

                    visible = entries[0].isIntersecting;

                    updateAnimation();

                },

                {

                    threshold: 0.01

                }

            );

            observer.observe(canvas);

        }

        document.addEventListener(

            "visibilitychange",

            updateAnimation

        );

        if (motionPreference.addEventListener) {

            motionPreference.addEventListener(

                "change",

                updateAnimation

            );

        }


        /* ==========================================
           INITIALIZE THE DNA VISUALIZATION
        ========================================== */

        resizeCanvas();

        updateAnimation();

    };

})();
