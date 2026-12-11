
/* ==================================================
   BRAINSTORM 2027
   DARK / LIGHT THEME CONTROLLER
================================================== */

(() => {

    "use strict";

    const STORAGE_KEY = "brainstorm-theme";

    const DEFAULT_THEME = "dark";

    const THEMES = {

        dark: {

            browserColor: "#081424",

            buttonLabel: "Switch to light theme"

        },

        light: {

            browserColor: "#f3f8fc",

            buttonLabel: "Switch to dark theme"

        }

    };


    /* ==============================================
       VALIDATE THEME
    ============================================== */

    function validateTheme(theme) {

        if (theme === "light" || theme === "dark") {

            return theme;

        }

        return DEFAULT_THEME;

    }


    /* ==============================================
       READ SAVED THEME
    ============================================== */

    function getSavedTheme() {

        try {

            const storedTheme = localStorage.getItem(
                STORAGE_KEY
            );

            return validateTheme(storedTheme);

        } catch (error) {

            return DEFAULT_THEME;

        }

    }


    /* ==============================================
       SAVE THEME
    ============================================== */

    function saveTheme(theme) {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                theme
            );

        } catch (error) {

            /*
               Theme switching continues even
               if browser storage is unavailable.
            */

        }

    }


    /* ==============================================
       GET CURRENT THEME
    ============================================== */

    function getCurrentTheme() {

        return validateTheme(
            document.documentElement.dataset.theme
        );

    }


    /* ==============================================
       UPDATE BROWSER TOOLBAR COLOUR
    ============================================== */

    function updateBrowserColor(theme) {

        const meta = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (meta) {

            meta.setAttribute(
                "content",
                THEMES[theme].browserColor
            );

        }

    }


    /* ==============================================
       UPDATE TOGGLE BUTTON
    ============================================== */

    function updateToggleButton(theme) {

        const button = document.getElementById(
            "theme-toggle"
        );

        if (!button) return;

        const label = THEMES[theme].buttonLabel;

        button.setAttribute(
            "aria-label",
            label
        );

        button.setAttribute(
            "title",
            label
        );

        const icons = button.querySelectorAll("i");

        icons.forEach(icon => {

            icon.setAttribute(
                "aria-hidden",
                "true"
            );

        });

    }


    /* ==============================================
       APPLY THEME
    ============================================== */

    function applyTheme(
        requestedTheme,
        persist = true
    ) {

        const theme = validateTheme(
            requestedTheme
        );

        document.documentElement.dataset.theme =
            theme;

        updateBrowserColor(theme);

        updateToggleButton(theme);

        if (persist) {

            saveTheme(theme);

        }

        /*
           An optional event for future graphics
           and other theme-aware components.
        */

        document.dispatchEvent(

            new CustomEvent(
                "brainstorm:themechange",

                {

                    detail: {
                        theme: theme
                    }

                }
            )

        );

    }


    /* ==============================================
       TOGGLE BETWEEN DARK AND LIGHT
    ============================================== */

    function toggleTheme() {

        const currentTheme = getCurrentTheme();

        const nextTheme =

            currentTheme === "dark"

                ? "light"

                : "dark";

        applyTheme(nextTheme);

    }


    /* ==============================================
       MOBILE MENU COMPATIBILITY

       The original script.js closes the menu
       above 900px.

       Our new navigation breakpoint is 1100px.
       This function restores the menu state during
       a resize when the mobile layout is still active.
    ============================================== */

    function initializeMenuCompatibility() {

        const menu = document.getElementById(
            "nav-links"
        );

        const toggle = document.getElementById(
            "menu-toggle"
        );

        if (!menu || !toggle) return;

        let menuWasOpen = false;

        toggle.addEventListener("click", () => {

            menuWasOpen = menu.classList.contains(
                "open"
            );

        });

        menu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                menuWasOpen = false;

            });

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                menuWasOpen = false;

            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 1100) {

                menuWasOpen = false;

                menu.classList.remove("open");

            } else if (menuWasOpen) {

                menu.classList.add("open");

            }

            const isOpen = menu.classList.contains(
                "open"
            );

            toggle.setAttribute(

                "aria-expanded",

                String(isOpen)

            );

            toggle.innerHTML = isOpen

                ? '<i class="fa-solid fa-xmark"></i>'

                : '<i class="fa-solid fa-bars"></i>';

        });

    }


    /* ==============================================
       INITIALIZATION
    ============================================== */

    function initializeTheme() {

        const button = document.getElementById(
            "theme-toggle"
        );

        /*
           Apply the saved theme on page load.
           The small script inside index.html
           already prevents an initial colour flash.
        */

        applyTheme(
            getSavedTheme(),
            false
        );

        if (button) {

            button.addEventListener(
                "click",
                toggleTheme
            );

        }

        initializeMenuCompatibility();

        /*
           Enable smooth transitions only after
           the first page render.
        */

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                document.body.classList.add(
                    "theme-ready"
                );

            });

        });

    }


    /* ==============================================
       SYNCHRONIZE THEME BETWEEN BROWSER TABS
    ============================================== */

    window.addEventListener("storage", event => {

        if (

            event.key === STORAGE_KEY ||

            event.key === null

        ) {

            applyTheme(
                getSavedTheme(),
                false
            );

        }

    });


    /* ==============================================
       START THE CONTROLLER
    ============================================== */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initializeTheme,

            { once: true }

        );

    } else {

        initializeTheme();

    }

})();
