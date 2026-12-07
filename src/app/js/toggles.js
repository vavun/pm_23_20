function initSectionToggles(root = document) {
    const mainContainer = root.querySelector('.resume-main');

    if (!mainContainer) {
        return;
    }

    mainContainer.addEventListener('click', (event) => {
        const toggleButton = event.target.closest('button[data-section-toggle]');

        if (!toggleButton || !mainContainer.contains(toggleButton)) {
            return;
        }

        const targetId = toggleButton.getAttribute('aria-controls');

        if (!targetId) {
            return;
        }

        const contentPanel = document.querySelector(`#${CSS.escape(targetId)}`);

        if (!contentPanel) {
            return;
        }

        const arrowIcon = toggleButton.querySelector('.resume-section__arrow');
        const isCollapsed = contentPanel.classList.toggle('is-collapsed');

        if (arrowIcon) {
            arrowIcon.classList.toggle('is-rotated', isCollapsed);
        }

        toggleButton.setAttribute('aria-expanded', String(!isCollapsed));
    });
}
