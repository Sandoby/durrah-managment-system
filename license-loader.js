// License Loader for Durrah Clinic Management System
// This script loads the generated license codes into the whitelist system

class LicenseLoader {
  constructor() {
    this.licenseWhitelist = new Set();
    this.loadedLicenses = 0;
    this.isLoaded = false;
  }

  // Load licenses from the generated JSON file (preferred method)
  async loadLicensesFromJSON() {
    try {
      console.log('🔍 Loading licenses from JSON file...');
      
      const response = await fetch('license-whitelist.json');
      if (!response.ok) {
        throw new Error('Could not load license JSON file');
      }
      
      const data = await response.json();
      if (data.licenses && Array.isArray(data.licenses)) {
        this.licenseWhitelist = new Set(data.licenses);
        this.loadedLicenses = data.licenses.length;
        this.isLoaded = true;
        console.log(`✅ Successfully loaded ${this.loadedLicenses} licenses from JSON file`);
        return true;
      } else {
        throw new Error('Invalid JSON structure');
      }
    } catch (error) {
      console.error('❌ Error loading license JSON file:', error);
      return false;
    }
  }

  // Load licenses from the generated text file (fallback)
  async loadLicensesFromFile() {
    try {
      console.log('🔍 Loading licenses from text file...');
      
      // Try to load from the generated file
      const response = await fetch('durrah-clinic-licenses.txt');
      if (!response.ok) {
        throw new Error('Could not load license file');
      }
      
      const content = await response.text();
      this.parseLicenseFile(content);
      
      if (this.loadedLicenses > 0) {
        console.log(`✅ Successfully loaded ${this.loadedLicenses} licenses from text file`);
        this.isLoaded = true;
        return true;
      } else {
        throw new Error('No licenses found in file');
      }
    } catch (error) {
      console.error('❌ Error loading license file:', error);
      return false;
    }
  }

  // Parse the license file content
  parseLicenseFile(content) {
    const lines = content.split('\n');
    let currentSection = '';
    let licenseCount = 0;

    for (const line of lines) {
      const trimmedLine = line.trim();
      
      // Skip empty lines and headers
      if (!trimmedLine || trimmedLine.startsWith('=') || trimmedLine.startsWith('-')) {
        continue;
      }

      // Check for section headers
      if (trimmedLine.includes('مميز شهري') || trimmedLine.includes('Premium Monthly')) {
        currentSection = 'premium_monthly';
        continue;
      } else if (trimmedLine.includes('مميز سنوي') || trimmedLine.includes('Premium Annual')) {
        currentSection = 'premium_annual';
        continue;
      } else if (trimmedLine.includes('مميز مدى الحياة') || trimmedLine.includes('Premium Lifetime')) {
        currentSection = 'premium_lifetime';
        continue;
      }

      // Check for license codes (format: 001. LICENSE_CODE)
      if (trimmedLine.match(/^\d{3}\.\s+(.+)$/)) {
        const match = trimmedLine.match(/^\d{3}\.\s+(.+)$/);
        if (match && match[1]) {
          const licenseCode = match[1].trim();
          if (licenseCode && licenseCode.length > 10) {
            this.licenseWhitelist.add(licenseCode);
            licenseCount++;
          }
        }
      }
    }

    this.loadedLicenses = licenseCount;
    
    // Save to localStorage
    const whitelistArray = Array.from(this.licenseWhitelist);
    localStorage.setItem('durrah_license_whitelist', JSON.stringify(whitelistArray));
    
    console.log(`📊 Parsed ${licenseCount} licenses from file`);
  }

  // Load licenses from localStorage (fallback)
  loadLicensesFromStorage() {
    try {
      const storedWhitelist = localStorage.getItem('durrah_license_whitelist');
      if (storedWhitelist) {
        const whitelist = JSON.parse(storedWhitelist);
        this.licenseWhitelist = new Set(whitelist);
        this.loadedLicenses = whitelist.length;
        this.isLoaded = true;
        console.log(`✅ Loaded ${this.loadedLicenses} licenses from localStorage`);
        return true;
      }
      return false;
    } catch (error) {
      console.error('❌ Error loading licenses from localStorage:', error);
      return false;
    }
  }

  // Get the loaded whitelist
  getWhitelist() {
    return Array.from(this.licenseWhitelist);
  }

  // Check if a license is in the whitelist
  isLicenseValid(licenseCode) {
    return this.licenseWhitelist.has(licenseCode);
  }

  // Add a license to the whitelist
  addLicense(licenseCode) {
    this.licenseWhitelist.add(licenseCode);
    this.loadedLicenses++;
    
    // Update localStorage
    const whitelistArray = Array.from(this.licenseWhitelist);
    localStorage.setItem('durrah_license_whitelist', JSON.stringify(whitelistArray));
  }

  // Get statistics
  getStatistics() {
    return {
      totalLicenses: this.loadedLicenses,
      whitelistSize: this.licenseWhitelist.size,
      isLoaded: this.isLoaded
    };
  }

  // Initialize the license loader
  async init() {
    console.log('🚀 Initializing license loader...');
    
    // Try to load from JSON file first (fastest)
    let loaded = await this.loadLicensesFromJSON();
    
    // If JSON loading failed, try text file
    if (!loaded) {
      loaded = await this.loadLicensesFromFile();
    }
    
    // If file loading failed, try localStorage
    if (!loaded) {
      loaded = this.loadLicensesFromStorage();
      if (!loaded) {
        console.warn('⚠️ No licenses loaded from any source');
      }
    }
    
    // Update the license code generator with the loaded whitelist
    if (window.licenseCodeGenerator) {
      window.licenseCodeGenerator.licenseWhitelist = this.licenseWhitelist;
      console.log('✅ License whitelist updated in license code generator');
    }
    
    return this.isLoaded;
  }
}

// Initialize the license loader
window.licenseLoader = new LicenseLoader();

// Auto-load licenses when the script is loaded
document.addEventListener('DOMContentLoaded', async function() {
  await window.licenseLoader.init();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LicenseLoader };
} 