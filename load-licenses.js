// Load Licenses Script for Durrah Clinic Management System
// This script loads the generated license codes into the whitelist system

const fs = require('fs');
const path = require('path');

class LicenseLoader {
  constructor() {
    this.licenseWhitelist = new Set();
    this.loadedLicenses = 0;
  }

  // Load licenses from the generated text file
  loadLicensesFromFile() {
    try {
      console.log('🔍 Loading licenses from generated file...');
      
      const filePath = path.join(__dirname, 'durrah-clinic-licenses.txt');
      if (!fs.existsSync(filePath)) {
        throw new Error('License file not found: durrah-clinic-licenses.txt');
      }
      
      const content = fs.readFileSync(filePath, 'utf8');
      this.parseLicenseFile(content);
      
      console.log(`✅ Successfully loaded ${this.loadedLicenses} licenses from file`);
      return true;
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
    console.log(`📊 Parsed ${licenseCount} licenses from file`);
  }

  // Save whitelist to a JSON file for easy loading
  saveWhitelistToFile() {
    try {
      const whitelistArray = Array.from(this.licenseWhitelist);
      const whitelistData = {
        totalLicenses: this.loadedLicenses,
        generatedDate: new Date().toISOString(),
        licenses: whitelistArray
      };
      
      const outputPath = path.join(__dirname, 'license-whitelist.json');
      fs.writeFileSync(outputPath, JSON.stringify(whitelistData, null, 2), 'utf8');
      
      console.log(`✅ Saved ${this.loadedLicenses} licenses to license-whitelist.json`);
      return true;
    } catch (error) {
      console.error('❌ Error saving whitelist:', error);
      return false;
    }
  }

  // Get statistics
  getStatistics() {
    return {
      totalLicenses: this.loadedLicenses,
      whitelistSize: this.licenseWhitelist.size,
      isLoaded: this.loadedLicenses > 0
    };
  }
}

// Main execution
if (require.main === module) {
  console.log('🚀 Starting license loading process...');
  
  const loader = new LicenseLoader();
  
  // Load licenses from file
  const success = loader.loadLicensesFromFile();
  
  if (success) {
    // Save whitelist to JSON file
    loader.saveWhitelistToFile();
    
    // Display statistics
    const stats = loader.getStatistics();
    console.log('\n📊 License Loading Statistics:');
    console.log(`   - Total licenses loaded: ${stats.totalLicenses}`);
    console.log(`   - Whitelist size: ${stats.whitelistSize}`);
    console.log(`   - Successfully loaded: ${stats.isLoaded ? 'Yes' : 'No'}`);
    
    console.log('\n🎉 License loading completed successfully!');
  } else {
    console.error('❌ Failed to load licenses');
    process.exit(1);
  }
}

// Export for use in other modules
module.exports = { LicenseLoader }; 