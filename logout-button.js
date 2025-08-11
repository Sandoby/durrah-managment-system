// Universal Logout Button Implementation
function createLogoutButton() {
  // Check if logout button already exists
  if (document.getElementById('universal-logout-btn')) {
    return;
  }

  // Create logout button
  const logoutBtn = document.createElement('button');
  logoutBtn.id = 'universal-logout-btn';
  logoutBtn.className = 'logout-btn';
  logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> تسجيل الخروج';
  
  // Add click event
  logoutBtn.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    if (confirm('هل تريد تسجيل الخروج؟')) {
      performLogout();
    }
  });
  
  // Add to page
  document.body.appendChild(logoutBtn);
  
  console.log('✅ Logout button added');
}

function performLogout() {
  try {
    console.log('🚪 Starting logout process...');
    
    // Add logout flag to prevent auth redirects
    sessionStorage.setItem('isLoggingOut', 'true');
    
    // Clear all session data
    sessionStorage.removeItem('loginSession');
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('selectedDoctorId');
    sessionStorage.removeItem('currentDoctorFinancialView');
    sessionStorage.removeItem('financialViewMode');
    
    // Clear auth manager current user if available
    if (window.authManager && window.authManager.currentUser) {
      window.authManager.currentUser = null;
    }
    
    // Use auth manager if available
    if (window.authManager && typeof window.authManager.logout === 'function') {
      window.authManager.logout();
    } else {
      // Fallback: direct redirect
      setTimeout(() => {
        sessionStorage.removeItem('isLoggingOut');
        window.location.href = 'login.html';
      }, 100);
    }
  } catch (error) {
    console.error('❌ Logout error:', error);
    // Force redirect even if there's an error
    sessionStorage.removeItem('isLoggingOut');
    window.location.href = 'login.html';
  }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  // Only add logout button if this is NOT the login page
  const isLoginPage = window.location.pathname.includes('login.html') || 
                     document.title.includes('تسجيل الدخول') ||
                     document.querySelector('#loginForm') !== null;
  
  if (!isLoginPage) {
    // Small delay to ensure page is fully loaded
    setTimeout(createLogoutButton, 500);
  }
});

// Also try to add on page visibility change (for single-page apps)
document.addEventListener('visibilitychange', function() {
  if (!document.hidden) {
    const isLoginPage = window.location.pathname.includes('login.html') || 
                       document.title.includes('تسجيل الدخول') ||
                       document.querySelector('#loginForm') !== null;
    
    if (!isLoginPage && !document.getElementById('universal-logout-btn')) {
      setTimeout(createLogoutButton, 200);
    }
  }
});