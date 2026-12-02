/* password view */

const passwordChange = document.querySelectorAll('[data-toggle-password]');

passwordChange.forEach((button) => {

    button.addEventListener('click', () => {

        const input = document.querySelector(button.dataset.togglePassword);

        if (!input) return;

        const isPassword = input.type === 'password';

        input.type = isPassword ? 'text' : 'password';

        button.classList.toggle('active', isPassword);

        button.setAttribute(
        
            'aria-label',
            isPassword ? 'Hide password' : 'Show password'
        );

        button.setAttribute('aria-pressed', String(isPassword));

    });

});
