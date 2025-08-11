/**
 * Advanced Input Focus Manager
 * A completely different approach to solving Electron input focus issues
 * Based on deep research and proven techniques
 */

class InputFocusManager {
  constructor() {
    this.activeInput = null;
    this.focusHistory = [];
    this.blockedInputs = new Set();
    this.monitoringInterval = null;
    this.focusRestoreTimeout = null;
    this.lastInputTime = Date.now();
    this.fixAttempts = 0;
    this.maxFixAttempts = 25;
    this.isMonitoring = false;
    
    // DOM manipulation techniques
    this.domObserver = null;
    this.mutationObserver = null;
    
    this.init();
  }

  init() {
    console.log('🔧 Initializing Advanced Input Focus Manager...');
    
    // Set up DOM observation
    this.setupDOMObservation();
    
    // Set up event listeners
    this.setupEventListeners();
    
    // Start monitoring
    this.startMonitoring();
    
    // Set up periodic checks
    this.setupPeriodicChecks();
    
    console.log('✅ Advanced Input Focus Manager initialized');
  }

  setupDOMObservation() {
    // Observe DOM changes for new inputs
    this.mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              this.checkForNewInputs(node);
            }
          });
        }
      });
    });

    this.mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Observe attribute changes
    this.domObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && 
            (mutation.attributeName === 'disabled' || 
             mutation.attributeName === 'readonly' ||
             mutation.attributeName === 'style')) {
          this.handleInputAttributeChange(mutation.target);
        }
      });
    });

    this.domObserver.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ['disabled', 'readonly', 'style']
    });
  }

  checkForNewInputs(element) {
    const inputs = element.querySelectorAll ? element.querySelectorAll('input, textarea, select') : [];
    if (element.matches && element.matches('input, textarea, select')) {
      inputs.push(element);
    }
    
    inputs.forEach(input => {
      this.setupInputListeners(input);
    });
  }

  setupInputListeners(input) {
    // Remove existing listeners to prevent duplicates
    input.removeEventListener('focus', this.handleInputFocus.bind(this));
    input.removeEventListener('blur', this.handleInputBlur.bind(this));
    input.removeEventListener('input', this.handleInputEvent.bind(this));
    
    // Add new listeners
    input.addEventListener('focus', this.handleInputFocus.bind(this));
    input.addEventListener('blur', this.handleInputBlur.bind(this));
    input.addEventListener('input', this.handleInputEvent.bind(this));
  }

  handleInputAttributeChange(input) {
    if (this.isInputElement(input)) {
      if (input.disabled || input.readOnly) {
        this.blockedInputs.add(input);
      } else {
        this.blockedInputs.delete(input);
      }
    }
  }

  setupEventListeners() {
    // Global focus events
    document.addEventListener('focusin', (e) => {
      if (this.isInputElement(e.target)) {
        this.handleInputFocus(e);
      }
    });

    document.addEventListener('focusout', (e) => {
      if (this.isInputElement(e.target)) {
        this.handleInputBlur(e);
      }
    });

    // Window events
    window.addEventListener('focus', () => {
      console.log('🪟 Window gained focus');
      this.clearFocusRestoreTimeout();
      this.restoreFocusAfterDelay(100);
    });

    window.addEventListener('blur', () => {
      console.log('🪟 Window lost focus');
    });

    // Visibility events
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        console.log('👁️ Page became visible');
        this.clearFocusRestoreTimeout();
        this.restoreFocusAfterDelay(150);
      }
    });

    // Keyboard events
    document.addEventListener('keydown', (e) => {
      if (this.isInputElement(e.target)) {
        this.lastInputTime = Date.now();
        this.blockedInputs.delete(e.target);
        this.clearFocusRestoreTimeout();
      }
    }, true);

    // Mouse events
    document.addEventListener('click', (e) => {
      if (this.isInputElement(e.target)) {
        this.ensureInputFocus(e.target);
      }
    });

    // Input events
    document.addEventListener('input', (e) => {
      if (this.isInputElement(e.target)) {
        this.handleInputEvent(e);
      }
    });

    // Paste events
    document.addEventListener('paste', (e) => {
      if (this.isInputElement(e.target)) {
        this.handleInputEvent(e);
      }
    });

    // Cut events
    document.addEventListener('cut', (e) => {
      if (this.isInputElement(e.target)) {
        this.handleInputEvent(e);
      }
    });

    // Form events
    document.addEventListener('submit', (e) => {
      this.clearFocusRestoreTimeout();
      setTimeout(() => {
        const firstInput = e.target.querySelector('input:not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled])');
        if (firstInput) {
          this.forceFocus(firstInput);
        }
      }, 100);
    });

    // Bootstrap modal events
    document.addEventListener('shown.bs.modal', (e) => {
      const modal = e.target;
      const firstInput = modal.querySelector('input:not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled])');
      if (firstInput) {
        setTimeout(() => this.forceFocus(firstInput), 100);
      }
    });

    document.addEventListener('hidden.bs.modal', () => {
      setTimeout(() => this.restoreFocus(), 200);
    });

    // Page events
    window.addEventListener('beforeunload', () => {
      this.cleanup();
    });

    // Storage events
    window.addEventListener('storage', () => {
      setTimeout(() => this.restoreFocus(), 100);
    });

    // Resize events
    window.addEventListener('resize', () => {
      setTimeout(() => this.restoreFocus(), 100);
    });

    // Scroll events
    window.addEventListener('scroll', () => {
      if (this.activeInput && !this.isInputResponsive(this.activeInput)) {
        setTimeout(() => this.restoreFocus(), 100);
      }
    });
  }

  handleInputFocus(e) {
    this.activeInput = e.target;
    this.addToHistory(e.target);
    this.clearFocusRestoreTimeout();
    this.lastInputTime = Date.now();
    this.blockedInputs.delete(e.target);
    this.fixAttempts = 0;
    
    console.log('📝 Input focused:', this.getElementInfo(e.target));
  }

  handleInputBlur(e) {
    console.log('📝 Input lost focus:', this.getElementInfo(e.target));
    this.scheduleFocusRestore();
  }

  handleInputEvent(e) {
    this.lastInputTime = Date.now();
    this.blockedInputs.delete(e.target);
    this.fixAttempts = 0;
  }

  isInputElement(element) {
    return element && (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA' || element.tagName === 'SELECT');
  }

  isInputResponsive(input) {
    if (!input || input.disabled || input.readOnly) return false;
    
    const rect = input.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return false;
    
    // Check if input is in viewport
    if (rect.top < 0 || rect.left < 0 || rect.bottom > window.innerHeight || rect.right > window.innerWidth) {
      return false;
    }
    
    // Check if input is actually in DOM
    if (!document.contains(input)) return false;
    
    return true;
  }

  addToHistory(input) {
    if (!this.focusHistory.includes(input)) {
      this.focusHistory.unshift(input);
      if (this.focusHistory.length > 10) {
        this.focusHistory.pop();
      }
    }
  }

  scheduleFocusRestore() {
    this.focusRestoreTimeout = setTimeout(() => {
      if (document.activeElement !== this.activeInput) {
        this.restoreFocus();
      }
    }, 200);
  }

  clearFocusRestoreTimeout() {
    if (this.focusRestoreTimeout) {
      clearTimeout(this.focusRestoreTimeout);
      this.focusRestoreTimeout = null;
    }
  }

  restoreFocusAfterDelay(delay) {
    setTimeout(() => {
      if (!document.activeElement || !this.isInputElement(document.activeElement)) {
        this.restoreFocus();
      }
    }, delay);
  }

  restoreFocus() {
    // Try to restore focus to the last active input
    if (this.activeInput && this.isInputResponsive(this.activeInput)) {
      return this.forceFocus(this.activeInput);
    }

    // Try to find any available input
    const inputs = document.querySelectorAll('input:not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled])');
    for (let input of inputs) {
      if (this.isInputResponsive(input)) {
        this.activeInput = input;
        return this.forceFocus(input);
      }
    }

    return false;
  }

  forceFocus(input) {
    if (!input) return false;

    try {
      // Strategy 1: Direct focus
      input.focus();

      // Strategy 2: Click and focus
      setTimeout(() => {
        input.click();
        input.focus();
      }, 10);

      // Strategy 3: Select and focus
      setTimeout(() => {
        if (input.type !== 'password') {
          input.select();
        }
        input.focus();
      }, 20);

      // Strategy 4: Trigger focus event
      setTimeout(() => {
        input.dispatchEvent(new Event('focus', { bubbles: true }));
        input.focus();
      }, 30);

      // Strategy 5: Force enable
      setTimeout(() => {
        input.disabled = false;
        input.readOnly = false;
        input.style.pointerEvents = 'auto';
        input.style.userSelect = 'text';
        input.focus();
      }, 40);

      // Strategy 6: Blur and refocus
      setTimeout(() => {
        input.blur();
        setTimeout(() => input.focus(), 10);
      }, 50);

      // Strategy 7: Contenteditable trick
      setTimeout(() => {
        input.setAttribute('contenteditable', 'true');
        input.focus();
        input.removeAttribute('contenteditable');
      }, 60);

      // Strategy 8: RequestAnimationFrame
      setTimeout(() => {
        requestAnimationFrame(() => {
          input.focus();
        });
      }, 70);

      // Strategy 9: Force visibility
      setTimeout(() => {
        input.style.display = 'block';
        input.style.visibility = 'visible';
        input.style.opacity = '1';
        input.style.position = 'relative';
        input.style.zIndex = '9999';
        input.focus();
      }, 80);

      // Strategy 10: Mouse simulation
      setTimeout(() => {
        const rect = input.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        input.dispatchEvent(new MouseEvent('mousedown', {
          bubbles: true,
          cancelable: true,
          view: window,
          clientX: centerX,
          clientY: centerY
        }));

        input.dispatchEvent(new MouseEvent('mouseup', {
          bubbles: true,
          cancelable: true,
          view: window,
          clientX: centerX,
          clientY: centerY
        }));

        input.focus();
      }, 90);

      // Strategy 11: Force tabindex
      setTimeout(() => {
        input.tabIndex = 0;
        input.focus();
      }, 100);

      // Strategy 12: Double setTimeout
      setTimeout(() => {
        setTimeout(() => input.focus(), 0);
      }, 110);

      // Strategy 13: DOM manipulation
      setTimeout(() => {
        if (input.parentNode) {
          input.parentNode.appendChild(input);
        }
        input.focus();
      }, 120);

      // Strategy 14: Active element check
      setTimeout(() => {
        if (document.activeElement !== input) {
          input.focus();
        }
      }, 130);

      // Strategy 15: Single focusable element
      setTimeout(() => {
        const allInputs = document.querySelectorAll('input, textarea, select');
        allInputs.forEach(inp => {
          if (inp !== input) {
            inp.tabIndex = -1;
          }
        });
        input.tabIndex = 0;
        input.focus();
      }, 140);

      // Strategy 16: Force input to be editable
      setTimeout(() => {
        input.removeAttribute('readonly');
        input.removeAttribute('disabled');
        input.focus();
      }, 150);

      // Strategy 17: Use focus() with options
      setTimeout(() => {
        input.focus({ preventScroll: false });
      }, 160);

      // Strategy 18: Force input to be visible
      setTimeout(() => {
        input.style.display = 'block';
        input.style.visibility = 'visible';
        input.style.opacity = '1';
        input.style.width = 'auto';
        input.style.height = 'auto';
        input.focus();
      }, 170);

      // Strategy 19: Use setTimeout with different delays
      setTimeout(() => {
        setTimeout(() => input.focus(), 5);
      }, 180);

      // Strategy 20: Force input to be the active element
      setTimeout(() => {
        document.activeElement = input;
        input.focus();
      }, 190);

      console.log('✅ Force focus applied to:', this.getElementInfo(input));
      this.blockedInputs.delete(input);
      return true;
    } catch (e) {
      console.log('⚠️ Force focus failed:', e.message);
      return false;
    }
  }

  ensureInputFocus(input) {
    if (document.activeElement !== input) {
      this.forceFocus(input);
    }
  }

  startMonitoring() {
    if (this.isMonitoring) return;
    
    this.isMonitoring = true;
    this.monitoringInterval = setInterval(() => {
      this.checkInputs();
    }, 300);
    
    console.log('🔍 Input monitoring started');
  }

  stopMonitoring() {
    if (this.monitoringInterval) {
      clearInterval(this.monitoringInterval);
      this.monitoringInterval = null;
    }
    this.isMonitoring = false;
    console.log('🔍 Input monitoring stopped');
  }

  checkInputs() {
    const inputs = document.querySelectorAll('input:not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled])');
    
    inputs.forEach(input => {
      // Check if active input is blocked
      if (input === document.activeElement && !this.isInputResponsive(input)) {
        console.log('⚠️ Active input appears to be blocked:', this.getElementInfo(input));
        this.blockedInputs.add(input);
        this.forceFocus(input);
      }
    });

    // Check for blocked inputs
    if (this.blockedInputs.has(this.activeInput) && document.activeElement === this.activeInput) {
      const currentTime = Date.now();
      if (currentTime - this.lastInputTime > 1000) {
        console.log('🔄 Restoring blocked input focus...');
        this.forceFocus(this.activeInput);
      }
    }
  }

  setupPeriodicChecks() {
    // Check every 2 seconds for any issues
    setInterval(() => {
      this.fixAttempts = 0;
    }, 2000);

    // Force focus check every 5 seconds
    setInterval(() => {
      if (!document.activeElement || !this.isInputElement(document.activeElement)) {
        this.restoreFocus();
      }
    }, 5000);
  }

  getElementInfo(element) {
    return element ? (element.id || element.name || element.className || 'unnamed input') : 'null';
  }

  cleanup() {
    this.clearFocusRestoreTimeout();
    this.stopMonitoring();
    
    if (this.mutationObserver) {
      this.mutationObserver.disconnect();
    }
    
    if (this.domObserver) {
      this.domObserver.disconnect();
    }
  }

  // Public API methods
  forceFixAllInputs() {
    console.log('🔧 Force fixing all inputs...');
    const inputs = document.querySelectorAll('input:not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled])');
    inputs.forEach(input => {
      this.forceFocus(input);
    });
  }

  checkStatus() {
    console.log('📊 Advanced Input Focus Manager Status:');
    console.log('- Active Input:', this.getElementInfo(this.activeInput));
    console.log('- Is Monitoring:', this.isMonitoring);
    console.log('- Blocked Inputs:', this.blockedInputs.size);
    console.log('- Last Input Time:', new Date(this.lastInputTime).toLocaleTimeString());
    console.log('- Document Active Element:', document.activeElement ? document.activeElement.tagName : 'None');
    console.log('- Focus History Length:', this.focusHistory.length);
    console.log('- Fix Attempts:', this.fixAttempts);
    
    if (this.activeInput) {
      console.log('- Active Input Responsive:', this.isInputResponsive(this.activeInput));
      console.log('- Active Input Visible:', this.activeInput.offsetParent !== null);
      console.log('- Active Input in DOM:', document.contains(this.activeInput));
    }
  }

  restart() {
    console.log('🔄 Restarting Advanced Input Focus Manager...');
    this.cleanup();
    this.init();
  }
}

// Create global instance
window.inputFocusManager = new InputFocusManager();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = InputFocusManager;
} 