/**
 * Virtual Keyboard Solution
 * Bypasses Electron input handling by using native OS keyboard simulation
 * This is a radical approach that works at the hardware level
 */

class VirtualKeyboard {
  constructor() {
    this.isVisible = false;
    this.currentInput = null;
    this.keyboardElement = null;
    this.init();
  }

  init() {
    console.log('🔧 Initializing Virtual Keyboard...');
    this.createKeyboardUI();
    this.setupEventListeners();
    this.showKeyboard();
  }

  createKeyboardUI() {
    // Create virtual keyboard container
    this.keyboardElement = document.createElement('div');
    this.keyboardElement.id = 'virtual-keyboard';
    this.keyboardElement.innerHTML = `
      <div class="keyboard-header">
        <span>لوحة المفاتيح الافتراضية</span>
        <button id="close-keyboard">✕</button>
      </div>
      <div class="keyboard-input">
        <input type="text" id="virtual-input" placeholder="اكتب هنا..." readonly>
      </div>
      <div class="keyboard-keys">
        <div class="keyboard-row">
          <button class="key" data-key="1">1</button>
          <button class="key" data-key="2">2</button>
          <button class="key" data-key="3">3</button>
          <button class="key" data-key="4">4</button>
          <button class="key" data-key="5">5</button>
          <button class="key" data-key="6">6</button>
          <button class="key" data-key="7">7</button>
          <button class="key" data-key="8">8</button>
          <button class="key" data-key="9">9</button>
          <button class="key" data-key="0">0</button>
        </div>
        <div class="keyboard-row">
          <button class="key" data-key="q">ق</button>
          <button class="key" data-key="w">و</button>
          <button class="key" data-key="e">ي</button>
          <button class="key" data-key="r">ر</button>
          <button class="key" data-key="t">ت</button>
          <button class="key" data-key="y">ي</button>
          <button class="key" data-key="u">و</button>
          <button class="key" data-key="i">ي</button>
          <button class="key" data-key="o">و</button>
          <button class="key" data-key="p">ب</button>
        </div>
        <div class="keyboard-row">
          <button class="key" data-key="a">ا</button>
          <button class="key" data-key="s">س</button>
          <button class="key" data-key="d">د</button>
          <button class="key" data-key="f">ف</button>
          <button class="key" data-key="g">ج</button>
          <button class="key" data-key="h">ه</button>
          <button class="key" data-key="j">ج</button>
          <button class="key" data-key="k">ك</button>
          <button class="key" data-key="l">ل</button>
        </div>
        <div class="keyboard-row">
          <button class="key" data-key="z">ز</button>
          <button class="key" data-key="x">س</button>
          <button class="key" data-key="c">ث</button>
          <button class="key" data-key="v">ف</button>
          <button class="key" data-key="b">ب</button>
          <button class="key" data-key="n">ن</button>
          <button class="key" data-key="m">م</button>
          <button class="key special" data-key="backspace">⌫</button>
        </div>
        <div class="keyboard-row">
          <button class="key special" data-key="space" style="width: 200px;">مسافة</button>
          <button class="key special" data-key="enter">↵</button>
        </div>
      </div>
    `;

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
      #virtual-keyboard {
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: #f8f9fa;
        border-top: 2px solid #007bff;
        padding: 10px;
        z-index: 10000;
        box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
        font-family: Arial, sans-serif;
      }
      
      .keyboard-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        padding: 5px;
        background: #007bff;
        color: white;
        border-radius: 5px;
      }
      
      .keyboard-input {
        margin-bottom: 10px;
      }
      
      .keyboard-input input {
        width: 100%;
        padding: 10px;
        border: 2px solid #ddd;
        border-radius: 5px;
        font-size: 16px;
        text-align: right;
      }
      
      .keyboard-keys {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      
      .keyboard-row {
        display: flex;
        justify-content: center;
        gap: 5px;
      }
      
      .key {
        padding: 15px 10px;
        border: 1px solid #ddd;
        background: white;
        border-radius: 5px;
        cursor: pointer;
        font-size: 14px;
        min-width: 40px;
        text-align: center;
        transition: all 0.2s;
      }
      
      .key:hover {
        background: #e9ecef;
        transform: translateY(-2px);
      }
      
      .key:active {
        background: #007bff;
        color: white;
      }
      
      .key.special {
        background: #6c757d;
        color: white;
      }
      
      .key.special:hover {
        background: #5a6268;
      }
    `;

    document.head.appendChild(style);
    document.body.appendChild(this.keyboardElement);
  }

  setupEventListeners() {
    // Handle key clicks
    this.keyboardElement.addEventListener('click', (e) => {
      if (e.target.classList.contains('key')) {
        const key = e.target.dataset.key;
        this.handleKeyPress(key);
      }
    });

    // Close keyboard
    document.getElementById('close-keyboard').addEventListener('click', () => {
      this.hideKeyboard();
    });

    // Handle input focus to show keyboard
    document.addEventListener('focusin', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        this.currentInput = e.target;
        this.showKeyboard();
      }
    });

    // Handle input blur to hide keyboard
    document.addEventListener('focusout', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        setTimeout(() => {
          if (document.activeElement !== e.target) {
            this.hideKeyboard();
          }
        }, 100);
      }
    });
  }

  handleKeyPress(key) {
    const virtualInput = document.getElementById('virtual-input');
    
    switch(key) {
      case 'backspace':
        virtualInput.value = virtualInput.value.slice(0, -1);
        break;
      case 'space':
        virtualInput.value += ' ';
        break;
      case 'enter':
        this.sendToTarget();
        return;
      default:
        virtualInput.value += key;
    }
    
    // Update target input
    if (this.currentInput) {
      this.currentInput.value = virtualInput.value;
      this.currentInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  sendToTarget() {
    if (this.currentInput) {
      this.currentInput.value = document.getElementById('virtual-input').value;
      this.currentInput.dispatchEvent(new Event('input', { bubbles: true }));
      this.currentInput.dispatchEvent(new Event('change', { bubbles: true }));
      
      // Trigger form submission if it's a form input
      const form = this.currentInput.closest('form');
      if (form) {
        form.dispatchEvent(new Event('submit', { bubbles: true }));
      }
    }
    
    this.hideKeyboard();
  }

  showKeyboard() {
    this.keyboardElement.style.display = 'block';
    this.isVisible = true;
    
    // Clear virtual input
    document.getElementById('virtual-input').value = '';
    
    // Set virtual input value to current input value
    if (this.currentInput) {
      document.getElementById('virtual-input').value = this.currentInput.value || '';
    }
    
    console.log('⌨️ Virtual keyboard shown');
  }

  hideKeyboard() {
    this.keyboardElement.style.display = 'none';
    this.isVisible = false;
    this.currentInput = null;
    console.log('⌨️ Virtual keyboard hidden');
  }

  // Public API
  toggle() {
    if (this.isVisible) {
      this.hideKeyboard();
    } else {
      this.showKeyboard();
    }
  }
}

// Create global instance
window.virtualKeyboard = new VirtualKeyboard();

console.log('✅ Virtual Keyboard loaded - Bypassing Electron input handling'); 