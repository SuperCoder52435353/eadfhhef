// ========== LOGIN & AUTHENTICATION ==========

let currentUser = null;

// Check if user is already logged in
function checkExistingSession() {
    const session = DataManager.getSession();
    
    if (session) {
        const user = DataManager.getUser(session.username);
        
        if (user && !user.blocked) {
            currentUser = user;
            showMainApp();
            return true;
        } else {
            DataManager.clearSession();
        }
    }
    
    return false;
}

// Show/Hide pages
function showAuthPage() {
    document.getElementById('authContainer').classList.remove('hidden');
    document.getElementById('mainApp').classList.remove('active');
}

function showMainApp() {
    document.getElementById('authContainer').classList.add('hidden');
    document.getElementById('mainApp').classList.add('active');
    
    // Initialize app
    initializeApp();
}

// Switch between login and register
function showLoginPage() {
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('registerPage').classList.remove('active');
}

function showRegisterPage() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('registerPage').classList.add('active');
}

// Login Form Handler
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    const remember = document.getElementById('rememberMe').checked;
    
    // Validate inputs
    if (!username || !password) {
        Utils.showAlert('loginAlert', 'Please enter username and password', 'error');
        return;
    }
    
    // Check user exists
    const user = DataManager.getUser(username);
    
    if (!user) {
        Utils.showAlert('loginAlert', 'User not found. Please register first.', 'error');
        return;
    }
    
    // Check password
    if (user.password !== password) {
        Utils.showAlert('loginAlert', 'Incorrect password. Please try again.', 'error');
        return;
    }
    
    // Check if blocked
    if (user.blocked) {
        Utils.showAlert('loginAlert', 'Your account has been blocked. Please contact admin.', 'error');
        return;
    }
    
    // Success - create session
    Utils.showLoading(true);
    
    setTimeout(() => {
        DataManager.createSession(username, remember);
        currentUser = user;
        
        Utils.showLoading(false);
        showMainApp();
        Utils.notify(`Welcome back, ${username}!`, 'success');
    }, 500);
}

// Register Form Handler
function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    
    // Validate username
    if (username.length < 3) {
        Utils.showAlert('registerAlert', 'Username must be at least 3 characters long', 'error');
        return;
    }
    
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        Utils.showAlert('registerAlert', 'Username can only contain letters, numbers, and underscore', 'error');
        return;
    }
    
    // Validate password
    if (password.length < 6) {
        Utils.showAlert('registerAlert', 'Password must be at least 6 characters long', 'error');
        return;
    }
    
    // Check password match
    if (password !== confirm) {
        Utils.showAlert('registerAlert', 'Passwords do not match', 'error');
        return;
    }
    
    // Create user
    Utils.showLoading(true);
    
    setTimeout(() => {
        const result = DataManager.createUser(username, password);
        
        Utils.showLoading(false);
        
        if (result.success) {
            Utils.showAlert('registerAlert', 'Account created successfully! Please login.', 'success');
            
            // Clear form
            document.getElementById('regUsername').value = '';
            document.getElementById('regPassword').value = '';
            document.getElementById('regConfirm').value = '';
            
            // Switch to login after 2 seconds
            setTimeout(() => {
                showLoginPage();
            }, 2000);
        } else {
            Utils.showAlert('registerAlert', result.message, 'error');
        }
    }, 500);
}

// Logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        Utils.showLoading(true);
        
        setTimeout(() => {
            DataManager.clearSession();
            currentUser = null;
            ChatSystem.stopPolling();
            
            Utils.showLoading(false);
            showAuthPage();
            showLoginPage();
            Utils.notify('Logged out successfully', 'info');
        }, 500);
    }
}

// Initialize App after login
function initializeApp() {
    // Update user info in UI
    const initial = currentUser.username.charAt(0).toUpperCase();
    document.getElementById('userAvatar').textContent = initial;
    document.getElementById('userName').textContent = currentUser.username;
    
    // Show admin menu if admin
    if (currentUser.isAdmin) {
        document.getElementById('adminNav').classList.remove('hidden');
    }
    
    // Load dashboard
    loadDashboard();
    
    // Setup navigation
    setupNavigation();
}

// Setup Navigation
function setupNavigation() {
    // Menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        
        if (window.innerWidth <= 768) {
            sidebar.classList.toggle('open');
        } else {
            sidebar.classList.toggle('collapsed');
            mainContent.classList.toggle('expanded');
        }
    });
    
    // Navigation items
    const navItems = document.querySelectorAll('.nav-item[data-page]');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            navigateTo(page);
            
            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
                menuToggle.classList.remove('active');
            }
        });
    });
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // User menu click
    document.getElementById('userMenu').addEventListener('click', () => {
        navigateTo('profile');
    });
}

// Navigate to page
function navigateTo(page) {
    // Update active nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === page) {
            item.classList.add('active');
        }
    });
    
    // Load page content
    loadPageContent(page);
}

// Load page content
function loadPageContent(page) {
    const mainContent = document.getElementById('mainContent');
    
    // Show loading
    Utils.showLoading(true);
    
    setTimeout(() => {
        switch(page) {
            case 'dashboard':
                loadDashboard();
                break;
            case 'reading':
                loadReading();
                break;
            case 'tests':
                loadTests();
                break;
            case 'games':
                loadGames();
                break;
            case 'ai':
                loadAI();
                break;
            case 'progress':
                loadProgress();
                break;
            case 'profile':
                loadProfile();
                break;
            case 'admin':
                if (currentUser.isAdmin) {
                    loadAdmin();
                }
                break;
        }
        
        Utils.showLoading(false);
    }, 300);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Check existing session
    if (!checkExistingSession()) {
        showAuthPage();
    }
    
    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Register form
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    
    // Switch buttons
    document.getElementById('showRegisterBtn').addEventListener('click', (e) => {
        e.preventDefault();
        showRegisterPage();
    });
    
    document.getElementById('showLoginBtn').addEventListener('click', (e) => {
        e.preventDefault();
        showLoginPage();
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        const sidebar = document.getElementById('sidebar');
        const menuToggle = document.getElementById('menuToggle');
        
        if (window.innerWidth > 768) {
            sidebar.classList.remove('open');
            menuToggle.classList.remove('active');
        }
    });
});

// Export for other files
window.currentUser = currentUser;
window.navigateTo = navigateTo;