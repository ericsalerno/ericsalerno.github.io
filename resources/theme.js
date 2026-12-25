/**
 * Coder by day, coder by night.
 * Follows the system setting until the visitor picks one.
 */
(function () {
    var root = document.documentElement;
    var systemNight = window.matchMedia('(prefers-color-scheme: dark)');

    function savedTheme() {
        try {
            var theme = localStorage.getItem('theme');
            return theme === 'day' || theme === 'night' ? theme : null;
        } catch (e) {
            return null;
        }
    }

    function apply(theme) {
        root.dataset.theme = theme;
        document.querySelectorAll('[data-set-theme]').forEach(function (button) {
            button.setAttribute('aria-pressed', String(button.dataset.setTheme === theme));
        });
    }

    function applyCurrent() {
        apply(savedTheme() || (systemNight.matches ? 'night' : 'day'));
    }

    applyCurrent();
    systemNight.addEventListener('change', applyCurrent);

    document.addEventListener('DOMContentLoaded', function () {
        applyCurrent();
        document.querySelectorAll('[data-set-theme]').forEach(function (button) {
            button.addEventListener('click', function () {
                try {
                    localStorage.setItem('theme', button.dataset.setTheme);
                } catch (e) { /* still switches for this visit */ }
                apply(button.dataset.setTheme);
            });
        });
    });
})();
