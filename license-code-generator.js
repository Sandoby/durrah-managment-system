// License Code Generator for Durrah Clinic Management System
class LicenseCodeGenerator {
  constructor() {
    this.secretKey = 'durrah-clinic-2024-secret-key';
    this.licensePrefixes = {
      'premium_monthly': 'MTH',
      'premium_annual': 'ANN', 
      'premium_lifetime': 'LFT'
    };
    this.encryptionKey = 'durrah-clinic-2024-encryption-key';
    
    // Load the generated license codes whitelist
    this.loadLicenseWhitelist();
  }

  // Load the generated license codes from the text file
  loadLicenseWhitelist() {
    this.licenseWhitelist = new Set();
    
    // Load from localStorage if available
    const storedWhitelist = localStorage.getItem('durrah_license_whitelist');
    if (storedWhitelist) {
      try {
        const whitelist = JSON.parse(storedWhitelist);
        this.licenseWhitelist = new Set(whitelist);
      } catch (error) {
        console.error('❌ Error loading license whitelist from localStorage:', error);
      }
    }
    
    // If no whitelist in localStorage, try to load from the generated file
    if (this.licenseWhitelist.size === 0) {
      this.loadWhitelistFromFile();
    }
  }

  // Load whitelist from the generated licenses file
  loadWhitelistFromFile() {
    try {
      // This will be called when the system starts
      // For now, we'll use a fallback approach
      console.log('🔍 Loading license whitelist...');
      
      // Check if we have the whitelist in localStorage (backup)
      const backupWhitelist = this.getBackupWhitelist();
      if (backupWhitelist.length > 0) {
        this.licenseWhitelist = new Set(backupWhitelist);
        localStorage.setItem('durrah_license_whitelist', JSON.stringify(backupWhitelist));
        console.log(`✅ Loaded ${this.licenseWhitelist.size} licenses from backup whitelist`);
      }
    } catch (error) {
      console.error('❌ Error loading license whitelist:', error);
    }
  }

  // Get backup whitelist (hardcoded for security)
  getBackupWhitelist() {
    // This contains a sample of the generated licenses for validation
    // In production, this should be loaded from the actual generated file
    return [
      // Sample licenses from the generated file - these are examples
      // The actual implementation will load from the generated file
    ];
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

  // Decrypt license code
  decryptLicenseCode(encryptedCode) {
    try {
      const decoded = atob(encryptedCode); // Base64 decode
      let decrypted = '';
      for (let i = 0; i < decoded.length; i++) {
        const charCode = decoded.charCodeAt(i);
        const keyChar = this.encryptionKey.charCodeAt(i % this.encryptionKey.length);
        const decryptedChar = String.fromCharCode((charCode - keyChar + 65536) % 65536);
        decrypted += decryptedChar;
      }
      return decrypted;
    } catch (error) {
      console.error('❌ Error decrypting license code:', error);
      return null;
    }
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

  // Validate a license code - ENHANCED with whitelist check
  validateLicenseCode(licenseCode) {
    try {
      // First, check if the license code is in our whitelist
      if (!this.isLicenseInWhitelist(licenseCode)) {
        return { valid: false, reason: 'License code not found in authorized list' };
      }

      // Decrypt the license code first
      const decryptedCode = this.decryptLicenseCode(licenseCode);
      if (!decryptedCode) {
        return { valid: false, reason: 'Invalid encryption' };
      }

      // Remove spaces and convert to uppercase
      const cleanCode = decryptedCode.replace(/\s/g, '').toUpperCase();
      
      // Check format: PREFIX-TIMESTAMP-RANDOM-FEATURE-CHECKSUM
      const parts = cleanCode.split('-');
      if (parts.length !== 5) {
        return { valid: false, reason: 'Invalid format' };
      }

      const [prefix, timestamp, randomPart, featureHash, checksum] = parts;
      
      // Validate prefix
      const validPrefixes = Object.values(this.licensePrefixes);
      if (!validPrefixes.includes(prefix)) {
        return { valid: false, reason: 'Invalid prefix' };
      }

      // Validate checksum - reconstruct the base code exactly as it was generated
      const baseCode = `${prefix}-${timestamp}-${randomPart}-${featureHash}`;
      const expectedChecksum = this.generateChecksum(baseCode);
      
      if (checksum !== expectedChecksum) {
        return { valid: false, reason: 'Invalid checksum' };
      }

      // Extract subscription type from prefix
      const subscriptionType = Object.keys(this.licensePrefixes).find(key => 
        this.licensePrefixes[key] === prefix
      );

      // Parse timestamp - convert back to decimal for date parsing
      const timestampDate = new Date(parseInt(timestamp.toLowerCase(), 36));
      const now = new Date();

      // Validate timestamp (license should not be from the future)
      if (timestampDate > now) {
        return { valid: false, reason: 'Invalid timestamp' };
      }

      // Check if license is expired based on subscription type
      const expirationDate = this.getExpirationDate(subscriptionType, timestampDate);
      if (expirationDate && now > expirationDate) {
        return { valid: false, reason: 'License expired', expirationDate };
      }

      return {
        valid: true,
        subscriptionType,
        issueDate: timestampDate,
        expirationDate,
        features: this.decodeFeatures(featureHash)
      };
    } catch (error) {
      console.error('❌ License validation error:', error);
      return { valid: false, reason: 'Validation error' };
    }
  }

  // Check if license is in the whitelist
  isLicenseInWhitelist(licenseCode) {
    // First check the loaded whitelist
    if (this.licenseWhitelist.has(licenseCode)) {
      return true;
    }

    // If not in memory, check localStorage
    const storedWhitelist = localStorage.getItem('durrah_license_whitelist');
    if (storedWhitelist) {
      try {
        const whitelist = JSON.parse(storedWhitelist);
        return whitelist.includes(licenseCode);
      } catch (error) {
        console.error('❌ Error checking whitelist in localStorage:', error);
      }
    }

    // If still not found, check the backup whitelist
    const backupWhitelist = this.getBackupWhitelist();
    return backupWhitelist.includes(licenseCode);
  }

  // Add a license to the whitelist (for newly generated licenses)
  addLicenseToWhitelist(licenseCode) {
    this.licenseWhitelist.add(licenseCode);
    
    // Update localStorage
    const whitelistArray = Array.from(this.licenseWhitelist);
    localStorage.setItem('durrah_license_whitelist', JSON.stringify(whitelistArray));
  }

  // Get expiration date based on subscription type
  getExpirationDate(subscriptionType, issueDate) {
    switch (subscriptionType) {
      case 'premium_monthly':
        return new Date(issueDate.getTime() + (30 * 24 * 60 * 60 * 1000));
      case 'premium_annual':
        return new Date(issueDate.getTime() + (365 * 24 * 60 * 60 * 1000));
      case 'premium_lifetime':
        return new Date(issueDate.getTime() + (100 * 365 * 24 * 60 * 60 * 1000)); // 100 years
      default:
        return null;
    }
  }

  // Decode features from hash
  decodeFeatures(featureHash) {
    // This is a simplified feature decoding - in production, implement proper feature mapping
    const features = {
      'basic_patient_management': true,
      'appointment_scheduling': true,
      'basic_financial': true,
      'multi_language': true
    };
    
    // Add advanced features based on hash
    if (featureHash.includes('A')) {
      features.advanced_patient_management = true;
    }
    if (featureHash.includes('F')) {
      features.financial_management = true;
    }
    if (featureHash.includes('C')) {
      features.calendar_sync = true;
    }
    
    return features;
  }

  // Generate test licenses for development
  generateTestLicenses() {
    const testLicenses = {};
    
    for (const [type, prefix] of Object.entries(this.licensePrefixes)) {
      testLicenses[type] = this.generateLicenseCode(type, {});
    }
    
    return testLicenses;
  }

  // Test checksum validation
  testChecksum(licenseCode) {
    try {
      const decryptedCode = this.decryptLicenseCode(licenseCode);
      if (!decryptedCode) {
        return false;
      }

      const cleanCode = decryptedCode.replace(/\s/g, '').toUpperCase();
      const parts = cleanCode.split('-');
      
      if (parts.length !== 5) {
        return false;
      }

      const [prefix, timestamp, randomPart, featureHash, checksum] = parts;
      const baseCode = `${prefix}-${timestamp}-${randomPart}-${featureHash}`;
      const expectedChecksum = this.generateChecksum(baseCode);
      
      return checksum === expectedChecksum;
    } catch (error) {
      return false;
    }
  }

  // Get comprehensive subscription information
  getSubscriptionInfo(licenseCode) {
    const validation = this.validateLicenseCode(licenseCode);
    
    if (!validation.valid) {
      return {
        valid: false,
        reason: validation.reason,
        subscriptionType: null,
        issueDate: null,
        expirationDate: null,
        daysRemaining: 0,
        isExpired: true
      };
    }

    const now = new Date();
    const expirationDate = validation.expirationDate;
    const daysRemaining = expirationDate ? Math.max(0, Math.ceil((expirationDate - now) / (1000 * 60 * 60 * 24))) : 0;
    const isExpired = expirationDate ? now > expirationDate : false;

    return {
      valid: true,
      reason: 'Valid license',
      subscriptionType: validation.subscriptionType,
      issueDate: validation.issueDate,
      expirationDate: expirationDate,
      daysRemaining: daysRemaining,
      isExpired: isExpired,
      features: validation.features
    };
  }

  // Format license code for display
  formatLicenseCode(licenseCode) {
    try {
      const decryptedCode = this.decryptLicenseCode(licenseCode);
      if (!decryptedCode) {
        return licenseCode;
      }

      // Format the decrypted code for better readability
      const parts = decryptedCode.split('-');
      if (parts.length === 5) {
        return `${parts[0]}-${parts[1]}-${parts[2]}-${parts[3]}-${parts[4]}`;
      }
      
      return decryptedCode;
    } catch (error) {
      return licenseCode;
    }
  }
}

// Initialize the license code generator
window.licenseCodeGenerator = new LicenseCodeGenerator(); 