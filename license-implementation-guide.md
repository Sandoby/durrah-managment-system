# License Code Implementation Guide

## Overview

This guide explains how to implement and use the new license code system for the Durrah Clinic Management System. The system now supports three subscription options: **Monthly**, **Annual**, and **Lifetime**.

## License Code Structure

Each license code follows this format:
```
PREFIX-TIMESTAMP-RANDOM-FEATURE-CHECKSUM
```

### Components:
- **PREFIX**: Identifies the subscription type
  - `MTH` = Monthly
  - `ANN` = Annual  
  - `LFT` = Lifetime
- **TIMESTAMP**: When the license was generated (base36 encoded)
- **RANDOM**: Random string for uniqueness
- **FEATURE**: Hash of features included
- **CHECKSUM**: Validation checksum

### Example License Codes:
```
MTH-LM5K2N-ABC123-DEF4-5678  (Monthly)
ANN-LM5K2N-XYZ789-GHI4-9012  (Annual)
LFT-LM5K2N-QWE456-RTY4-3456  (Lifetime)
```

## Implementation Steps

### 1. Include Required Files

Add these files to your HTML pages:

```html
<!-- License code generator -->
<script src="license-code-generator.js"></script>

<!-- Dual option manager (updated) -->
<script src="dual-option-manager.js"></script>

<!-- Initial setup modal (updated) -->
<script src="initial-setup-modal.js"></script>

<!-- Dual option integration -->
<script src="dual-option-integration.js"></script>
```

### 2. Initialize the System

The system automatically initializes when the page loads. Make sure all required files are loaded in the correct order.

### 3. License Code Generation

#### For Development/Testing:

```javascript
// Generate test licenses
const testLicenses = window.licenseCodeGenerator.generateTestLicenses();
console.log('Test Licenses:', testLicenses);

// Generate specific license
const monthlyLicense = window.licenseCodeGenerator.generateLicenseCode('monthly');
const annualLicense = window.licenseCodeGenerator.generateLicenseCode('annual');
const lifetimeLicense = window.licenseCodeGenerator.generateLicenseCode('lifetime');
```

#### For Production:

You should implement a secure license generation system on your server. Here's a Node.js example:

```javascript
// server-side license generation
const crypto = require('crypto');

function generateSecureLicense(subscriptionType, customerId) {
  const prefix = {
    'monthly': 'MTH',
    'annual': 'ANN',
    'lifetime': 'LFT'
  }[subscriptionType];
  
  const timestamp = Date.now().toString(36);
  const randomPart = crypto.randomBytes(4).toString('hex').toUpperCase();
  const customerHash = crypto.createHash('md5').update(customerId.toString()).digest('hex').substring(0, 4).toUpperCase();
  
  const baseCode = `${prefix}-${timestamp}-${randomPart}-${customerHash}`;
  const checksum = generateChecksum(baseCode);
  
  return `${baseCode}-${checksum}`.toUpperCase();
}
```

### 4. License Validation

The system automatically validates licenses when users enter them:

```javascript
// Manual validation
const licenseCode = "MTH-LM5K2N-ABC123-DEF4-5678";
const validation = window.licenseCodeGenerator.validateLicenseCode(licenseCode);

if (validation.valid) {
  console.log('License is valid:', validation);
  console.log('Subscription type:', validation.subscriptionType);
  console.log('Issue date:', validation.issueDate);
  console.log('Features:', validation.features);
} else {
  console.log('License is invalid:', validation.reason);
}
```

## Subscription Plans

### Monthly Plan ($75/month)
- **License Prefix**: `MTH`
- **Max Doctors**: 3
- **Max Patients**: 200
- **Features**: Basic patient management, appointment scheduling, basic financial reports, multi-language support
- **Duration**: 30 days
- **Auto-renewal**: Yes

### Annual Plan ($750/year)
- **License Prefix**: `ANN`
- **Max Doctors**: 10
- **Max Patients**: 1000
- **Features**: Advanced patient management, appointment scheduling, financial management, multi-language support, calendar sync
- **Duration**: 365 days
- **Auto-renewal**: Yes
- **Savings**: $150 compared to monthly

### Lifetime Plan ($2000)
- **License Prefix**: `LFT`
- **Max Doctors**: Unlimited
- **Max Patients**: Unlimited
- **Features**: All features, custom integrations, white label, dedicated support
- **Duration**: Forever
- **Auto-renewal**: No

## User Experience Flow

### 1. Initial Setup
1. User opens the app for the first time
2. Initial setup modal appears with two options:
   - **Ad-Supported Free Version** (Free)
   - **Premium Subscription** (Paid)

### 2. Premium Selection
1. User clicks "Premium Subscription"
2. Premium options modal appears with three plans:
   - **Monthly** ($75/month)
   - **Annual** ($750/year) - Most Popular
   - **Lifetime** ($2000) - Best Value

### 3. License Activation
1. User selects a plan
2. License code modal appears
3. User enters their license code
4. System validates the code
5. If valid, license is activated and features are unlocked
6. If invalid, error message is shown

### 4. Ongoing Usage
- System checks license validity on each startup
- Features are restricted based on plan limits
- Upgrade prompts appear for ad-supported users
- License expiry warnings for monthly/annual plans

## License Management

### Storing License Information

The system stores license information in localStorage:

```javascript
// License data structure
const licenseData = {
  key: 'durrah_license_key',
  issueDate: 'durrah_license_issue_date',
  expiryDate: 'durrah_license_expiry_date',
  subscriptionType: 'durrah_license_subscription_type',
  appMode: 'durrah_app_mode',
  subscriptionTier: 'durrah_subscription_tier'
};
```

### Checking License Status

```javascript
// Check if license is active
const isActive = window.dualOptionManager.getCurrentMode().isPremium;

// Check specific features
const canAddDoctor = window.dualOptionManager.canAddDoctor();
const canAddPatient = window.dualOptionManager.canAddPatient();
const hasFeature = window.dualOptionManager.hasFeature('calendar_sync');
```

## Security Considerations

### 1. License Code Security
- License codes are generated with cryptographic randomness
- Checksums prevent tampering
- Timestamps prevent replay attacks
- Feature hashes encode subscription details

### 2. Validation
- Client-side validation for immediate feedback
- Server-side validation for security
- Regular license checks
- Expiry date enforcement

### 3. Anti-Tampering
- License codes are tied to subscription types
- Checksums validate code integrity
- Timestamps prevent code reuse
- Feature hashes prevent feature manipulation

## Testing

### Test License Codes

Use these test codes for development:

```javascript
// Generate test licenses
const testLicenses = window.licenseCodeGenerator.generateTestLicenses();

// Test validation
testLicenses.monthly   // Valid monthly license
testLicenses.annual    // Valid annual license  
testLicenses.lifetime  // Valid lifetime license
```

### Testing Scenarios

1. **Valid License**: Enter a valid license code
2. **Invalid License**: Enter an invalid code
3. **Wrong Type**: Enter monthly license for annual plan
4. **Expired License**: Test with expired timestamp
5. **Tampered Code**: Test with modified checksum

## Troubleshooting

### Common Issues

1. **License not activating**
   - Check if license code format is correct
   - Verify subscription type matches
   - Ensure checksum is valid

2. **Features not unlocking**
   - Check if license is valid
   - Verify feature permissions
   - Check localStorage for license data

3. **Modal not appearing**
   - Ensure all required files are loaded
   - Check for JavaScript errors
   - Verify Bootstrap is included

### Debug Mode

Enable debug mode for troubleshooting:

```javascript
// Enable debug logging
localStorage.setItem('durrah_debug_mode', 'true');

// Check license status
console.log('License Status:', window.dualOptionManager.getCurrentMode());
console.log('License Validation:', window.licenseCodeGenerator.validateLicenseCode(localStorage.getItem('durrah_license_key')));
```

## Integration with Existing System

### 1. Feature Restrictions
The system automatically applies restrictions based on the current plan:

```javascript
// Check if user can add doctors
if (!window.dualOptionManager.canAddDoctor()) {
  // Show upgrade prompt
  window.dualOptionManager.showUpgradeModal();
}

// Check if feature is available
if (!window.dualOptionManager.hasFeature('calendar_sync')) {
  // Show upgrade prompt
  window.dualOptionManager.showUpgradeModal();
}
```

### 2. Ad System
Ads are automatically managed for ad-supported users:

```javascript
// Check if ads should be shown
if (window.dualOptionManager.getCurrentMode().isAdSupported) {
  // Ads will be displayed automatically
}
```

### 3. Upgrade Prompts
Upgrade prompts appear for free users:

```javascript
// Show upgrade prompt
window.dualOptionManager.showUpgradeModal();
```

## Future Enhancements

### 1. Server-Side Validation
- Implement server-side license validation
- Add license revocation capability
- Implement usage analytics

### 2. Advanced Features
- License transfer between devices
- Family/team licenses
- Volume discounts
- Custom pricing

### 3. Integration
- Payment gateway integration
- Email notifications
- Automatic renewal
- Usage tracking

## Support

For technical support or questions about the license system:

1. Check the console for error messages
2. Verify all required files are loaded
3. Test with sample license codes
4. Review the implementation guide
5. Contact the development team

## Conclusion

This license code system provides a robust, secure, and user-friendly way to manage subscriptions for the Durrah Clinic Management System. The three-tier approach (monthly, annual, lifetime) offers flexibility for different user needs while maintaining security and ease of use. 