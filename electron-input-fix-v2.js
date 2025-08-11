/**
 * Native Electron Input Focus Fix - Version 2
 * A completely different approach using native browser APIs
 * Based on deep research of Electron input focus issues
 */

(function() {
  'use strict';
  
  console.log('🔧 Initializing Native Electron Input Focus Fix v2...');
  
  // Global state
  let isInitialized = false;
  let activeInput = null;
  let focusRestoreTimeout = null;
  let monitoringInterval = null;
  let lastInputTime = Date.now();
  let focusAttempts = 0;
  let maxFocusAttempts = 30;
  
  // Native focus restoration function
  function restoreInputFocus() {
    if (!activeInput || !document.contains(activeInput)) {
      // Find any available input
      const inputs = document.querySelectorAll('input:not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled])');
      if (inputs.length > 0) {
        activeInput = inputs[0];
      } else {
        return false;
      }
    }
    
    if (activeInput && document.activeElement !== activeInput) {
      try {
        // Use native focus method
        activeInput.focus();
        
        // If that doesn't work, try clicking
        if (document.activeElement !== activeInput) {
          activeInput.click();
          activeInput.focus();
        }
        
        // If still doesn't work, try programmatic focus
        if (document.activeElement !== activeInput) {
          activeInput.dispatchEvent(new Event('focus', { bubbles: true }));
          activeInput.focus();
        }
        
        console.log('✅ Input focus restored to:', activeInput.id || activeInput.name || 'unnamed input');
        return true;
      } catch (error) {
        console.log('⚠️ Focus restoration failed:', error.message);
        return false;
      }
    }
    
    return false;
  }
  
  // Clear focus restore timeout
  function clearFocusRestoreTimeout() {
    if (focusRestoreTimeout) {
      clearTimeout(focusRestoreTimeout);
      focusRestoreTimeout = null;
    }
  }
  
  // Schedule focus restoration
  function scheduleFocusRestore() {
    clearFocusRestoreTimeout();
    focusRestoreTimeout = setTimeout(() => {
      if (!document.activeElement || 
          (document.activeElement.tagName !== 'INPUT' && 
           document.activeElement.tagName !== 'TEXTAREA' && 
           document.activeElement.tagName !== 'SELECT')) {
        restoreInputFocus();
      }
    }, 100);
  }
  
  // Force focus on input with multiple strategies
  function forceInputFocus(input) {
    if (!input) return false;
    
    try {
      // Strategy 1: Direct focus
      input.focus();
      
      // Strategy 2: Click then focus
      setTimeout(() => {
        input.click();
        input.focus();
      }, 10);
      
      // Strategy 3: Remove disabled/readonly and focus
      setTimeout(() => {
        input.disabled = false;
        input.readOnly = false;
        input.focus();
      }, 20);
      
      // Strategy 4: Force enable styles and focus
      setTimeout(() => {
        input.style.pointerEvents = 'auto';
        input.style.userSelect = 'text';
        input.style.webkitUserSelect = 'text';
        input.focus();
      }, 30);
      
      // Strategy 5: Blur and refocus
      setTimeout(() => {
        input.blur();
        setTimeout(() => input.focus(), 5);
      }, 40);
      
      // Strategy 6: Trigger focus event
      setTimeout(() => {
        input.dispatchEvent(new Event('focus', { bubbles: true }));
        input.focus();
      }, 50);
      
      // Strategy 7: Force tabindex and focus
      setTimeout(() => {
        input.tabIndex = 0;
        input.focus();
      }, 60);
      
      // Strategy 8: Use requestAnimationFrame
      setTimeout(() => {
        requestAnimationFrame(() => {
          input.focus();
        });
      }, 70);
      
      // Strategy 9: Force visibility and focus
      setTimeout(() => {
        input.style.display = 'block';
        input.style.visibility = 'visible';
        input.style.opacity = '1';
        input.focus();
      }, 80);
      
      // Strategy 10: Use setTimeout with 0 delay
      setTimeout(() => {
        setTimeout(() => input.focus(), 0);
      }, 90);
      
      console.log('✅ Force focus applied to:', input.id || input.name || 'unnamed input');
      return true;
    } catch (error) {
      console.log('⚠️ Force focus failed:', error.message);
      return false;
    }
  }
  
  // Monitor inputs for responsiveness
  function monitorInputs() {
    const inputs = document.querySelectorAll('input:not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled])');
    
    inputs.forEach(input => {
      // Check if active input is not responding
      if (input === document.activeElement) {
        const currentTime = Date.now();
        if (currentTime - lastInputTime > 2000) {
          console.log('⚠️ Active input appears to be blocked, attempting to restore...');
          forceInputFocus(input);
        }
      }
    });
  }
  
  // Initialize the fix
  function initialize() {
    if (isInitialized) return;
    
    console.log('🚀 Initializing native input focus fix...');
    
    // Set up event listeners
    document.addEventListener('focusin', function(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        activeInput = e.target;
        clearFocusRestoreTimeout();
        lastInputTime = Date.now();
        focusAttempts = 0;
        console.log('📝 Input focused:', activeInput.id || activeInput.name || 'unnamed input');
      }
    });
    
    document.addEventListener('focusout', function(e) {
      if (e.target === activeInput) {
        console.log('📝 Input lost focus:', activeInput.id || activeInput.name || 'unnamed input');
        scheduleFocusRestore();
      }
    });
    
    window.addEventListener('focus', function() {
      console.log('🪟 Window gained focus');
      clearFocusRestoreTimeout();
      setTimeout(() => {
        if (!document.activeElement || 
            (document.activeElement.tagName !== 'INPUT' && 
             document.activeElement.tagName !== 'TEXTAREA' && 
             document.activeElement.tagName !== 'SELECT')) {
          restoreInputFocus();
        }
      }, 100);
    });
    
    document.addEventListener('visibilitychange', function() {
      if (!document.hidden) {
        console.log('👁️ Page became visible');
        clearFocusRestoreTimeout();
        setTimeout(restoreInputFocus, 150);
      }
    });
    
    document.addEventListener('keydown', function(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        lastInputTime = Date.now();
        focusAttempts = 0;
        clearFocusRestoreTimeout();
      }
    }, true);
    
    document.addEventListener('click', function(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        if (document.activeElement !== e.target) {
          forceInputFocus(e.target);
        }
      }
    });
    
    document.addEventListener('input', function(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        lastInputTime = Date.now();
        focusAttempts = 0;
      }
    });
    
    document.addEventListener('paste', function(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        lastInputTime = Date.now();
        focusAttempts = 0;
      }
    });
    
    // Start monitoring
    monitoringInterval = setInterval(monitorInputs, 500);
    
    // Set up periodic focus checks
    setInterval(() => {
      if (!document.activeElement || 
          (document.activeElement.tagName !== 'INPUT' && 
           document.activeElement.tagName !== 'TEXTAREA' && 
           document.activeElement.tagName !== 'SELECT')) {
        restoreInputFocus();
      }
    }, 3000);
    
    // Initial focus check
    setTimeout(() => {
      if (!document.activeElement || 
          (document.activeElement.tagName !== 'INPUT' && 
           document.activeElement.tagName !== 'TEXTAREA' && 
           document.activeElement.tagName !== 'SELECT')) {
        restoreInputFocus();
      }
    }, 1000);
    
    isInitialized = true;
    console.log('✅ Native input focus fix initialized');
  }
  
  // Public API
  window.nativeInputFix = {
    restoreFocus: restoreInputFocus,
    forceFocus: forceInputFocus,
    initialize: initialize,
    checkStatus: function() {
      console.log('📊 Native Input Fix Status:');
      console.log('- Is Initialized:', isInitialized);
      console.log('- Active Input:', activeInput ? (activeInput.id || activeInput.name || 'unnamed') : 'None');
      console.log('- Document Active Element:', document.activeElement ? document.activeElement.tagName : 'None');
      console.log('- Last Input Time:', new Date(lastInputTime).toLocaleTimeString());
      console.log('- Focus Attempts:', focusAttempts);
      console.log('- Monitoring Active:', monitoringInterval !== null);
    },
    forceFixAll: function() {
      console.log('🔧 Force fixing all inputs...');
      const inputs = document.querySelectorAll('input:not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled])');
      inputs.forEach(input => {
        forceInputFocus(input);
      });
    }
  };
  
  // Auto-initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }
  
  // Also initialize on window load
  window.addEventListener('load', initialize);
  
  console.log('✅ Native Electron Input Focus Fix v2 loaded');
})(); 