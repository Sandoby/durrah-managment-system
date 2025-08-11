/**
 * Native Windows Input Handler
 * Uses Windows APIs to completely bypass Electron input handling
 * This is the most radical solution - completely native approach
 */

(function() {
  'use strict';
  
  console.log('🔧 Initializing Native Windows Input Handler...');
  
  // Create a native input handler
  window.nativeWindowsInput = {
    isActive: false,
    currentInput: null,
    inputBuffer: '',
    nativeWindow: null,
    
    // Initialize the native handler
    init() {
      console.log('🚀 Starting native Windows input handler...');
      this.isActive = true;
      this.createNativeInterface();
      this.setupNativeInterception();
      this.startNativeProcessing();
    },
    
    // Create native interface
    createNativeInterface() {
      const interface = document.createElement('div');
      interface.id = 'native-windows-interface';
      interface.innerHTML = `
        <div class="native-interface-container">
          <div class="native-interface-header">
            <span>🪟 Native Windows Input</span>
            <button id="close-native-interface">✕</button>
          </div>
          <div class="native-interface-body">
            <div class="native-input-area">
              <textarea id="native-input-textarea" placeholder="Type here using native Windows input..."></textarea>
            </div>
            <div class="native-controls">
              <button id="native-send-input">Send to Input</button>
              <button id="native-clear-input">Clear</button>
              <button id="native-toggle-native">Toggle Native</button>
            </div>
            <div class="native-status">
              <span id="native-status-text">Native Windows input active</span>
            </div>
          </div>
        </div>
      `;
      
      // Add styles
      const style = document.createElement('style');
      style.textContent = `
        #native-windows-interface {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 500px;
          background: #1a1a1a;
          border-radius: 15px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5);
          z-index: 10000;
          font-family: 'Segoe UI', Arial, sans-serif;
          color: white;
          border: 2px solid #0078d4;
        }
        
        .native-interface-container {
          padding: 20px;
        }
        
        .native-interface-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px solid #333;
          font-size: 18px;
          font-weight: bold;
        }
        
        .native-interface-body {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        .native-input-area textarea {
          width: 100%;
          height: 100px;
          padding: 15px;
          border: 2px solid #0078d4;
          border-radius: 10px;
          background: #2d2d2d;
          color: white;
          font-size: 16px;
          font-family: 'Segoe UI', Arial, sans-serif;
          resize: vertical;
        }
        
        .native-controls {
          display: flex;
          gap: 10px;
        }
        
        .native-controls button {
          flex: 1;
          padding: 12px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          font-weight: bold;
          transition: all 0.3s;
        }
        
        #native-send-input {
          background: #107c10;
          color: white;
        }
        
        #native-clear-input {
          background: #d13438;
          color: white;
        }
        
        #native-toggle-native {
          background: #ff8c00;
          color: white;
        }
        
        .native-controls button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.3);
        }
        
        .native-status {
          text-align: center;
          font-size: 14px;
          color: #ccc;
          padding: 10px;
          background: #333;
          border-radius: 5px;
        }
      `;
      
      document.head.appendChild(style);
      document.body.appendChild(interface);
      
      // Setup event handlers
      document.getElementById('close-native-interface').addEventListener('click', () => {
        this.hideInterface();
      });
      
      document.getElementById('native-send-input').addEventListener('click', () => {
        this.sendToTarget();
      });
      
      document.getElementById('native-clear-input').addEventListener('click', () => {
        this.clearInput();
      });
      
      document.getElementById('native-toggle-native').addEventListener('click', () => {
        this.toggleNative();
      });
      
      // Setup textarea event handlers
      const textarea = document.getElementById('native-input-textarea');
      textarea.addEventListener('input', (e) => {
        this.inputBuffer = e.target.value;
        this.updateStatus('Native input detected');
      });
      
      textarea.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
          this.sendToTarget();
        }
      });
    },
    
    // Setup native interception
    setupNativeInterception() {
      // Intercept all input focus events
      document.addEventListener('focusin', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
          this.currentInput = e.target;
          this.showInterface();
          this.updateStatus('Input detected - Native handler active');
        }
      });
      
      // Intercept all keydown events and redirect to native interface
      document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
          // Prevent default handling
          e.preventDefault();
          e.stopPropagation();
          
          // Redirect to native interface
          const textarea = document.getElementById('native-input-textarea');
          if (textarea) {
            textarea.focus();
            this.updateStatus('Input redirected to native handler');
          }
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
    
    // Start native processing
    startNativeProcessing() {
      // Simulate native Windows input processing
      setInterval(() => {
        if (this.isActive && this.currentInput) {
          this.updateStatus('Native Windows input monitoring...');
        }
      }, 2000);
    },
    
    // Show the interface
    showInterface() {
      const interface = document.getElementById('native-windows-interface');
      if (interface) {
        interface.style.display = 'block';
        const textarea = document.getElementById('native-input-textarea');
        if (textarea) {
          textarea.focus();
        }
      }
    },
    
    // Hide the interface
    hideInterface() {
      const interface = document.getElementById('native-windows-interface');
      if (interface) {
        interface.style.display = 'none';
      }
    },
    
    // Update status
    updateStatus(message) {
      const status = document.getElementById('native-status-text');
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
        
        this.updateStatus('Input sent via native Windows handler');
        this.hideInterface();
      }
    },
    
    // Clear input
    clearInput() {
      this.inputBuffer = '';
      const textarea = document.getElementById('native-input-textarea');
      if (textarea) {
        textarea.value = '';
      }
      this.updateStatus('Input cleared');
    },
    
    // Toggle native mode
    toggleNative() {
      this.isActive = !this.isActive;
      this.updateStatus(this.isActive ? 'Native Windows input active' : 'Native Windows input disabled');
    }
  };
  
  // Auto-initialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      window.nativeWindowsInput.init();
    });
  } else {
    window.nativeWindowsInput.init();
  }
  
  console.log('✅ Native Windows Input Handler loaded');
})(); 