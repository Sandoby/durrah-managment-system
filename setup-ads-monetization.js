// Ads Monetization Setup Script for Durrah Clinic
// This script helps you configure the ads system for monetization

class AdsMonetizationSetup {
  constructor() {
    this.config = {
      googleAdSense: {
        enabled: false,
        adUnitId: '',
        revenuePerView: 0.01,
        revenuePerClick: 0.05
      },
      facebookAds: {
        enabled: false,
        adUnitId: '',
        revenuePerView: 0.008,
        revenuePerClick: 0.04
      },
      customAds: {
        enabled: true,
        revenuePerView: 0.012,
        revenuePerClick: 0.06
      }
    };
  }

  // Initialize the setup
  init() {
    this.loadConfiguration();
    this.showSetupModal();
  }

  // Load existing configuration
  loadConfiguration() {
    const savedConfig = localStorage.getItem('durrah_ads_config');
    if (savedConfig) {
      this.config = { ...this.config, ...JSON.parse(savedConfig) };
    }
  }

  // Save configuration
  saveConfiguration() {
    localStorage.setItem('durrah_ads_config', JSON.stringify(this.config));
    console.log('✅ Ads configuration saved');
  }

  // Show setup modal
  showSetupModal() {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'adsSetupModal';
    modal.innerHTML = `
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">
              <i class="fas fa-ad"></i> إعداد نظام الإعلانات
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="alert alert-info">
              <h6>🎯 دليل الإعداد السريع:</h6>
              <ol>
                <li>قم بإنشاء حساب Google AdSense للحصول على معرف الناشر</li>
                <li>قم بإنشاء حساب Facebook Business للحصول على معرف Pixel</li>
                <li>أدخل المعرفات في الحقول أدناه</li>
                <li>اضغط على "حفظ الإعدادات"</li>
              </ol>
            </div>
            
            <form id="adsSetupForm">
              <!-- Google AdSense Configuration -->
              <div class="card mb-3">
                <div class="card-header">
                  <h6 class="mb-0">
                    <i class="fab fa-google"></i> Google AdSense
                  </h6>
                </div>
                <div class="card-body">
                  <div class="form-check form-switch mb-3">
                    <input class="form-check-input" type="checkbox" id="googleEnabled" ${this.config.googleAdSense.enabled ? 'checked' : ''}>
                    <label class="form-check-label" for="googleEnabled">
                      تفعيل Google AdSense
                    </label>
                  </div>
                  <div class="mb-3">
                    <label class="form-label">معرف الناشر (Publisher ID)</label>
                    <input type="text" class="form-control" id="googleAdUnitId" 
                           placeholder="ca-pub-1234567890123456" 
                           value="${this.config.googleAdSense.adUnitId}">
                    <div class="form-text">يمكنك الحصول على هذا المعرف من لوحة تحكم Google AdSense</div>
                  </div>
                  <div class="row">
                    <div class="col-md-6">
                      <label class="form-label">الإيرادات لكل مشاهدة</label>
                      <input type="number" class="form-control" id="googleRevenuePerView" 
                             step="0.001" value="${this.config.googleAdSense.revenuePerView}">
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">الإيرادات لكل نقرة</label>
                      <input type="number" class="form-control" id="googleRevenuePerClick" 
                             step="0.001" value="${this.config.googleAdSense.revenuePerClick}">
                    </div>
                  </div>
                </div>
              </div>

              <!-- Facebook Ads Configuration -->
              <div class="card mb-3">
                <div class="card-header">
                  <h6 class="mb-0">
                    <i class="fab fa-facebook"></i> Facebook Ads
                  </h6>
                </div>
                <div class="card-body">
                  <div class="form-check form-switch mb-3">
                    <input class="form-check-input" type="checkbox" id="facebookEnabled" ${this.config.facebookAds.enabled ? 'checked' : ''}>
                    <label class="form-check-label" for="facebookEnabled">
                      تفعيل Facebook Ads
                    </label>
                  </div>
                  <div class="mb-3">
                    <label class="form-label">معرف Pixel</label>
                    <input type="text" class="form-control" id="facebookAdUnitId" 
                           placeholder="123456789012345" 
                           value="${this.config.facebookAds.adUnitId}">
                    <div class="form-text">يمكنك الحصول على هذا المعرف من Facebook Business Manager</div>
                  </div>
                  <div class="row">
                    <div class="col-md-6">
                      <label class="form-label">الإيرادات لكل مشاهدة</label>
                      <input type="number" class="form-control" id="facebookRevenuePerView" 
                             step="0.001" value="${this.config.facebookAds.revenuePerView}">
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">الإيرادات لكل نقرة</label>
                      <input type="number" class="form-control" id="facebookRevenuePerClick" 
                             step="0.001" value="${this.config.facebookAds.revenuePerClick}">
                    </div>
                  </div>
                </div>
              </div>

              <!-- Custom Ads Configuration -->
              <div class="card mb-3">
                <div class="card-header">
                  <h6 class="mb-0">
                    <i class="fas fa-cog"></i> الإعلانات المخصصة
                  </h6>
                </div>
                <div class="card-body">
                  <div class="form-check form-switch mb-3">
                    <input class="form-check-input" type="checkbox" id="customEnabled" ${this.config.customAds.enabled ? 'checked' : ''}>
                    <label class="form-check-label" for="customEnabled">
                      تفعيل الإعلانات المخصصة
                    </label>
                  </div>
                  <div class="row">
                    <div class="col-md-6">
                      <label class="form-label">الإيرادات لكل مشاهدة</label>
                      <input type="number" class="form-control" id="customRevenuePerView" 
                             step="0.001" value="${this.config.customAds.revenuePerView}">
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">الإيرادات لكل نقرة</label>
                      <input type="number" class="form-control" id="customRevenuePerClick" 
                             step="0.001" value="${this.config.customAds.revenuePerClick}">
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إلغاء</button>
            <button type="button" class="btn btn-primary" onclick="window.adsMonetizationSetup.saveSetup()">
              <i class="fas fa-save"></i> حفظ الإعدادات
            </button>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    const bootstrapModal = new bootstrap.Modal(modal);
    bootstrapModal.show();
    
    // Remove modal from DOM after it's hidden
    modal.addEventListener('hidden.bs.modal', () => {
      document.body.removeChild(modal);
    });
  }

  // Save setup configuration
  saveSetup() {
    // Collect form data
    this.config.googleAdSense.enabled = document.getElementById('googleEnabled').checked;
    this.config.googleAdSense.adUnitId = document.getElementById('googleAdUnitId').value;
    this.config.googleAdSense.revenuePerView = parseFloat(document.getElementById('googleRevenuePerView').value);
    this.config.googleAdSense.revenuePerClick = parseFloat(document.getElementById('googleRevenuePerClick').value);

    this.config.facebookAds.enabled = document.getElementById('facebookEnabled').checked;
    this.config.facebookAds.adUnitId = document.getElementById('facebookAdUnitId').value;
    this.config.facebookAds.revenuePerView = parseFloat(document.getElementById('facebookRevenuePerView').value);
    this.config.facebookAds.revenuePerClick = parseFloat(document.getElementById('facebookRevenuePerClick').value);

    this.config.customAds.enabled = document.getElementById('customEnabled').checked;
    this.config.customAds.revenuePerView = parseFloat(document.getElementById('customRevenuePerView').value);
    this.config.customAds.revenuePerClick = parseFloat(document.getElementById('customRevenuePerClick').value);

    // Save configuration
    this.saveConfiguration();

    // Update ads system configuration
    if (window.adsSystem) {
      window.adsSystem.adNetworks = {
        google: this.config.googleAdSense,
        facebook: this.config.facebookAds,
        custom: this.config.customAds
      };
      console.log('✅ Ads system configuration updated');
    }

    // Show success message
    this.showSuccessMessage();

    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('adsSetupModal'));
    if (modal) {
      modal.hide();
    }
  }

  // Show success message
  showSuccessMessage() {
    const message = document.createElement('div');
    message.className = 'alert alert-success position-fixed';
    message.style.cssText = `
      top: 20px;
      right: 20px;
      z-index: 10000;
      min-width: 300px;
      animation: slideInRight 0.5s ease-out;
    `;
    message.innerHTML = `
      <i class="fas fa-check-circle"></i>
      تم حفظ إعدادات الإعلانات بنجاح!
    `;
    
    document.body.appendChild(message);
    
    // Remove message after 3 seconds
    setTimeout(() => {
      if (message.parentNode) {
        message.parentNode.removeChild(message);
      }
    }, 3000);
  }

  // Test ads system
  testAdsSystem() {
    if (window.adsSystem) {
      console.log('🧪 Testing ads system...');
      window.adsSystem.displayAd('banner');
      return true;
    } else {
      console.error('❌ Ads system not available');
      return false;
    }
  }

  // Get configuration summary
  getConfigurationSummary() {
    return {
      totalRevenue: this.calculatePotentialRevenue(),
      adNetworks: Object.keys(this.config).filter(key => this.config[key].enabled),
      status: 'configured'
    };
  }

  // Calculate potential revenue
  calculatePotentialRevenue() {
    let totalRevenue = 0;
    
    if (this.config.googleAdSense.enabled) {
      totalRevenue += this.config.googleAdSense.revenuePerView * 100; // 100 views
      totalRevenue += this.config.googleAdSense.revenuePerClick * 5; // 5 clicks
    }
    
    if (this.config.facebookAds.enabled) {
      totalRevenue += this.config.facebookAds.revenuePerView * 100;
      totalRevenue += this.config.facebookAds.revenuePerClick * 5;
    }
    
    if (this.config.customAds.enabled) {
      totalRevenue += this.config.customAds.revenuePerView * 100;
      totalRevenue += this.config.customAds.revenuePerClick * 5;
    }
    
    return totalRevenue;
  }
}

// Initialize the setup
window.adsMonetizationSetup = new AdsMonetizationSetup();

// Auto-initialize when script is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Check if setup is needed
  const savedConfig = localStorage.getItem('durrah_ads_config');
  if (!savedConfig) {
    console.log('🎯 Ads monetization setup needed');
    // Uncomment the line below to auto-show setup modal
    // window.adsMonetizationSetup.init();
  }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { AdsMonetizationSetup };
} 