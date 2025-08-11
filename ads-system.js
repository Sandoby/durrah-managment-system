// Ads System for Durrah Clinic Management System
// This script handles ads display and management for free membership users

class AdsSystem {
  constructor() {
    this.isEnabled = false;
    this.adDisplayCount = 0;
    this.lastAdDisplay = null;
    this.adInterval = 30 * 60 * 1000; // 30 minutes
    this.adProvider = 'media.net'; // or 'placeholder', 'amazon', 'direct'
    this.mediaNetAdUnits = {
      header: 'div-gpt-ad-1234567890', // Replace with your actual Media.net ad unit ID
      sidebar: 'div-gpt-ad-0987654321', // Replace with your actual Media.net ad unit ID
      footer: 'div-gpt-ad-1122334455'   // Replace with your actual Media.net ad unit ID
    };
    this.init();
  }

  init() {
    console.log('📊 Ads System: Initializing with Media.net...');
    
    // Load Media.net script
    this.loadMediaNetScript();
    
    // Wait for dual-option-manager to be ready
    this.waitForDualOptionManager();
  }

  loadMediaNetScript() {
    // Check if Media.net script is already loaded
    if (window._mNHandle) {
      console.log('✅ Media.net script already loaded');
      return;
    }

    console.log('📥 Loading Media.net script...');
    
    // Load Media.net script
    const mediaNetScript = document.createElement('script');
    mediaNetScript.src = '//pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
    mediaNetScript.async = true;
    mediaNetScript.crossOrigin = 'anonymous';
    document.head.appendChild(mediaNetScript);
    
    // Add Media.net specific script
    const mediaNetAdScript = document.createElement('script');
    mediaNetAdScript.innerHTML = `
      window._mNHandle = window._mNHandle || {};
      window._mNHandle.queue = window._mNHandle.queue || [];
      medianet_versionId = "3121199";
    `;
    document.head.appendChild(mediaNetAdScript);
    
    console.log('✅ Media.net script loaded successfully');
  }

  waitForDualOptionManager() {
    if (window.dualOptionManager) {
      console.log('✅ DualOptionManager found, proceeding with ads initialization');
      this.checkAdStatus();
      this.setupAdSchedule();
      this.setupAdPlacements();
    } else {
      console.log('⏳ Waiting for DualOptionManager to be ready...');
      setTimeout(() => {
        this.waitForDualOptionManager();
      }, 100);
    }
  }

  checkAdStatus() {
    // Check dual-option-manager first
    if (window.dualOptionManager) {
      const currentMode = window.dualOptionManager.getCurrentMode();
      if (currentMode && currentMode.mode === 'ad_supported') {
        this.isEnabled = true;
        console.log('✅ Ads System: Enabled for ad_supported mode via DualOptionManager');
        return;
      }
    }
    
    // Fallback to localStorage check
    const currentMode = localStorage.getItem('durrah_app_mode') || 'trial';
    const subscriptionStatus = localStorage.getItem('durrah_subscription_status') || 'active';
    
    // Enable ads for ad_supported mode and when subscription is not premium
    if (currentMode === 'ad_supported' || (currentMode === 'trial' && subscriptionStatus !== 'active')) {
      this.isEnabled = true;
      console.log('✅ Ads System: Enabled for', currentMode, 'mode');
    } else {
      this.isEnabled = false;
      console.log('🚫 Ads System: Disabled for', currentMode, 'mode');
    }
  }

  setupAdSchedule() {
    if (!this.isEnabled) {
      console.log('🚫 Ads System: Ads disabled, skipping schedule setup');
      return;
    }
    
    console.log('📅 Ads System: Setting up ad schedule');
    
    // Check if it's time to show an ad
    const now = new Date();
    const lastAd = this.lastAdDisplay ? new Date(this.lastAdDisplay) : null;
    
    if (!lastAd || (now - lastAd) > this.adInterval) {
      console.log('🕒 Ads System: Time to show an ad');
      this.displayAd();
    }
    
    // Schedule next ad check - but only if not already scheduled
    if (!this.scheduleInterval) {
      this.scheduleInterval = setInterval(() => {
        this.checkAdStatus();
        if (this.isEnabled) {
          console.log('🕒 Ads System: Scheduled ad check - showing ad');
          this.displayAd();
        }
      }, this.adInterval);
    }
  }

  setupAdPlacements() {
    if (!this.isEnabled) return;
    
    console.log('📍 Ads System: Setting up ad placements');
    
    // Add ad placeholders in strategic locations
    this.addAdPlaceholder('header', 'Header Ad');
    this.addAdPlaceholder('sidebar', 'Sidebar Ad');
    this.addAdPlaceholder('footer', 'Footer Ad');
  }

  addAdPlaceholder(location, title) {
    const placeholder = document.createElement('div');
    placeholder.className = `ad-placeholder ${location}-ad`;
    placeholder.innerHTML = `
      <div class="ad-container ${location}-ad" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px; border-radius: 8px; text-align: center; margin: 10px 0;">
        <h6 style="margin: 0 0 5px 0;">${title}</h6>
        <p style="margin: 0; font-size: 12px;">Ad space for premium features</p>
      </div>
    `;
    
    const targetElement = document.querySelector(`.${location}-container`) || 
                         document.querySelector('.main-container') || 
                         document.body;
    targetElement.appendChild(placeholder);
    
    console.log(`📍 Ads System: Added ${location} ad placeholder`);
  }

  displayAd() {
    if (!this.isEnabled) {
      console.log('🚫 Ads System: Ads disabled, skipping display');
      return;
    }
    
    console.log('📊 Ads System: Displaying ad');
    
    const adTypes = ['banner', 'sponsored_content', 'upgrade_prompt'];
    const randomAd = adTypes[Math.floor(Math.random() * adTypes.length)];
    
    this.showAd(randomAd);
    
    this.lastAdDisplay = new Date().toISOString();
    this.adDisplayCount++;
    localStorage.setItem('durrah_last_ad_display', this.lastAdDisplay);
    localStorage.setItem('durrah_ad_display_count', this.adDisplayCount.toString());
    
    console.log(`📊 Ads System: Ad displayed (${randomAd}), count: ${this.adDisplayCount}`);
  }

  showAd(adType) {
    const adContainer = this.createAdContainer();
    
    switch(adType) {
      case 'banner':
        this.showBannerAd(adContainer);
        break;
      case 'sponsored_content':
        this.showSponsoredContent(adContainer);
        break;
      case 'upgrade_prompt':
        this.showUpgradePrompt(adContainer);
        break;
    }
  }

  createAdContainer() {
    let adContainer = document.getElementById('ad-container');
    if (!adContainer) {
      adContainer = document.createElement('div');
      adContainer.id = 'ad-container';
      adContainer.className = 'ad-container';
      adContainer.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        width: 300px;
        background: white;
        border: 1px solid #ddd;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        padding: 15px;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      `;
      document.body.appendChild(adContainer);
    }
    return adContainer;
  }

  showBannerAd(container) {
    // Check if Media.net is available and we have ad units
    if (this.adProvider === 'media.net' && window._mNHandle && this.mediaNetAdUnits.header) {
      this.showMediaNetAd(container, this.mediaNetAdUnits.header, '728x90');
    } else {
      // Fallback to placeholder ad
      this.showPlaceholderBannerAd(container);
    }
  }

  showMediaNetAd(container, adUnitId, size = '300x250') {
    console.log(`📊 Media.net: Showing ad with unit ID: ${adUnitId}`);
    
    const adHtml = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <span style="font-size: 12px; color: #666;">Media.net Ad</span>
        <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; cursor: pointer; font-size: 18px;">×</button>
      </div>
      <div id="${adUnitId}" style="min-height: ${size === '728x90' ? '90px' : '250px'}; background: #f8f9fa; border: 1px solid #dee2e6; border-radius: 4px; display: flex; align-items: center; justify-content: center;">
        <script type="text/javascript">
          try {
            window._mNHandle.queue.push(function (){
              window._mNDetails.loadTag("${adUnitId}", "${size}", "${adUnitId}");
            });
          }
          catch (error) {
            console.log('Media.net ad loading error:', error);
            document.getElementById('${adUnitId}').innerHTML = '<p style="color: #666; margin: 0;">Loading ad...</p>';
          }
        </script>
        <p style="color: #666; margin: 0;">Loading Media.net ad...</p>
      </div>
    `;
    
    container.innerHTML = adHtml;
    
    // Auto-remove after 30 seconds for Media.net ads
    setTimeout(() => {
      if (container.parentElement) {
        container.remove();
      }
    }, 30000);
  }

  showPlaceholderBannerAd(container) {
    const ads = [
      {
        title: 'Medical Equipment Specialists',
        description: 'Premium medical devices for your clinic',
        cta: 'Learn More',
        url: '#'
      },
      {
        title: 'Healthcare Software Solutions',
        description: 'Streamline your practice management',
        cta: 'Explore',
        url: '#'
      },
      {
        title: 'Pharmaceutical Supplies',
        description: 'Quality medications and supplies',
        cta: 'Shop Now',
        url: '#'
      }
    ];

    const randomAd = ads[Math.floor(Math.random() * ads.length)];
    
    container.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <span style="font-size: 12px; color: #666;">Sponsored</span>
        <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; cursor: pointer; font-size: 18px;">×</button>
      </div>
      <h4 style="margin: 0 0 5px 0; color: #333;">${randomAd.title}</h4>
      <p style="margin: 0 0 10px 0; color: #666; font-size: 14px;">${randomAd.description}</p>
      <button onclick="window.open('${randomAd.url}', '_blank')" style="background: #007bff; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
        ${randomAd.cta}
      </button>
    `;

    // Auto-remove after 10 seconds
    setTimeout(() => {
      if (container.parentElement) {
        container.remove();
      }
    }, 10000);
  }

  showSponsoredContent(container) {
    // Check if Media.net is available and we have ad units
    if (this.adProvider === 'media.net' && window._mNHandle && this.mediaNetAdUnits.sidebar) {
      this.showMediaNetAd(container, this.mediaNetAdUnits.sidebar, '300x250');
    } else {
      // Fallback to placeholder content
      this.showPlaceholderSponsoredContent(container);
    }
  }

  showPlaceholderSponsoredContent(container) {
    const content = [
      {
        title: 'Healthcare Management Tips',
        description: '5 ways to improve patient satisfaction',
        cta: 'Read More'
      },
      {
        title: 'Medical Technology Trends',
        description: 'Latest innovations in healthcare software',
        cta: 'Learn More'
      }
    ];

    const randomContent = content[Math.floor(Math.random() * content.length)];
    
    container.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <span style="font-size: 12px; color: #666;">Sponsored Content</span>
        <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; cursor: pointer; font-size: 18px;">×</button>
      </div>
      <h4 style="margin: 0 0 5px 0; color: #333;">${randomContent.title}</h4>
      <p style="margin: 0 0 10px 0; color: #666; font-size: 14px;">${randomContent.description}</p>
      <button onclick="this.parentElement.parentElement.remove()" style="background: #28a745; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
        ${randomContent.cta}
      </button>
    `;

    setTimeout(() => {
      if (container.parentElement) {
        container.remove();
      }
    }, 15000);
  }

  showUpgradePrompt(container) {
    container.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <span style="font-size: 12px; color: #666;">Upgrade to Premium</span>
        <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; cursor: pointer; font-size: 18px;">×</button>
      </div>
      <h4 style="margin: 0 0 5px 0; color: #333;">🚀 Upgrade to Premium</h4>
      <p style="margin: 0 0 10px 0; color: #666; font-size: 14px;">Remove ads and unlock unlimited features</p>
      <div style="display: flex; gap: 10px;">
        <button onclick="if(window.dualOptionManager) window.dualOptionManager.upgradeToPremium()" style="background: #007bff; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; flex: 1;">
          Upgrade Now
        </button>
        <button onclick="this.parentElement.parentElement.remove()" style="background: #6c757d; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
          Later
        </button>
      </div>
    `;

    setTimeout(() => {
      if (container.parentElement) {
        container.remove();
      }
    }, 20000);
  }

  enableAds() {
    this.isEnabled = true;
    console.log('✅ Ads System: Ads enabled');
    this.setupAdPlacements();
    this.displayAd();
    this.setupAdSchedule();
  }

  disableAds() {
    this.isEnabled = false;
    console.log('🚫 Ads System: Ads disabled');
    const adContainers = document.querySelectorAll('.ad-container, .ad-placeholder');
    adContainers.forEach(container => container.remove());
  }

  showRevenueDashboard() {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'revenueDashboardModal';
    modal.innerHTML = `
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">💰 لوحة الإيرادات</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="row">
              <div class="col-md-6">
                <div class="card">
                  <div class="card-body">
                    <h6 class="card-title">📊 إحصائيات الإعلانات</h6>
                    <p>عدد الإعلانات المعروضة: ${this.adDisplayCount}</p>
                    <p>آخر إعلان: ${this.lastAdDisplay ? new Date(this.lastAdDisplay).toLocaleString('ar-EG') : 'لا يوجد'}</p>
                    <p>الحالة: ${this.isEnabled ? 'مفعلة' : 'معطلة'}</p>
                    <p>مزود الإعلانات: ${this.adProvider}</p>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="card">
                  <div class="card-body">
                    <h6 class="card-title">⚙️ إعدادات الإعلانات</h6>
                    <p>الحالة: ${this.isEnabled ? 'مفعلة' : 'معطلة'}</p>
                    <p>الفاصل الزمني: ${this.adInterval / (1000 * 60)} دقيقة</p>
                    <button onclick="window.adsSystem.testAd()" class="btn btn-primary btn-sm">اختبار الإعلان</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    new bootstrap.Modal(modal).show();
  }

  testAd() {
    console.log('🧪 Ads System: Testing ad display...');
    if (this.isEnabled) {
      this.displayAd();
      alert('✅ تم عرض إعلان تجريبي بنجاح!');
    } else {
      alert('🚫 نظام الإعلانات معطل حالياً');
    }
  }

  forceEnableAds() {
    console.log('🧪 Ads System: Force enabling ads for testing...');
    this.isEnabled = true;
    localStorage.setItem('durrah_app_mode', 'ad_supported');
    this.setupAdPlacements();
    this.displayAd();
    this.setupAdSchedule();
  }
}

window.adsSystem = new AdsSystem(); 