/* ==========================================================================
   SETEC Institute - Custom Client-side Scripting
   Handles: Language switching, Lightbox, Modals, Mobile Menu, Visitor Counter
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // Current year update
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* ------------------------------------------------------------------------
     1. Language Switcher (Khmer / English)
     ------------------------------------------------------------------------ */
    const langButtons = document.querySelectorAll(".lang-btn");
    let currentLang = localStorage.getItem("setec_lang") || "km";

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem("setec_lang", lang);

        // Update active button state
        langButtons.forEach((btn) => {
            if (btn.getAttribute("data-lang") === lang) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });

        // Update HTML lang attribute and body font family
        document.documentElement.lang = lang;
        if (lang === "en") {
            document.body.style.fontFamily = "var(--font-english)";
        } else {
            document.body.style.fontFamily = "var(--font-khmer)";
        }

        // Translate all elements with data-km and data-en attributes
        const translatableEls = document.querySelectorAll("[data-km][data-en]");
        translatableEls.forEach((el) => {
            const text = el.getAttribute(`data-${lang}`);
            if (text) {
                // If element is an input placeholder
                if (el.tagName === "INPUT" && el.hasAttribute("placeholder")) {
                    el.setAttribute("placeholder", text);
                } else {
                    el.innerHTML = text;
                }
            }
        });
    }

    // Initialize saved language
    setLanguage(currentLang);

    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const selectedLang = btn.getAttribute("data-lang");
            if (selectedLang !== currentLang) {
                setLanguage(selectedLang);
            }
        });
    });

    /* ------------------------------------------------------------------------
     2. Mobile Navigation Menu Toggle
     ------------------------------------------------------------------------ */
    const mobileToggle = document.getElementById("mobile-menu-toggle");
    const megaMenuList = document.getElementById("icemegamenu-list");

    if (mobileToggle && megaMenuList) {
        mobileToggle.addEventListener("click", () => {
            megaMenuList.classList.toggle("active");
        });
    }

    // Handle mobile submenu clicks
    const parentMenuItems = document.querySelectorAll(".icemegamenu li.parent > a");
    parentMenuItems.forEach((item) => {
        item.addEventListener("click", (e) => {
            if (window.innerWidth <= 850) {
                const subMenu = item.nextElementSibling;
                if (subMenu && subMenu.classList.contains("icesubMenu")) {
                    e.preventDefault();
                    subMenu.style.display = subMenu.style.display === "block" ? "none" : "block";
                }
            }
        });
    });

    /* ------------------------------------------------------------------------
     3. Lightbox Image Viewer
     ------------------------------------------------------------------------ */
    const lightboxModal = document.getElementById("lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = document.getElementById("lightbox-close");
    const lightboxTriggers = document.querySelectorAll(".lightbox-trigger");

    lightboxTriggers.forEach((trigger) => {
        trigger.addEventListener("click", (e) => {
            e.preventDefault();
            const imgSrc =
                trigger.getAttribute("href") || trigger.querySelector("img")?.getAttribute("src");
            const title =
                trigger.getAttribute("data-title") ||
                trigger.querySelector("img")?.getAttribute("alt") ||
                "";

            if (imgSrc && lightboxModal && lightboxImg) {
                lightboxImg.src = imgSrc;
                if (lightboxCaption) lightboxCaption.textContent = title;
                lightboxModal.classList.add("active");
            }
        });
    });

    if (lightboxClose && lightboxModal) {
        lightboxClose.addEventListener("click", () => {
            lightboxModal.classList.remove("active");
        });

        lightboxModal.addEventListener("click", (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.classList.remove("active");
            }
        });
    }

    /* ------------------------------------------------------------------------
     4. Modals (Registration & News Details)
     ------------------------------------------------------------------------ */
    const openRegBtn = document.getElementById("open-reg-modal");
    const regModal = document.getElementById("registration-modal");
    const regClose = document.getElementById("reg-close");

    if (openRegBtn && regModal) {
        openRegBtn.addEventListener("click", () => {
            regModal.classList.add("active");
        });
    }

    if (regClose && regModal) {
        regClose.addEventListener("click", () => {
            regModal.classList.remove("active");
        });
    }

    // News Read More Modals
    const readMoreBtns = document.querySelectorAll(".readmore-btn");
    readMoreBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetModalId = btn.getAttribute("data-modal");
            if (targetModalId) {
                const modal = document.getElementById(targetModalId);
                if (modal) modal.classList.add("active");
            }
        });
    });

    const gradModal = document.getElementById("grad-modal");
    const gradClose = document.getElementById("grad-close");
    if (gradClose && gradModal) {
        gradClose.addEventListener("click", () => {
            gradModal.classList.remove("active");
        });
    }

    // Close modals on backdrop click
    document.querySelectorAll(".modal-overlay").forEach((modal) => {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.classList.remove("active");
            }
        });
    });

    /* ------------------------------------------------------------------------
     5. Facebook Like Button Mock Interaction
     ------------------------------------------------------------------------ */
    const fbLikeBtn = document.getElementById("fb-like-trigger");
    if (fbLikeBtn) {
        fbLikeBtn.addEventListener("click", () => {
            const isLiked = fbLikeBtn.classList.contains("liked");
            if (isLiked) {
                fbLikeBtn.classList.remove("liked");
                fbLikeBtn.style.background = "#1877f2";
                fbLikeBtn.querySelector("span").textContent =
                    currentLang === "en" ? "Like Page" : "ចូលចិត្ត";
            } else {
                fbLikeBtn.classList.add("liked");
                fbLikeBtn.style.background = "#42b72a";
                fbLikeBtn.querySelector("span").textContent =
                    currentLang === "en" ? "Liked ✓" : "បានចូលចិត្ត ✓";
            }
        });
    }

    /* ------------------------------------------------------------------------
     6. Simulated Live Visitor Counter
     ------------------------------------------------------------------------ */
    let todayCount = 61;
    let onlineCount = 14;

    const todayCountEl = document.getElementById("today-count");
    const onlineCountEl = document.getElementById("online-count");

    setInterval(() => {
        // Random subtle increment every 12 seconds
        if (Math.random() > 0.6) {
            todayCount += 1;
            onlineCount = Math.floor(12 + Math.random() * 8);

            if (todayCountEl) todayCountEl.textContent = todayCount;
            if (onlineCountEl) onlineCountEl.textContent = onlineCount;
        }
    }, 12000);

    /* ------------------------------------------------------------------------
     7. Ensure menu anchors with hashes navigate from subpages to homepage
     ------------------------------------------------------------------------ */
    const menuHashLinks = document.querySelectorAll('.icemegamenu a[href^="#"]');
    if (menuHashLinks.length) {
        menuHashLinks.forEach((link) => {
            link.addEventListener("click", (e) => {
                const hash = link.getAttribute("href");
                if (!hash || hash === "#") return;
                // If target element exists on this page, allow default behavior
                if (document.getElementById(hash.slice(1))) return;
                e.preventDefault();
                // Redirect to site root with hash so homepage receives it
                try {
                    const root = window.location.origin + "/";
                    window.location.href = root + hash;
                } catch (err) {
                    // Fallback for file:// or unknown origin
                    window.location.href = "/" + hash;
                }
            });
        });
    }
});
