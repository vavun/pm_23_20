function initSkillSliders(root = document) {
    if (typeof noUiSlider === 'undefined') {
        return;
    }

    const sliders = root.querySelectorAll('[data-skill-slider]');

    sliders.forEach((sliderEl) => {
        if (sliderEl.noUiSlider) {
            return;
        }

        const parsedValue = Number(sliderEl.dataset.value);
        const initialValue = Number.isNaN(parsedValue)
            ? 50
            : Math.min(100, Math.max(0, parsedValue));
        const label = sliderEl.dataset.label ?? 'Skill proficiency';

        noUiSlider.create(sliderEl, {
            start: [initialValue],
            connect: [true, true],
            behaviour: 'none',
            keyboardSupport: false,
            step: 1,
            range: {
                min: 0,
                max: 100
            },
            handleAttributes: [
                {
                    'aria-label': label,
                    tabindex: '-1'
                }
            ]
        });

        sliderEl.noUiSlider.disable();

        sliderEl.noUiSlider.on('update', (values) => {
            sliderEl.dataset.value = String(Math.round(Number(values[0])));
        });
    });
}
