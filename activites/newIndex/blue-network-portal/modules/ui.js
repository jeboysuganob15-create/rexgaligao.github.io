import { isLoggedIn, logout } from './auth.js';

export function updateNavigation() {
    const navList = document.querySelector('.navbar-nav');
    if (!navList) return;

    const loginLink = navList.querySelector('a[href="login.html"]');
    const registerLink = navList.querySelector('a[href="register.html"]');

    if (isLoggedIn()) {
        if (loginLink) loginLink.style.display = 'none';
        if (registerLink) registerLink.style.display = 'none';

        // Add dashboard and logout
        if (!navList.querySelector('a[href="dashboard.html"]')) {
            const dashboardLi = document.createElement('li');
            dashboardLi.className = 'nav-item';
            dashboardLi.innerHTML = '<a class="nav-link" href="dashboard.html">Dashboard</a>';
            navList.appendChild(dashboardLi);
        }

        if (!navList.querySelector('#logout-link')) {
            const logoutLi = document.createElement('li');
            logoutLi.className = 'nav-item';
            logoutLi.innerHTML = '<a class="nav-link" id="logout-link" href="#">Logout</a>';
            navList.appendChild(logoutLi);
        }
    } else {
        // Remove dashboard and logout if present
        const dashboardLink = navList.querySelector('a[href="dashboard.html"]');
        const logoutLink = navList.querySelector('#logout-link');
        if (dashboardLink) dashboardLink.parentElement.remove();
        if (logoutLink) logoutLink.parentElement.remove();

        if (loginLink) loginLink.style.display = '';
        if (registerLink) registerLink.style.display = '';
    }
}

export function initProgressiveDisclosure() {
    // Already handled in search.js for business cards
}

export function showNotification(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 80px; right: 20px; z-index: 1050; min-width: 300px;';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(alertDiv);

    setTimeout(() => {
        if (alertDiv.parentElement) {
            alertDiv.remove();
        }
    }, 5000);
}
