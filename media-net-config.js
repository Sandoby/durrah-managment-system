// Media.net Configuration for Durrah Clinic Management System
// Replace the placeholder ad unit IDs with your actual Media.net ad unit IDs

const MediaNetConfig = {
  // Your Media.net Publisher ID (you'll get this after approval)
  publisherId: 'your-publisher-id-here',
  
  // Ad Unit IDs - Replace these with your actual Media.net ad unit IDs
  adUnits: {
    // Header Banner Ad (728x90)
    header: {
      id: 'div-gpt-ad-1234567890', // Replace with your actual header ad unit ID
      size: '728x90',
      description: 'Header banner ad'
    },
    
    // Sidebar Rectangle Ad (300x250)
    sidebar: {
      id: 'div-gpt-ad-0987654321', // Replace with your actual sidebar ad unit ID
      size: '300x250',
      description: 'Sidebar rectangle ad'
    },
    
    // Footer Banner Ad (728x90)
    footer: {
      id: 'div-gpt-ad-1122334455', // Replace with your actual footer ad unit ID
      size: '728x90',
      description: 'Footer banner ad'
    },
    
    // Content Rectangle Ad (300x250)
    content: {
      id: 'div-gpt-ad-5566778899', // Replace with your actual content ad unit ID
      size: '300x250',
      description: 'Content rectangle ad'
    }
  },
  
  // Ad display settings
  settings: {
    // Minimum time between ads (in milliseconds)
    minInterval: 30 * 60 * 1000, // 30 minutes
    
    // Maximum ads per session
    maxAdsPerSession: 10,
    
    // Auto-remove ads after (in milliseconds)
    autoRemoveAfter: 30 * 1000, // 30 seconds
    
    // Enable/disable ads
    enabled: true
  },
  
  // Fallback settings
  fallback: {
    // Use placeholder ads if Media.net fails
    usePlaceholders: true,
    
    // Show upgrade prompts as fallback
    showUpgradePrompts: true
  }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MediaNetConfig;
} else {
  window.MediaNetConfig = MediaNetConfig;
} 