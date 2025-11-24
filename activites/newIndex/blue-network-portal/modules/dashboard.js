import { getCurrentUser } from './auth.js';
import { businesses } from '../data.js';

export function renderDashboard() {
    const user = getCurrentUser();
    if (!user) return;

    const main = document.querySelector('main');
    if (!main) return;

    main.innerHTML = `
        <div class="container py-5">
            <h1 class="mb-4">Welcome, ${user.name}!</h1>

            <div class="row">
                <div class="col-md-4">
                    <div class="dashboard-sidebar">
                        <h5>Your Business</h5>
                        <p><strong>${user.business}</strong></p>
                        <p>Sector: ${user.sector}</p>

                        <h5 class="mt-4">Quick Actions</h5>
                        <ul>
                            <li><a href="directory.html">Browse Directory</a></li>
                            <li><a href="profile.html?id=${user.id}">Edit Profile</a></li>
                            <li><a href="#">Network</a></li>
                        </ul>
                    </div>
                </div>

                <div class="col-md-8">
                    <h3>Recent Activity</h3>
                    <div class="activity-feed">
                        <div class="activity-item">
                            <p>Welcome to the Blue Economy Portal! Start exploring businesses in your sector.</p>
                            <small class="text-muted">Just now</small>
                        </div>
                        <div class="activity-item">
                            <p>Your profile has been created successfully.</p>
                            <small class="text-muted">Today</small>
                        </div>
                    </div>

                    <h3 class="mt-5">Similar Businesses</h3>
                    <div class="row" id="similarBusinesses">
                        <!-- Similar businesses will be loaded here -->
                    </div>
                </div>
            </div>
        </div>
    `;

    // Load similar businesses
    const similar = businesses.filter(b => b.sector === user.sector && b.name !== user.business).slice(0, 3);
    const container = document.getElementById('similarBusinesses');
    similar.forEach(business => {
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-3';
        col.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <h6 class="card-title">${business.name}</h6>
                    <p class="card-text">${business.location}</p>
                    <a href="profile.html?id=${business.id}" class="btn btn-sm btn-primary">View</a>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}
