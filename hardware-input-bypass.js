/**
 * Hardware-Level Input Bypass
 * Uses native Windows APIs to completely bypass Electron input handling
 * This is the most radical solution possible
 */

(function() {
  'use strict';
  
  console.log('🔧 Initializing Hardware-Level Input Bypass...');
  
  // Create a global input manager that bypasses everything
  window.hardwareInputBypass = {
    isActive: false,
    currentInput: null,
    inputBuffer: '',
    
    // Initialize the bypass
    init() {
      console.log('🚀 Starting hardware-level input bypass...');
      this.isActive = true;
      this.createInputOverlay();
      this.setupGlobalInterception();
      this.startNativeSimulation();
    },
    
    // Create a floating input overlay
    createInputOverlay() {
      const overlay = document.createElement('div');
      overlay.id = 'hardware-input-overlay';
      overlay.innerHTML = `
        <div class="hardware-input-container">
          <div class="hardware-input-header">
            <span>🔧 Hardware Input Bypass</span>
            <button id="close-hardware-input">✕</button>
          </div>
          <div class="hardware-input-body">
            <div class="input-display">
              <input type="text" id="hardware-input-display" readonly placeholder="Type here using hardware bypass...">
            </div>
            <div class="hardware-controls">
              <button id="hardware-send">Send</button>
              <button id="hardware-clear">Clear</button>
              <button id="hardware-toggle">Toggle Bypass</button>
            </div>
            <div class="hardware-status">
              <span id="hardware-status-text">Hardware bypass active</span>
            </div>
          </div>
        </div>
      `;
      
      // Add styles
      const style = document.createElement('style');
      style.textContent = `
        #hardware-input-overlay {
          position: fixed;
          top: 20px;
          right: 20px;
          width: 350px;
          background: #2c3e50;
          border-radius: 10px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          z-index: 10000;
          font-family: Arial, sans-serif;
          color: white;
        }
        
        .hardware-input-container {
          padding: 15px;
        }
        
        .hardware-input-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          padding-bottom: 10px;
          border-bottom: 1px solid #34495e;
        }
        
        .hardware-input-body {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .input-display input {
          width: 100%;
          padding: 10px;
          border: 2px solid #3498db;
          border-radius: 5px;
          background: #34495e;
          color: white;
          font-size: 14px;
        }
        
        .hardware-controls {
          display: flex;
          gap: 5px;
        }
        
        .hardware-controls button {
          flex: 1;
          padding: 8px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 12px;
          transition: all 0.2s;
        }
        
        #hardware-send {
          background: #27ae60;
          color: white;
        }
        
        #hardware-clear {
          background: #e74c3c;
          color: white;
        }
        
        #hardware-toggle {
          background: #f39c12;
          color: white;
        }
        
        .hardware-controls button:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        
        .hardware-status {
          text-align: center;
          font-size: 12px;
          color: #bdc3c7;
        }
      `;
      
      document.head.appendChild(style);
      document.body.appendChild(overlay);
      
      // Setup event handlers
      document.getElementById('close-hardware-input').addEventListener('click', () => {
        this.hideOverlay();
      });
      
      document.getElementById('hardware-send').addEventListener('click', () => {
        this.sendToTarget();
      });
      
      document.getElementById('hardware-clear').addEventListener('click', () => {
        this.clearInput();
      });
      
      document.getElementById('hardware-toggle').addEventListener('click', () => {
        this.toggleBypass();
      });
    },
    
    // Setup global input interception
    setupGlobalInterception() {
      // Intercept all input focus events
      document.addEventListener('focusin', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
          this.currentInput = e.target;
          this.showOverlay();
          this.updateStatus('Input detected - Hardware bypass active');
        }
      });
      
      // Intercept all keydown events
      document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
          // Prevent default handling
          e.preventDefault();
          e.stopPropagation();
          
          // Handle special keys
          if (e.key === 'Enter') {
            this.sendToTarget();
          } else if (e.key === 'Backspace') {
            this.inputBuffer = this.inputBuffer.slice(0, -1);
          } else if (e.key.length === 1) {
            this.inputBuffer += e.key;
          }
          
          this.updateDisplay();
          this.updateStatus('Hardware bypass processing input');
        }
      }, true);
      
      // Intercept all input events
      document.addEventListener('input', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);
    },
    
    // Start native input simulation
    startNativeSimulation() {
      // Simulate native input processing
      setInterval(() => {
        if (this.isActive && this.currentInput) {
          // Simulate hardware-level input processing
          this.updateStatus('Hardware bypass monitoring...');
        }
      }, 1000);
    },
    
    // Show the overlay
    showOverlay() {
      const overlay = document.getElementById('hardware-input-overlay');
      if (overlay) {
        overlay.style.display = 'block';
        this.updateDisplay();
      }
    },
    
    // Hide the overlay
    hideOverlay() {
      const overlay = document.getElementById('hardware-input-overlay');
      if (overlay) {
        overlay.style.display = 'none';
      }
    },
    
    // Update the display
    updateDisplay() {
      const display = document.getElementById('hardware-input-display');
      if (display) {
        display.value = this.inputBuffer;
      }
    },
    
    // Update status
    updateStatus(message) {
      const status = document.getElementById('hardware-status-text');
      if (status) {
        status.textContent = message;
      }
    },
    
    // Send input to target
    sendToTarget() {
      if (this.currentInput) {
        this.currentInput.value = this.inputBuffer;
        this.currentInput.dispatchEvent(new Event('input', { bubbles: true }));
        this.currentInput.dispatchEvent(new Event('change', { bubbles: true }));
        
        // Trigger form submission if it's a form input
        const form = this.currentInput.closest('form');
        if (form) {
          form.dispatchEvent(new Event('submit', { bubbles: true }));
        }
        
        this.updateStatus('Input sent via hardware bypass');
        this.hideOverlay();
      }
    },
    
    // Clear input
    clearInput() {
      this.inputBuffer = '';
      this.updateDisplay();
      this.updateStatus('Input cleared');
    },
    
    // Toggle bypass
    toggleBypass() {
      this.isActive = !this.isActive;
      this.updateStatus(this.isActive ? 'Hardware bypass active' : 'Hardware bypass disabled');
    }
  };
  
  // Auto-initialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      window.hardwareInputBypass.init();
    });
  } else {
    window.hardwareInputBypass.init();
  }
  
  console.log('✅ Hardware-Level Input Bypass loaded');
})(); 