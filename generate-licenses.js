// License Code Generator Script for Durrah Clinic Management System
// This script generates 100 license codes for each subscription option

class LicenseCodeGenerator {
  constructor() {
    this.secretKey = 'durrah-clinic-2024-secret-key';
    this.licensePrefixes = {
      'premium_monthly': 'MTH',
      'premium_annual': 'ANN', 
      'premium_lifetime': 'LFT'
    };
    this.encryptionKey = 'durrah-clinic-2024-encryption-key';
  }

  // Generate a license code for a specific subscription type
  generateLicenseCode(subscriptionType, features = {}) {
    if (!this.licensePrefixes[subscriptionType]) {
      throw new Error(`Invalid subscription type: ${subscriptionType}`);
    }

    const prefix = this.licensePrefixes[subscriptionType];
    const timestamp = Date.now().toString(36).toUpperCase();
    const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
    const featureHash = this.generateFeatureHash(features);
    
    // Create the base code - ensure all parts are uppercase
    const baseCode = `${prefix}-${timestamp}-${randomPart}-${featureHash}`;
    
    // Add checksum
    const checksum = this.generateChecksum(baseCode);
    const licenseCode = `${baseCode}-${checksum}`;
    
    // Encrypt the license code for additional security
    const encryptedCode = this.encryptLicenseCode(licenseCode);
    
    return encryptedCode;
  }

  // Encrypt license code
  encryptLicenseCode(licenseCode) {
    // Simple encryption for demonstration - in production, use a more robust encryption
    let encrypted = '';
    for (let i = 0; i < licenseCode.length; i++) {
      const charCode = licenseCode.charCodeAt(i);
      const keyChar = this.encryptionKey.charCodeAt(i % this.encryptionKey.length);
      const encryptedChar = String.fromCharCode((charCode + keyChar) % 65536);
      encrypted += encryptedChar;
    }
    return btoa(encrypted); // Base64 encode
  }

  // Generate feature hash based on subscription features
  generateFeatureHash(features) {
    const featureString = JSON.stringify(features);
    let hash = 0;
    for (let i = 0; i < featureString.length; i++) {
      const char = featureString.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(36).substring(0, 4).toUpperCase();
  }

  // Generate checksum for license validation
  generateChecksum(code) {
    let checksum = 0;
    for (let i = 0; i < code.length; i++) {
      checksum += code.charCodeAt(i) * (i + 1);
    }
    return (checksum % 10000).toString().padStart(4, '0');
  }

  // Get subscription type name in Arabic
  getSubscriptionTypeName(subscriptionType) {
    const names = {
      'premium_monthly': 'مميز شهري',
      'premium_annual': 'مميز سنوي',
      'premium_lifetime': 'مميز مدى الحياة'
    };
    return names[subscriptionType] || subscriptionType;
  }

  // Generate multiple licenses for a subscription type
  generateMultipleLicenses(subscriptionType, count = 100) {
    const licenses = [];
    for (let i = 1; i <= count; i++) {
      try {
        const licenseCode = this.generateLicenseCode(subscriptionType, {});
        licenses.push({
          number: i,
          code: licenseCode,
          type: subscriptionType,
          typeName: this.getSubscriptionTypeName(subscriptionType)
        });
      } catch (error) {
        console.error(`Error generating license ${i} for ${subscriptionType}:`, error);
      }
    }
    return licenses;
  }
}

// Main function to generate all licenses
function generateAllLicenses() {
  const generator = new LicenseCodeGenerator();
  const allLicenses = {};
  
  console.log('🚀 Starting license generation...');
  
  // Generate licenses for each subscription type
  const subscriptionTypes = ['premium_monthly', 'premium_annual', 'premium_lifetime'];
  
  for (const subscriptionType of subscriptionTypes) {
    console.log(`📝 Generating 100 licenses for ${generator.getSubscriptionTypeName(subscriptionType)}...`);
    allLicenses[subscriptionType] = generator.generateMultipleLicenses(subscriptionType, 100);
    console.log(`✅ Generated ${allLicenses[subscriptionType].length} licenses for ${subscriptionType}`);
  }
  
  return allLicenses;
}

// Function to format licenses for text file
function formatLicensesForText(allLicenses) {
  let content = '';
  
  // Header
  content += '='.repeat(80) + '\n';
  content += '                    Durrah Clinic Management System\n';
  content += '                           License Codes Database\n';
  content += '='.repeat(80) + '\n\n';
  content += `Generated on: ${new Date().toLocaleString('ar-EG')}\n`;
  content += `Total licenses: ${Object.values(allLicenses).reduce((sum, licenses) => sum + licenses.length, 0)}\n\n`;
  
  // Generate content for each subscription type
  for (const [subscriptionType, licenses] of Object.entries(allLicenses)) {
    const typeName = licenses[0]?.typeName || subscriptionType;
    
    content += '='.repeat(80) + '\n';
    content += `                    ${typeName.toUpperCase()}\n`;
    content += '='.repeat(80) + '\n\n';
    
    // Add subscription type info
    content += `Subscription Type: ${subscriptionType}\n`;
    content += `Type Name: ${typeName}\n`;
    content += `Total Licenses: ${licenses.length}\n\n`;
    
    // Add license codes
    content += 'License Codes:\n';
    content += '-'.repeat(40) + '\n';
    
    for (const license of licenses) {
      content += `${license.number.toString().padStart(3, '0')}. ${license.code}\n`;
    }
    
    content += '\n\n';
  }
  
  // Footer
  content += '='.repeat(80) + '\n';
  content += '                              END OF FILE\n';
  content += '='.repeat(80) + '\n';
  
  return content;
}

// Function to save content to file (Node.js environment)
function saveToFile(content, filename) {
  const fs = require('fs');
  const path = require('path');
  
  try {
    fs.writeFileSync(filename, content, 'utf8');
    console.log(`✅ License codes saved to ${filename}`);
    return true;
  } catch (error) {
    console.error('❌ Error saving file:', error);
    return false;
  }
}

// Main execution
if (typeof window === 'undefined') {
  // Node.js environment
  console.log('🔧 Running in Node.js environment...');
  
  const allLicenses = generateAllLicenses();
  const formattedContent = formatLicensesForText(allLicenses);
  
  const filename = 'durrah-clinic-licenses.txt';
  const success = saveToFile(formattedContent, filename);
  
  if (success) {
    console.log('\n🎉 License generation completed successfully!');
    console.log(`📄 File saved as: ${filename}`);
    console.log(`📊 Total licenses generated: ${Object.values(allLicenses).reduce((sum, licenses) => sum + licenses.length, 0)}`);
    
    // Display summary
    for (const [subscriptionType, licenses] of Object.entries(allLicenses)) {
      const typeName = licenses[0]?.typeName || subscriptionType;
      console.log(`   - ${typeName}: ${licenses.length} licenses`);
    }
  } else {
    console.error('❌ Failed to save license codes');
  }
} else {
  // Browser environment
  console.log('🌐 Running in browser environment...');
  
  const allLicenses = generateAllLicenses();
  const formattedContent = formatLicensesForText(allLicenses);
  
  // Create download link
  const blob = new Blob([formattedContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'durrah-clinic-licenses.txt';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  console.log('✅ License codes downloaded as durrah-clinic-licenses.txt');
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LicenseCodeGenerator, generateAllLicenses, formatLicensesForText };
} 