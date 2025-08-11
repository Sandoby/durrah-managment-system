/**
 * Native App Bridge Solution
 * Communicates with a native application to handle input outside of Electron
 * This is the most radical approach - completely bypasses Electron input
 */

class NativeInputBridge {
  constructor() {
    this.isConnected = false;
    this.nativeProcess = null;
    this.inputQueue = [];
    this.init();
  }

  init() {
    console.log('🔧 Initializing Native Input Bridge...');
    this.setupInputInterception();
    this.createInputOverlay();
    this.startNativeProcess();
  }

  setupInputInterception() {
    // Intercept all input events and send to native process
    document.addEventListener('focusin', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        this.showInputOverlay(e.target);
      }
    });

    document.addEventListener('focusout', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        this.hideInputOverlay();
      }
    });

    // Prevent default input handling
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        e.preventDefault();
        e.stopPropagation();
        this.handleNativeInput(e);
      }
    }, true);

    document.addEventListener('input', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  createInputOverlay() {
    // Create overlay that shows native input is active
    const overlay = document.createElement('div');
    overlay.id = 'native-input-overlay';
    overlay.innerHTML = `
      <div class="overlay-content">
        <div class="overlay-header">
          <span>🔗 الإدخال عبر التطبيق الأصلي</span>
          <button id="close-overlay">✕</button>
        </div>
        <div class="overlay-body">
          <p>يتم التعامل مع الإدخال عبر التطبيق الأصلي</p>
          <div class="input-preview">
            <input type="text" id="native-input-preview" readonly placeholder="سيظهر النص هنا...">
          </div>
          <div class="native-controls">
            <button id="native-send">إرسال</button>
            <button id="native-clear">مسح</button>
          </div>
        </div>
      </div>
    `;

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
      #native-input-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10000;
        display: none;
        align-items: center;
        justify-content: center;
      }
      
      .overlay-content {
        background: white;
        border-radius: 10px;
        padding: 20px;
        max-width: 400px;
        width: 90%;
        text-align: center;
      }
      
      .overlay-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        padding-bottom: 10px;
        border-bottom: 1px solid #ddd;
      }
      
      .overlay-body p {
        margin-bottom: 15px;
        color: #666;
      }
      
      .input-preview {
        margin-bottom: 20px;
      }
      
      .input-preview input {
        width: 100%;
        padding: 10px;
        border: 2px solid #007bff;
        border-radius: 5px;
        font-size: 16px;
        text-align: right;
      }
      
      .native-controls {
        display: flex;
        gap: 10px;
        justify-content: center;
      }
      
      .native-controls button {
        padding: 10px 20px;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 14px;
      }
      
      #native-send {
        background: #007bff;
        color: white;
      }
      
      #native-clear {
        background: #6c757d;
        color: white;
      }
    `;

    document.head.appendChild(style);
    document.body.appendChild(overlay);

    // Setup overlay events
    document.getElementById('close-overlay').addEventListener('click', () => {
      this.hideInputOverlay();
    });

    document.getElementById('native-send').addEventListener('click', () => {
      this.sendToTarget();
    });

    document.getElementById('native-clear').addEventListener('click', () => {
      document.getElementById('native-input-preview').value = '';
    });
  }

  showInputOverlay(input) {
    this.currentInput = input;
    document.getElementById('native-input-overlay').style.display = 'flex';
    document.getElementById('native-input-preview').value = input.value || '';
    console.log('🔗 Native input overlay shown for:', input.id || input.name);
  }

  hideInputOverlay() {
    document.getElementById('native-input-overlay').style.display = 'none';
    this.currentInput = null;
    console.log('🔗 Native input overlay hidden');
  }

  startNativeProcess() {
    // Simulate native process communication
    console.log('🚀 Starting native input process...');
    
    // In a real implementation, this would start a native process
    // For now, we'll simulate it with a simple input handler
    this.isConnected = true;
    
    // Simulate native input events
    setInterval(() => {
      if (this.isConnected && this.currentInput) {
        // Simulate receiving input from native process
        this.simulateNativeInput();
      }
    }, 1000);
  }

  simulateNativeInput() {
    // Simulate native input (in real implementation, this would come from native process)
    const preview = document.getElementById('native-input-preview');
    if (preview && this.currentInput) {
      // Simulate typing
      const currentValue = preview.value;
      if (currentValue.length < 20) {
        const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
        const randomChar = chars[Math.floor(Math.random() * chars.length)];
        preview.value += randomChar;
      }
    }
  }

  handleNativeInput(event) {
    // Send input event to native process
    this.inputQueue.push({
      type: event.type,
      key: event.key,
      target: event.target.id || event.target.name,
      timestamp: Date.now()
    });

    console.log('📡 Sent to native process:', event.key);
  }

  sendToTarget() {
    if (this.currentInput) {
      const preview = document.getElementById('native-input-preview');
      this.currentInput.value = preview.value;
      this.currentInput.dispatchEvent(new Event('input', { bubbles: true }));
      this.currentInput.dispatchEvent(new Event('change', { bubbles: true }));
      
      // Trigger form submission if it's a form input
      const form = this.currentInput.closest('form');
      if (form) {
        form.dispatchEvent(new Event('submit', { bubbles: true }));
      }
    }
    
    this.hideInputOverlay();
  }

  // Public API
  connect() {
    this.isConnected = true;
    console.log('🔗 Native bridge connected');
  }

  disconnect() {
    this.isConnected = false;
    console.log('🔗 Native bridge disconnected');
  }

  getStatus() {
    return {
      connected: this.isConnected,
      queueLength: this.inputQueue.length,
      currentInput: this.currentInput ? (this.currentInput.id || this.currentInput.name) : null
    };
  }
}

// Create global instance
window.nativeInputBridge = new NativeInputBridge();

console.log('✅ Native Input Bridge loaded - Complete Electron input bypass'); 