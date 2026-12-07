function initSkillSliders(root) {
    if (typeof noUiSlider === 'undefined') {
        return;
    }

    var container = root || document;
    var sliders = container.querySelectorAll('[data-skill-slider]');

    sliders.forEach(function (sliderEl) {
        if (sliderEl.noUiSlider) {
            return;
        }

        var initialValue = Number(sliderEl.dataset.value);
        if (isNaN(initialValue)) {
            initialValue = 50;
        }

        var label = sliderEl.dataset.label || 'Skill proficiency';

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

        // Блокуємо ручну зміну на сайті — значення задається лише з коду (data-value або JS)
        sliderEl.noUiSlider.disable();

        sliderEl.noUiSlider.on('update', function (values) {
            sliderEl.dataset.value = String(Math.round(Number(values[0])));
        });
    });
}
