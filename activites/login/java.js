const container = document.querySelector('.container');
const btnSignIn = document.querySelector('.btnSign-in');
const btnSignUp = document.querySelector('.btnSign-up');

btnSignIn.addEventListener('click', () => {
    container.classList.add('active');
});

btnSignUp.addEventListener('click', () => {
    container.classList.remove('active');
});


const eyeconpass = document.getElementById('eyeconpass');
const passwordInput = document.getElementById('loginPassword');

eyeconpass.addEventListener('click', function () {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeconpass.src = 'images/openeyecon.webp';
    } else {
        passwordInput.type = 'password';
        eyeconpass.src = 'images/close eyecon1.png';

    }
});