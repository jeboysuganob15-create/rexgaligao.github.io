let map;

export function initMap(containerId) {
    if (typeof L === 'undefined') {
        console.error('Leaflet not loaded');
        return;
    }

    map = L.map(containerId).setView([12.8797, 121.7740], 6); // Philippines center

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
}

export function updateMap(businesses) {
    if (!map) return;

    // Clear existing markers
    map.eachLayer(layer => {
        if (layer instanceof L.Marker) {
            map.removeLayer(layer);
        }
    });

    businesses.forEach(business => {
        if (business.lat && business.lng) {
            const marker = L.marker([business.lat, business.lng]).addTo(map);
            marker.bindPopup(`<b>${business.name}</b><br>${business.location}<br>${business.description}`);
        }
    });

    // Fit map to markers
    if (businesses.length > 0) {
        const group = new L.featureGroup(businesses.map(b => L.marker([b.lat, b.lng])));
        map.fitBounds(group.getBounds().pad(0.1));
    }
}
