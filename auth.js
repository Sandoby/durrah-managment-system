// Authentication and Session Management Utility
// This file handles user authentication across all pages

class AuthManager {
  constructor() {
    this.currentUser = null;
    this.sessionTimeout = 8 * 60 * 60 * 1000; // 8 hours in milliseconds
    this.init();
  }

  init() {
    // Clean up any stale logout flags on page load
    this.cleanupLogoutState();
    
    this.loadCurrentSession();
    this.setupSessionCheck();
  }

  // Clean up logout state
  cleanupLogoutState() {
    // If we're on the login page and there's a logout flag, clear it after a delay
    if (window.location.pathname.includes('login.html') && sessionStorage.getItem('isLoggingOut') === 'true') {
      setTimeout(() => {
        sessionStorage.removeItem('isLoggingOut');
        console.log('🚪 Logout state cleaned up');
      }, 1000);
    }
  }

  // Load current session from sessionStorage
  loadCurrentSession() {
    try {
      // Don't load session if logout is in progress
      if (sessionStorage.getItem('isLoggingOut') === 'true') {
        console.log('🚪 Logout in progress, skipping session load');
        return false;
      }
      
      const sessionData = sessionStorage.getItem('currentUser');
      if (sessionData) {
        const user = JSON.parse(sessionData);
        
        // Check if session is still valid
        if (this.isSessionValid(user)) {
          // Ensure specialization is loaded from systemUsers if not in session
          if (!user.specialization) {
            const systemUsers = JSON.parse(localStorage.getItem('systemUsers')) || [];
            const systemUser = systemUsers.find(u => u.id === user.userId);
            if (systemUser && systemUser.specialization) {
              user.specialization = systemUser.specialization;
              // Update session storage with specialization
              sessionStorage.setItem('currentUser', JSON.stringify(user));
            }
          }
          
          this.currentUser = user;
          return true;
        } else {
          console.log('🚪 Session expired, logging out');
          this.logout();
          return false;
        }
      }
      return false;
    } catch (error) {
      console.error('Error loading session:', error);
      this.logout();
      return false;
    }
  }

  // Check if current session is valid
  isSessionValid(user) {
    if (!user || !user.loginTime || !user.sessionToken) {
      return false;
    }

    const loginTime = new Date(user.loginTime);
    const now = new Date();
    const timeDiff = now.getTime() - loginTime.getTime();

    return timeDiff < this.sessionTimeout;
  }

  // Setup automatic session checking
  setupSessionCheck() {
    // Check session every 5 minutes
    setInterval(() => {
      if (this.currentUser && !this.isSessionValid(this.currentUser)) {
        alert('انتهت صلاحية جلسة العمل. سيتم توجيهك لصفحة تسجيل الدخول.');
        this.logout();
      }
    }, 5 * 60 * 1000);
  }

  // Check if user is authenticated
  isAuthenticated() {
    return this.currentUser !== null;
  }

  // Get current user
  getCurrentUser() {
    return this.currentUser;
  }

  // Check if user has specific role
  hasRole(role) {
    return this.currentUser && this.currentUser.role === role;
  }

  // Check if user has any of the specified roles
  hasAnyRole(roles) {
    return this.currentUser && roles.includes(this.currentUser.role);
  }

  // Require authentication for page access
  requireAuth(allowedRoles = null) {
    // Skip auth check if logout is in progress
    if (sessionStorage.getItem('isLoggingOut') === 'true') {
      console.log('🚪 Logout in progress, skipping auth check');
      return false;
    }

    // Check if we're on the login page and logout is in progress
    if (window.location.pathname.includes('login.html') && sessionStorage.getItem('isLoggingOut') === 'true') {
      console.log('🚪 On login page during logout, allowing access');
      return true;
    }

    if (!this.isAuthenticated()) {
      this.redirectToLogin();
      return false;
    }

    // Special handling for admin users - they can access all pages
    if (this.currentUser && this.currentUser.role === 'admin') {
      console.log('👑 Admin user - full access granted');
      return true;
    }

    if (allowedRoles && !this.hasAnyRole(allowedRoles)) {
      alert('ليس لديك صلاحية للوصول إلى هذه الصفحة');
      this.redirectToDashboard();
      return false;
    }

    return true;
  }

  // Redirect to login page
  redirectToLogin() {
    // Skip redirect if logout is in progress
    if (sessionStorage.getItem('isLoggingOut') === 'true') {
      console.log('🚪 Logout in progress, skipping redirect');
      return;
    }
    
    // Avoid infinite redirect loop
    if (!window.location.pathname.includes('login.html')) {
      window.location.href = 'login.html';
    }
  }

  // Redirect to appropriate dashboard based on role
  redirectToDashboard() {
    if (!this.currentUser) {
      this.redirectToLogin();
      return;
    }

    switch(this.currentUser.role) {
      case 'admin':
        window.location.href = 'start-menu.html';
        break;
      case 'doctor':
        window.location.href = 'doctor-dashboard.html';
        break;
      case 'receptionist':
      case 'nurse':
        window.location.href = 'patients.html';
        break;
      default:
        window.location.href = 'start-menu.html';
    }
  }

  // Login user
  login(username, password) {
    const systemUsers = JSON.parse(localStorage.getItem('systemUsers')) || [];
    const user = systemUsers.find(u => u.name === username && u.password === password);
    
    if (!user) {
      throw new Error('اسم المستخدم أو كلمة المرور غير صحيحة');
    }

    if (!user.active) {
      throw new Error('هذا الحساب معطل. يرجى الاتصال بالمدير');
    }

    // Check if this is a default user with default password
    const isDefaultUser = user.isDefault === true;
    const needsPasswordChange = isDefaultUser && !user.passwordChanged;

    // Create session
    const loginSession = {
      userId: user.id,
      username: user.name,
      role: user.role,
      email: user.email,
      specialization: user.specialization || '',
      loginTime: new Date().toISOString(),
      sessionToken: this.generateSessionToken(),
      needsPasswordChange: needsPasswordChange
    };

    sessionStorage.setItem('currentUser', JSON.stringify(loginSession));
    localStorage.setItem('lastLogin', JSON.stringify(loginSession));
    
    this.currentUser = loginSession;
    
    return loginSession;
  }

  // Logout user
  logout() {
    this.currentUser = null;
    sessionStorage.removeItem('currentUser');
    
    // Don't redirect if already on login page
    if (!window.location.pathname.includes('login.html')) {
      this.redirectToLogin();
    }
  }

  // Generate unique session token
  generateSessionToken() {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15) + 
           Date.now().toString(36);
  }

  // Update user session activity
  updateActivity() {
    if (this.currentUser) {
      this.currentUser.lastActivity = new Date().toISOString();
      sessionStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    }
  }

  // Get user display info for UI
  getUserDisplayInfo() {
    if (!this.currentUser) return null;

    const roleTexts = {
      admin: 'مدير النظام',
      doctor: 'طبيب',
      receptionist: 'موظف استقبال',
      nurse: 'ممرض/ممرضة'
    };

    const roleIcons = {
      admin: '👨‍💼',
      doctor: '👨‍⚕️',
      receptionist: '👩‍💼',
      nurse: '👩‍⚕️'
    };

    return {
      username: this.currentUser.username,
      role: this.currentUser.role,
      roleText: roleTexts[this.currentUser.role] || 'غير محدد',
      roleIcon: roleIcons[this.currentUser.role] || '👤',
      email: this.currentUser.email
    };
  }

  // Initialize user management (clean initialization)
  initializeUserManagement() {
    // Just ensure the systemUsers array exists, but don't create any default users
    let systemUsers = JSON.parse(localStorage.getItem('systemUsers')) || [];
    
    // Only initialize the localStorage key if it doesn't exist
    if (!localStorage.getItem('systemUsers')) {
      localStorage.setItem('systemUsers', JSON.stringify([]));
      console.log('✅ User management initialized with empty user list');
    } else {
      console.log('✅ User management loaded with', systemUsers.length, 'existing users');
    }
  }

  // Change user password
  changePassword(userId, newPassword) {
    let systemUsers = JSON.parse(localStorage.getItem('systemUsers')) || [];
    const userIndex = systemUsers.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
      throw new Error('المستخدم غير موجود');
    }
    
    // Update password and mark as changed
    systemUsers[userIndex].password = newPassword;
    systemUsers[userIndex].passwordChanged = true;
    systemUsers[userIndex].passwordChangedAt = new Date().toISOString();
    
    localStorage.setItem('systemUsers', JSON.stringify(systemUsers));
    
    // Update current session to remove password change requirement
    if (this.currentUser && this.currentUser.userId === userId) {
      this.currentUser.needsPasswordChange = false;
      sessionStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    }
    
    console.log('✅ Password changed successfully for user:', systemUsers[userIndex].name);
    return true;
  }

  // Logout function
  logout() {
    console.log('🚪 AuthManager logout called');
    
    // Set logout flag to prevent auth redirects
    sessionStorage.setItem('isLoggingOut', 'true');
    
    // Clear session data
    sessionStorage.removeItem('loginSession');
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('selectedDoctorId');
    sessionStorage.removeItem('currentDoctorFinancialView');
    sessionStorage.removeItem('financialViewMode');
    
    // Clear current user from auth manager
    this.currentUser = null;
    
    console.log('🚪 User logged out, redirecting...');
    
    // Short delay to prevent redirect loops, then redirect
    setTimeout(() => {
      sessionStorage.removeItem('isLoggingOut');
      window.location.href = 'login.html';
    }, 200);
  }
}

// Create global auth manager instance
window.authManager = new AuthManager();

// Auto-update activity on user interaction
document.addEventListener('click', () => {
  if (window.authManager && window.authManager.currentUser) {
    window.authManager.updateActivity();
  }
});

document.addEventListener('keypress', () => {
  if (window.authManager && window.authManager.currentUser) {
    window.authManager.updateActivity();
  }
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AuthManager;
}