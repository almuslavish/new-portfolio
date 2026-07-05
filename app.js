/**
 * Developer Architecture Runtime Interaction Matrix
 */
document.addEventListener('DOMContentLoaded', () => {

    // --- AOS Optimization Core Initialization Sequence ---
    AOS.init({
        duration: 1000,
        once: true,
        offset: 120,
        easing: 'cubic-bezier(0.25, 1, 0.5, 1)'
    });

    // --- Scroll Monitoring Header Mutation Framework ---
    const globalNavbarNode = document.getElementById('global-navbar');
    
    const monitorScrollState = () => {
        if (window.scrollY > 40) {
            globalNavbarNode.classList.add('navbar-scrolled-state');
        } else {
            globalNavbarNode.classList.remove('navbar-scrolled-state');
        }
    };

    window.addEventListener('scroll', monitorScrollState);
    monitorScrollState(); // Pre-flight evaluation check

    // --- Mobile Full-Screen Menu Toggle Mechanics ---
    const toggleButtonNode = document.getElementById('nav-toggle-btn');
    const menuOverlayNode = document.getElementById('nav-overlay-menu');
    const systemLinksArray = document.querySelectorAll('.nav-anchor');

    const toggleResponsiveViewportMenu = () => {
        const checkVisibilityState = menuOverlayNode.classList.toggle('nav-menu-open-state');
        toggleButtonNode.classList.toggle('toggle-transform-state');
        toggleButtonNode.setAttribute('aria-expanded', checkVisibilityState);
        document.body.style.overflow = checkVisibilityState ? 'hidden' : '';
    };

    toggleButtonNode.addEventListener('click', toggleResponsiveViewportMenu);

    systemLinksArray.forEach(anchor => {
        anchor.addEventListener('click', () => {
            // Dismiss responsive context menu overlay upon selection
            menuOverlayNode.classList.remove('nav-menu-open-state');
            toggleButtonNode.classList.remove('toggle-transform-state');
            toggleButtonNode.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // --- High-Fidelity Active Component Anchor Tracking System ---
    const sectionsQueryList = document.querySelectorAll('section[id]');
    
    const trackNavigationHighlightMatrix = () => {
        const viewportVerticalCenterOffset = window.scrollY + (window.innerHeight / 3);

        sectionsQueryList.forEach(currentSection => {
            const sectionTargetHeight = currentSection.offsetHeight;
            const sectionTopPoint = currentSection.offsetTop;
            const targetSectionId = currentSection.getAttribute('id');
            const correspondingNavLink = document.querySelector(`.nav-anchor[href="#${targetSectionId}"]`);

            if (correspondingNavLink) {
                if (viewportVerticalCenterOffset >= sectionTopPoint && viewportVerticalCenterOffset < sectionTopPoint + sectionTargetHeight) {
                    correspondingNavLink.classList.add('nav-anchor-active-state');
                } else {
                    correspondingNavLink.classList.remove('nav-anchor-active-state');
                }
            }
        });
    };

    window.addEventListener('scroll', trackNavigationHighlightMatrix);

    // --- Form Communication Sandbox Endpoint Execution ---
    const structuralFormElement = document.getElementById('portfolio-contact-form');
    const visualAlertBoxNode = document.getElementById('form-feedback-node');

    structuralFormElement.addEventListener('submit', (event) => {
        event.preventDefault();
        
        // Mock transmission processing animation simulation sequence
        structuralFormElement.reset();
        visualAlertBoxNode.classList.remove('hidden');

        // Automatic user notification decay sequencing loop
        setTimeout(() => {
            visualAlertBoxNode.classList.add('hidden');
        }, 6000);
    });
});