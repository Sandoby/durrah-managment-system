// Google AdSense Integration for Durrah Clinic Management System
// This script handles AdSense integration across all pages except login
// Only loads for free membership users

class AdSenseIntegration {
  constructor() {
    this.clientId = 'ca-pub-8438551296809978';
    this.isLoaded = false;
    this.init();
  }

  init() {
    // Check if we should load AdSense
    if (this.shouldLoadAdSense()) {
      this.loadAdSense();
    }
  }

  shouldLoadAdSense() {
    // Don't load on login page
    if (window.location.pathname.includes('login.html')) {
      console.log('🚫 AdSense: Skipped on login page');
      return false;
    }

    // Check if user is on free membership mode
    const currentMode = localStorage.getItem('durrah_app_mode') || 'trial';
    if (currentMode !== 'ad_supported' && currentMode !== 'free') {
      console.log('🚫 AdSense: User not on free membership mode');
      return false;
    }

    // Check if AdSense is already loaded
    if (document.querySelector('script[src*="googlesyndication"]')) {
      console.log('✅ AdSense: Already loaded');
      return false;
    }

    return true;
  }

  loadAdSense() {
    try {
      // Create and add the AdSense script
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8438551296809978';
      script.crossOrigin = 'anonymous';
      
      // Add event listeners for script loading
      script.onload = () => {
        console.log('✅ AdSense: Successfully loaded');
        this.isLoaded = true;
        this.initializeAdUnits();
      };
      
      script.onerror = (error) => {
        console.error('❌ AdSense: Failed to load', error);
      };

      // Append to head
      document.head.appendChild(script);
      
      console.log('🔄 AdSense: Loading script...');
    } catch (error) {
      console.error('❌ AdSense: Error loading script', error);
    }
  }

  initializeAdUnits() {
    // Initialize any existing ad units on the page
    if (typeof adsbygoogle !== 'undefined') {
      try {
        // Find all ad units and initialize them
        const adUnits = document.querySelectorAll('.adsbygoogle');
        adUnits.forEach(unit => {
          (adsbygoogle = window.adsbygoogle || []).push({});
        });
        console.log(`✅ AdSense: Initialized ${adUnits.length} ad units`);
      } catch (error) {
        console.error('❌ AdSense: Error initializing ad units', error);
      }
    }
  }

  // Method to create ad units dynamically
  createAdUnit(adSlot, adFormat = 'auto') {
    if (!this.isLoaded) {
      console.log('⚠️ AdSense: Not loaded yet, skipping ad unit creation');
      return null;
    }

    try {
      const adContainer = document.createElement('div');
      adContainer.className = 'adsbygoogle';
      adContainer.style.display = 'block';
      adContainer.setAttribute('data-ad-client', this.clientId);
      adContainer.setAttribute('data-ad-slot', adSlot);
      adContainer.setAttribute('data-ad-format', adFormat);
      adContainer.setAttribute('data-full-width-responsive', 'true');

      // Initialize the ad
      (adsbygoogle = window.adsbygoogle || []).push({});

      return adContainer;
    } catch (error) {
      console.error('❌ AdSense: Error creating ad unit', error);
      return null;
    }
  }

  // Method to check if AdSense is ready
  isAdSenseReady() {
    return this.isLoaded && typeof adsbygoogle !== 'undefined';
  }

  // Method to verify site ownership (for AdSense verification)
  verifySiteOwnership() {
    // This method can be called to ensure AdSense verification is working
    console.log('🔍 AdSense: Site ownership verification check');
    
    // Check if the verification script is present
    const verificationScript = document.querySelector('script[src*="googlesyndication"]');
    if (verificationScript) {
      console.log('✅ AdSense: Verification script found');
      return true;
    } else {
      console.log('⚠️ AdSense: Verification script not found');
      return false;
    }
  }
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.adSenseIntegration = new AdSenseIntegration();
  });
} else {
  window.adSenseIntegration = new AdSenseIntegration();
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AdSenseIntegration;
} 