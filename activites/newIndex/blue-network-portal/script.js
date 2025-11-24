import { businesses } from './data.js';
import { login, register, isLoggedIn, logout } from './modules/auth.js';
import { filterBusinesses, renderBusinessCards } from './modules/search.js';
import { initMap, updateMap } from './modules/map.js';
import { updateNavigation, initProgressiveDisclosure, showNotification } from './modules/ui.js';
import { renderDashboard } from './modules/dashboard.js';

document.addEventListener('DOMContentLoaded', function() {
    // Update navigation based on login state
    updateNavigation();

    // Initialize progressive disclosure
    initProgressiveDisclosure();

    // Page-specific initializations
    const currentPage = window.location.pathname.split('/').pop();

    if (currentPage === 'directory.html') {
        initDirectoryPage();
    } else if (currentPage === 'dashboard.html') {
        if (!isLoggedIn()) {
            window.location.href = 'login.html';
        } else {
            renderDashboard();
        }
    } else if (currentPage === 'login.html' || currentPage === 'register.html') {
        initAuthPage();
    } else if (currentPage === 'profile.html') {
        initProfilePage();
    }

    // Global event listeners
    initGlobalListeners();
});

function initDirectoryPage() {
    // Initialize map
    initMap('map');

    // Initial render of all businesses
    renderBusinessCards(businesses, 'directoryListings');
    updateMap(businesses);

    // Search and filter functionality
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const sectorFilter = document.getElementById('sectorFilter');

    function performSearch() {
        const term = searchInput.value;
        const sector = sectorFilter.value;
        const filtered = filterBusinesses(term, sector);
        renderBusinessCards(filtered, 'directoryListings');
        updateMap(filtered);
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('input', performSearch);
    }

    if (sectorFilter) {
        sectorFilter.addEventListener('change', performSearch);
    }
}

function initAuthPage() {
    const loginForm = document.getElementById('loginForm') || document.querySelector('form');
    const registerForm = document.getElementById('registerForm');

    if (loginForm && window.location.pathname.includes('login')) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            if (login(email, password)) {
                showNotification('Login successful!', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                showNotification('Login failed. Please check your credentials.', 'danger');
            }
        });
    }

    if (registerForm && window.location.pathname.includes('register')) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const business = document.getElementById('registerBusiness').value;
            const sector = document.getElementById('registerSector').value;

            if (register(name, email, password, business, sector)) {
                showNotification('Registration successful!', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                showNotification('Registration failed. Please try again.', 'danger');
            }
        });
    }
}

function initProfilePage() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));

    if (id) {
        const business = businesses.find(b => b.id === id);
        if (business) {
            renderBusinessProfile(business);
        }
    }
}

function renderBusinessProfile(business) {
    const profileCard = document.querySelector('.card');
    if (profileCard) {
        const img = profileCard.querySelector('img');
        const title = profileCard.querySelector('.card-title');
        const sector = profileCard.querySelector('p strong');
        const location = profileCard.querySelectorAll('p')[1];
        const description = document.querySelector('main p');

        if (img) img.src = `https://via.placeholder.com/300x200/${getSectorColor(business.sector)}/ffffff?text=${encodeURIComponent(business.name)}`;
        if (title) title.textContent = business.name;
        if (sector) sector.nextSibling.textContent = ` ${formatSector(business.sector)}`;
        if (location) location.innerHTML = `<strong>Location:</strong> ${business.location}`;
        if (description) description.textContent = business.description;

        // Add badges
        if (business.badges && business.badges.length > 0) {
            const badgesHtml = business.badges.map(badge => `<span class="badge bg-primary me-1">${formatBadgeText(badge)}</span>`).join('');
            const badgesContainer = document.createElement('div');
            badgesContainer.innerHTML = `<strong>Badges:</strong> ${badgesHtml}`;
            profileCard.querySelector('.card-body').insertBefore(badgesContainer, profileCard.querySelector('.card-body').lastElementChild);
        }
    }
}

function initGlobalListeners() {
    // Smooth scrolling for navigation links (only for anchor links)
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Sector icons hover effect
    const sectorIcons = document.querySelectorAll('.sector-icon');
    sectorIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            const description = this.getAttribute('data-description');
            this.setAttribute('title', description);
        });
    });

    // Quick search functionality (index.html)
    const searchForm = document.querySelector('.quick-search form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchType = document.getElementById('searchType').value;
            const searchTerm = this.querySelector('input[type="text"]').value;
            window.location.href = `directory.html?search=${encodeURIComponent(searchTerm)}&type=${searchType}`;
        });
    }


    // Logout functionality
    document.addEventListener('click', function(e) {
        if (e.target.id === 'logout-link') {
            e.preventDefault();
            logout();
            showNotification('Logged out successfully!', 'info');
            updateNavigation();
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        }
    });

    // Header scroll behavior
    let lastScrollTop = 0;

    function updateHeaderVisibility() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const header = document.querySelector('header');
        const isAtBottom = (window.innerHeight + scrollTop) >= document.body.offsetHeight - 100;

        if (scrollTop === 0) {
            header.classList.add('translucent');
            header.classList.remove('invisible');
        } else {
            header.classList.remove('translucent');
            if (scrollTop > lastScrollTop && !isAtBottom) {
                // Scrolling down, not at bottom
                header.classList.add('invisible');
            } else {
                // Scrolling up or at bottom
                header.classList.remove('invisible');
            }
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }

    // Apply header visibility on page load
    updateHeaderVisibility();

    window.addEventListener('scroll', updateHeaderVisibility);

    // Carousel auto-play
    const newsCarousel = document.getElementById('newsCarousel');
    if (newsCarousel) {
        const carousel = new bootstrap.Carousel(newsCarousel, {
            interval: 5000,
            wrap: true
        });
    }
}

// Utility functions
function getSectorColor(sector) {
    const colors = {
        'fisheries': '28a745',
        'aquaculture': '17a2b8',
        'maritime-transport': 'ffc107',
        'coastal-tourism': 'dc3545',
        'marine-biotechnology': '6f42c1',
        'ocean-energy': 'fd7e14'
    };
    return colors[sector] || '007bff';
}

function formatSector(sector) {
    return sector.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function formatBadgeText(badge) {
    return badge.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}
