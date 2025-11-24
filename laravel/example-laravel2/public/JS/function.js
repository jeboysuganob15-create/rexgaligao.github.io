// Animate login and signup buttons on click
const loginButton = document.querySelector('header .search-login button:first-of-type');
const signupButton = document.querySelector('header .search-login button:last-of-type');

function animateButton(button) {
    button.classList.add('clicked');
    setTimeout(() => {
        button.classList.remove('clicked');
    }, 200); // Duration of click animation
}

// Add click animation along with existing functionality
if (loginButton) {
    loginButton.addEventListener('click', () => {
        animateButton(loginButton);
        // Your existing login modal code will run here
    });
}

if (signupButton) {
    signupButton.addEventListener('click', () => {
        animateButton(signupButton);
        // Your existing signup redirect code will run here
        window.location.href = 'signup.html';
    });
}

const searchInput = document.querySelector('.search-bar');

// Optional: Clear input when pressing "Escape"
searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        searchInput.value = '';
    }
});

// Optional: Live search logging (replace with actual search logic)
searchInput.addEventListener('input', function() {
    console.log('User is typing:', searchInput.value);
});

const btn = document.getElementById('signup-btn');

btn.addEventListener('mouseenter', () => {
    let angle = 0;
    btn.animationInterval = setInterval(() => {
        angle += 2; // rotate gradient
        btn.style.background = `linear-gradient(${angle}deg, #001f3f, #004080)`;
    }, 50);
});

btn.addEventListener('mouseleave', () => {
    clearInterval(btn.animationInterval); // stop animation
    btn.style.background = 'linear-gradient(90deg, #001f3f, #004080)'; // reset
});