let currentUser = null;

export function login(email, password) {
    // Mock login - in real app, this would be API call
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        return true;
    }
    return false;
}

export function register(name, email, password, business, sector) {
    // Mock register
    const newUser = { id: users.length + 1, name, email, password, business, sector };
    users.push(newUser);
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    return true;
}

export function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
}

export function isLoggedIn() {
    if (currentUser) return true;
    const stored = localStorage.getItem('currentUser');
    if (stored) {
        currentUser = JSON.parse(stored);
        return true;
    }
    return false;
}

export function getCurrentUser() {
    return currentUser;
}

// Note: users array is imported from data.js, but for simplicity, using global
// In real app, users would be on server
