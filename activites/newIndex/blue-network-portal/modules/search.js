import { businesses } from '../data.js';

export function filterBusinesses(term, sector) {
    return businesses.filter(business => {
        const matchesTerm = !term || business.name.toLowerCase().includes(term.toLowerCase()) ||
                           business.location.toLowerCase().includes(term.toLowerCase());
        const matchesSector = !sector || business.sector === sector;
        return matchesTerm && matchesSector;
    });
}

export function renderBusinessCards(filteredBusinesses, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    filteredBusinesses.forEach(business => {
        const card = createBusinessCard(business);
        container.appendChild(card);
    });
}

function createBusinessCard(business) {
    const col = document.createElement('div');
    col.className = 'col-md-4 mb-4';

    const card = document.createElement('div');
    card.className = 'card business-card';

    const img = document.createElement('img');
    img.src = `https://via.placeholder.com/300x200/${getSectorColor(business.sector)}/ffffff?text=${encodeURIComponent(business.name)}`;
    img.alt = business.name;
    img.className = 'card-img-top';

    const cardBody = document.createElement('div');
    cardBody.className = 'card-body';

    const title = document.createElement('h5');
    title.className = 'card-title';
    title.textContent = business.name;

    const meta = document.createElement('p');
    meta.className = 'card-text';
    meta.innerHTML = `<small class="text-muted">Sector: ${formatSector(business.sector)} | Location: ${business.location}</small>`;

    const desc = document.createElement('p');
    desc.className = 'card-text';
    desc.textContent = business.description;

    // Progressive disclosure
    desc.style.maxHeight = '3em';
    desc.style.overflow = 'hidden';
    desc.style.cursor = 'pointer';
    desc.addEventListener('click', () => {
        desc.classList.toggle('card-expanded');
        desc.style.maxHeight = desc.classList.contains('card-expanded') ? 'none' : '3em';
    });

    const badges = document.createElement('div');
    if (business.badges && business.badges.length > 0) {
        business.badges.forEach(badge => {
            const badgeEl = document.createElement('span');
            badgeEl.className = 'badge bg-primary me-1';
            badgeEl.textContent = formatBadgeText(badge);
            badges.appendChild(badgeEl);
        });
    }

    const btnGroup = document.createElement('div');
    btnGroup.className = 'mt-2';

    const viewBtn = document.createElement('a');
    viewBtn.href = `profile.html?id=${business.id}`;
    viewBtn.className = 'btn btn-primary btn-sm';
    viewBtn.textContent = 'View Profile';

    const contactBtn = document.createElement('a');
    contactBtn.href = '#';
    contactBtn.className = 'btn btn-outline-secondary btn-sm ms-1';
    contactBtn.textContent = 'Contact';

    btnGroup.appendChild(viewBtn);
    btnGroup.appendChild(contactBtn);

    cardBody.appendChild(title);
    cardBody.appendChild(meta);
    cardBody.appendChild(desc);
    cardBody.appendChild(badges);
    cardBody.appendChild(btnGroup);

    card.appendChild(img);
    card.appendChild(cardBody);
    col.appendChild(card);

    return col;
}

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
