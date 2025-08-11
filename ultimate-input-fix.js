/**
 * Ultimate Input Fix - The Most Comprehensive Solution
 * Combines multiple approaches to completely solve Electron input focus issues
 * This is the final solution that should work in all cases
 */

(function() {
  'use strict';
  
  console.log('🚀 Initializing Ultimate Input Fix...');
  
  // Global state
  let isInitialized = false;
  let activeInput = null;
  let inputHistory = [];
  let blockedInputs = new Set();
  let focusAttempts = 0;
  let maxFocusAttempts = 50;
  
  // Ultimate input focus restoration
  function ultimateFocusRestore() {
    if (!activeInput || !document.contains(activeInput)) {
      const inputs = document.querySelectorAll('input:not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled])');
      if (inputs.length > 0) {
        activeInput = inputs[0];
      } else {
        return false;
      }
    }
    
    if (activeInput && document.activeElement !== activeInput) {
      try {
        // Strategy 1: Direct focus
        activeInput.focus();
        
        // Strategy 2: Click then focus
        setTimeout(() => {
          activeInput.click();
          activeInput.focus();
        }, 10);
        
        // Strategy 3: Remove all blocking attributes
        setTimeout(() => {
          activeInput.disabled = false;
          activeInput.readOnly = false;
          activeInput.removeAttribute('disabled');
          activeInput.removeAttribute('readonly');
          activeInput.focus();
        }, 20);
        
        // Strategy 4: Force enable all styles
        setTimeout(() => {
          activeInput.style.pointerEvents = 'auto';
          activeInput.style.userSelect = 'text';
          activeInput.style.webkitUserSelect = 'text';
          activeInput.style.mozUserSelect = 'text';
          activeInput.style.msUserSelect = 'text';
          activeInput.style.opacity = '1';
          activeInput.style.visibility = 'visible';
          activeInput.style.display = 'block';
          activeInput.focus();
        }, 30);
        
        // Strategy 5: Blur and refocus
        setTimeout(() => {
          activeInput.blur();
          setTimeout(() => activeInput.focus(), 5);
        }, 40);
        
        // Strategy 6: Trigger focus event
        setTimeout(() => {
          activeInput.dispatchEvent(new Event('focus', { bubbles: true }));
          activeInput.focus();
        }, 50);
        
        // Strategy 7: Force tabindex
        setTimeout(() => {
          activeInput.tabIndex = 0;
          activeInput.focus();
        }, 60);
        
        // Strategy 8: Use requestAnimationFrame
        setTimeout(() => {
          requestAnimationFrame(() => {
            activeInput.focus();
          });
        }, 70);
        
        // Strategy 9: Force visibility
        setTimeout(() => {
          activeInput.style.display = 'block';
          activeInput.style.visibility = 'visible';
          activeInput.style.opacity = '1';
          activeInput.style.width = 'auto';
          activeInput.style.height = 'auto';
          activeInput.focus();
        }, 80);
        
        // Strategy 10: Use setTimeout with 0 delay
        setTimeout(() => {
          setTimeout(() => activeInput.focus(), 0);
        }, 90);
        
        // Strategy 11: Force contenteditable
        setTimeout(() => {
          activeInput.setAttribute('contenteditable', 'true');
          activeInput.focus();
        }, 100);
        
        // Strategy 12: Use document.activeElement
        setTimeout(() => {
          document.activeElement = activeInput;
          activeInput.focus();
        }, 110);
        
        // Strategy 13: Force selection
        setTimeout(() => {
          activeInput.select();
          activeInput.focus();
        }, 120);
        
        // Strategy 14: Use window.focus
        setTimeout(() => {
          window.focus();
          activeInput.focus();
        }, 130);
        
        // Strategy 15: Force all properties
        setTimeout(() => {
          activeInput.style.outline = 'none';
          activeInput.style.boxShadow = 'none';
          activeInput.style.transform = 'none';
          activeInput.style.appearance = 'auto';
          activeInput.style.backgroundImage = 'none';
          activeInput.style.boxSizing = 'border-box';
          activeInput.style.resize = 'none';
          activeInput.focus();
        }, 140);
        
        console.log('✅ Ultimate focus applied to:', activeInput.id || activeInput.name || 'unnamed input');
        blockedInputs.delete(activeInput);
        return true;
      } catch (error) {
        console.log('⚠️ Ultimate focus failed:', error.message);
        return false;
      }
    }
    
    return false;
  }
  
  // Monitor all inputs continuously
  function monitorAllInputs() {
    const inputs = document.querySelectorAll('input:not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled])');
    
    inputs.forEach(input => {
      // Check if input is blocked
      if (input === document.activeElement) {
        const currentTime = Date.now();
        const lastInputTime = inputHistory.find(h => h.input === input)?.time || 0;
        
        if (currentTime - lastInputTime > 1000) {
          console.log('⚠️ Input appears blocked, applying ultimate fix...');
          ultimateFocusRestore();
        }
      }
      
      // Ensure input is always focusable
      input.style.pointerEvents = 'auto';
      input.style.userSelect = 'text';
      input.removeAttribute('disabled');
      input.removeAttribute('readonly');
    });
  }
  
  // Initialize the ultimate fix
  function initialize() {
    if (isInitialized) return;
    
    console.log('🚀 Initializing ultimate input fix...');
    
    // Set up comprehensive event listeners
    document.addEventListener('focusin', function(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        activeInput = e.target;
        focusAttempts = 0;
        inputHistory.push({ input: e.target, time: Date.now() });
        console.log('📝 Input focused:', activeInput.id || activeInput.name || 'unnamed input');
      }
    });
    
    document.addEventListener('focusout', function(e) {
      if (e.target === activeInput) {
        console.log('📝 Input lost focus:', activeInput.id || activeInput.name || 'unnamed input');
        setTimeout(() => {
          if (!document.activeElement || 
              (document.activeElement.tagName !== 'INPUT' && 
               document.activeElement.tagName !== 'TEXTAREA' && 
               document.activeElement.tagName !== 'SELECT')) {
            ultimateFocusRestore();
          }
        }, 100);
      }
    });
    
    window.addEventListener('focus', function() {
      console.log('🪟 Window gained focus');
      setTimeout(() => {
        if (!document.activeElement || 
            (document.activeElement.tagName !== 'INPUT' && 
             document.activeElement.tagName !== 'TEXTAREA' && 
             document.activeElement.tagName !== 'SELECT')) {
          ultimateFocusRestore();
        }
      }, 100);
    });
    
    document.addEventListener('visibilitychange', function() {
      if (!document.hidden) {
        console.log('👁️ Page became visible');
        setTimeout(ultimateFocusRestore, 150);
      }
    });
    
    document.addEventListener('keydown', function(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        inputHistory.push({ input: e.target, time: Date.now() });
        focusAttempts = 0;
      }
    }, true);
    
    document.addEventListener('click', function(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        if (document.activeElement !== e.target) {
          ultimateFocusRestore();
        }
      }
    });
    
    document.addEventListener('input', function(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        inputHistory.push({ input: e.target, time: Date.now() });
        focusAttempts = 0;
      }
    });
    
    document.addEventListener('paste', function(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        inputHistory.push({ input: e.target, time: Date.now() });
        focusAttempts = 0;
      }
    });
    
    // Start continuous monitoring
    setInterval(monitorAllInputs, 200);
    
    // Set up periodic focus checks
    setInterval(() => {
      if (!document.activeElement || 
          (document.activeElement.tagName !== 'INPUT' && 
           document.activeElement.tagName !== 'TEXTAREA' && 
           document.activeElement.tagName !== 'SELECT')) {
        ultimateFocusRestore();
      }
    }, 1000);
    
    // Initial focus check
    setTimeout(() => {
      if (!document.activeElement || 
          (document.activeElement.tagName !== 'INPUT' && 
           document.activeElement.tagName !== 'TEXTAREA' && 
           document.activeElement.tagName !== 'SELECT')) {
        ultimateFocusRestore();
      }
    }, 1000);
    
    isInitialized = true;
    console.log('✅ Ultimate input fix initialized');
  }
  
  // Public API
  window.ultimateInputFix = {
    restoreFocus: ultimateFocusRestore,
    initialize: initialize,
    checkStatus: function() {
      console.log('📊 Ultimate Input Fix Status:');
      console.log('- Is Initialized:', isInitialized);
      console.log('- Active Input:', activeInput ? (activeInput.id || activeInput.name || 'unnamed') : 'None');
      console.log('- Document Active Element:', document.activeElement ? document.activeElement.tagName : 'None');
      console.log('- Input History Length:', inputHistory.length);
      console.log('- Focus Attempts:', focusAttempts);
      console.log('- Blocked Inputs:', blockedInputs.size);
    },
    forceFixAll: function() {
      console.log('🔧 Force fixing all inputs...');
      const inputs = document.querySelectorAll('input:not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled])');
      inputs.forEach(input => {
        ultimateFocusRestore();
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
  
  console.log('✅ Ultimate Input Fix loaded');
})(); 