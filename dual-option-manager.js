// Dual-Option Manager for Durrah Clinic Management System
class DualOptionManager {
  constructor() {
    this.currentMode = localStorage.getItem('durrah_app_mode') || 'trial';
    this.licenseKey = localStorage.getItem('durrah_license_key');
    this.subscriptionTier = localStorage.getItem('durrah_subscription_tier') || 'trial';
    this.subscriptionType = localStorage.getItem('durrah_subscription_type') || 'trial';
    this.adRevenue = 0;
    this.lastAdDisplay = localStorage.getItem('durrah_last_ad_display');
    this.adDisplayCount = parseInt(localStorage.getItem('durrah_ad_display_count') || '0');
    
    // Enhanced subscription tracking
    this.subscriptionStartDate = localStorage.getItem('durrah_subscription_start_date');
    this.subscriptionEndDate = localStorage.getItem('durrah_subscription_end_date');
    this.subscriptionStatus = localStorage.getItem('durrah_subscription_status') || 'active';
    this.lastValidationDate = localStorage.getItem('durrah_last_validation_date');
    
    // Security features
    this.encryptionKey = 'durrah-clinic-2024-secure-key';
    this.validationInterval = 24 * 60 * 60 * 1000; // 24 hours
    
    this.init();
  }

  init() {
    this.setupAdSystem();
    this.checkLicenseStatus();
    this.setupUpgradePrompts();
    this.validateSubscriptionDates();
    this.setupSecurityValidation();
  }

  // Enhanced subscription date validation - IMMEDIATE EXPIRATION
  validateSubscriptionDates() {
    const now = new Date();
    
    // Check if subscription has expired - IMMEDIATE EXPIRATION
    if (this.subscriptionEndDate) {
      const endDate = new Date(this.subscriptionEndDate);
      if (now >= endDate && this.subscriptionStatus === 'active') {
        console.log('⚠️ Subscription expired immediately, switching to ad-supported mode');
        this.subscriptionStatus = 'expired';
        localStorage.setItem('durrah_subscription_status', 'expired');
        this.handleSubscriptionExpired();
        return; // Exit immediately after handling expiration
      }
    }
    
    // Check trial expiration - IMMEDIATE EXPIRATION
    if (this.currentMode === 'trial' && this.subscriptionStartDate) {
      const startDate = new Date(this.subscriptionStartDate);
      const trialEndDate = new Date(startDate.getTime() + (30 * 24 * 60 * 60 * 1000)); // 30 days
      
      if (now >= trialEndDate) {
        console.log('⚠️ Trial expired immediately, switching to ad-supported mode');
        this.handleTrialExpired();
        return; // Exit immediately after handling expiration
      }
    }
  }

  // Handle subscription expiration - IMMEDIATE SWITCH
  handleSubscriptionExpired() {
    console.log('⚠️ Subscription expired, switching to ad-supported mode immediately');
    this.currentMode = 'ad_supported';
    this.subscriptionType = 'ad_supported';
    this.subscriptionStatus = 'expired';
    
    // Clear premium subscription data
    localStorage.setItem('durrah_app_mode', 'ad_supported');
    localStorage.setItem('durrah_subscription_type', 'ad_supported');
    localStorage.setItem('durrah_subscription_status', 'expired');
    localStorage.removeItem('durrah_license_key');
    localStorage.removeItem('durrah_license_issue_date');
    localStorage.removeItem('durrah_license_expiry_date');
    localStorage.removeItem('durrah_license_subscription_type');
    
    // Enable ads system immediately
    if (window.adsSystem) {
      window.adsSystem.enableAds();
    }
    
    // Show expiration notification
    this.showSubscriptionExpiredModal();
  }

  // Handle trial expiration - IMMEDIATE SWITCH
  handleTrialExpired() {
    console.log('⚠️ Trial expired, switching to ad-supported mode immediately');
    this.currentMode = 'ad_supported';
    this.subscriptionType = 'ad_supported';
    this.subscriptionStatus = 'expired';
    
    // Clear trial data
    localStorage.setItem('durrah_app_mode', 'ad_supported');
    localStorage.setItem('durrah_subscription_type', 'ad_supported');
    localStorage.setItem('durrah_subscription_status', 'expired');
    localStorage.removeItem('durrah_trial_start_date');
    
    // Enable ads system immediately
    if (window.adsSystem) {
      window.adsSystem.enableAds();
    }
    
    // Show trial expired notification
    this.showTrialExpiredModal();
  }

  // Setup security validation
  setupSecurityValidation() {
    const now = new Date();
    const lastValidation = this.lastValidationDate ? new Date(this.lastValidationDate) : null;
    
    // Validate subscription every 24 hours
    if (!lastValidation || (now - lastValidation) > this.validationInterval) {
      this.performSecurityValidation();
      localStorage.setItem('durrah_last_validation_date', now.toISOString());
    }
  }

  // Perform security validation
  performSecurityValidation() {
    try {
      // Validate license if premium
      if (this.currentMode.startsWith('premium_') && this.licenseKey) {
        const validation = this.validateLicense();
        if (!validation.valid) {
          console.warn('⚠️ License validation failed:', validation.reason);
          this.handleInvalidLicense(validation.reason);
        }
      }
      
      // Check for tampering
      if (this.detectTampering()) {
        console.warn('⚠️ Potential tampering detected');
        this.handleTampering();
      }
    } catch (error) {
      console.error('❌ Security validation error:', error);
    }
  }

  // Detect tampering
  detectTampering() {
    // Check if critical subscription data has been modified
    const storedMode = localStorage.getItem('durrah_app_mode');
    const storedType = localStorage.getItem('durrah_subscription_type');
    
    if (storedMode !== this.currentMode || storedType !== this.subscriptionType) {
      return true;
    }
    
    // Check if dates are valid
    if (this.subscriptionStartDate && this.subscriptionEndDate) {
      const startDate = new Date(this.subscriptionStartDate);
      const endDate = new Date(this.subscriptionEndDate);
      
      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime()) || startDate > endDate) {
        return true;
      }
    }
    
    return false;
  }

  // Handle tampering
  handleTampering() {
    console.warn('⚠️ Tampering detected, resetting to trial mode');
    this.resetToTrialMode();
  }

  // Reset to trial mode
  resetToTrialMode() {
    this.currentMode = 'trial';
    this.subscriptionType = 'trial';
    this.subscriptionStatus = 'active';
    this.licenseKey = null;
    
    // Clear all subscription data
    localStorage.removeItem('durrah_license_key');
    localStorage.removeItem('durrah_subscription_tier');
    localStorage.removeItem('durrah_subscription_start_date');
    localStorage.removeItem('durrah_subscription_end_date');
    localStorage.removeItem('durrah_subscription_status');
    
    // Set trial start date
    const trialStart = new Date().toISOString();
    localStorage.setItem('durrah_trial_start', trialStart);
    localStorage.setItem('durrah_subscription_start_date', trialStart);
    
    // Update current mode
    localStorage.setItem('durrah_app_mode', 'trial');
    localStorage.setItem('durrah_subscription_type', 'trial');
    localStorage.setItem('durrah_subscription_status', 'active');
    
    this.showTamperingAlert();
  }

  // Show tampering alert
  showTamperingAlert() {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'tamperingAlertModal';
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-danger text-white">
            <h5 class="modal-title">⚠️ تنبيه أمني</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="alert alert-danger">
              <h6>تم اكتشاف محاولة تعديل على بيانات الاشتراك</h6>
              <p>تم إعادة تعيين النظام إلى الوضع التجريبي لأسباب أمنية.</p>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">فهمت</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    new bootstrap.Modal(modal).show();
  }

  // Check current app mode and features
  getCurrentMode() {
    return {
      mode: this.currentMode,
      isPremium: this.currentMode.startsWith('premium_'),
      isAdSupported: this.currentMode === 'ad_supported',
      isTrial: this.currentMode === 'trial',
      subscriptionType: this.subscriptionType,
      subscriptionStatus: this.subscriptionStatus,
      startDate: this.subscriptionStartDate,
      endDate: this.subscriptionEndDate
    };
  }

  // Get subscription dates
  getSubscriptionDates() {
    return {
      startDate: this.subscriptionStartDate ? new Date(this.subscriptionStartDate) : null,
      endDate: this.subscriptionEndDate ? new Date(this.subscriptionEndDate) : null,
      daysRemaining: this.getDaysRemaining(),
      isExpired: this.isSubscriptionExpired()
    };
  }

  // Get days remaining
  getDaysRemaining() {
    if (!this.subscriptionEndDate) return null;
    
    const endDate = new Date(this.subscriptionEndDate);
    const now = new Date();
    const diffTime = endDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return Math.max(0, diffDays);
  }

  // Check if subscription is expired
  isSubscriptionExpired() {
    if (!this.subscriptionEndDate) return false;
    
    const endDate = new Date(this.subscriptionEndDate);
    const now = new Date();
    
    return now > endDate;
  }

  // Enhanced subscription activation
  activateSubscription(subscriptionType, licenseKey = null, duration = null) {
    const now = new Date();
    let endDate = null;
    
    // Calculate end date based on subscription type
    switch (subscriptionType) {
      case 'premium_monthly':
        endDate = new Date(now.getTime() + (30 * 24 * 60 * 60 * 1000));
        break;
      case 'premium_annual':
        endDate = new Date(now.getTime() + (365 * 24 * 60 * 60 * 1000));
        break;
      case 'premium_lifetime':
        endDate = new Date(now.getTime() + (100 * 365 * 24 * 60 * 60 * 1000)); // 100 years
        break;
      case 'ad_supported':
        endDate = null; // No expiration for ad-supported
        break;
      case 'trial':
        endDate = new Date(now.getTime() + (30 * 24 * 60 * 60 * 1000));
        break;
    }
    
    // Update subscription data
    this.currentMode = subscriptionType;
    this.subscriptionType = subscriptionType;
    this.subscriptionStatus = 'active';
    this.subscriptionStartDate = now.toISOString();
    this.subscriptionEndDate = endDate ? endDate.toISOString() : null;
    
    if (licenseKey) {
      this.licenseKey = licenseKey;
    }
    
    // Save to localStorage
    localStorage.setItem('durrah_app_mode', subscriptionType);
    localStorage.setItem('durrah_subscription_type', subscriptionType);
    localStorage.setItem('durrah_subscription_status', 'active');
    localStorage.setItem('durrah_subscription_start_date', this.subscriptionStartDate);
    if (this.subscriptionEndDate) {
      localStorage.setItem('durrah_subscription_end_date', this.subscriptionEndDate);
    }
    if (licenseKey) {
      localStorage.setItem('durrah_license_key', licenseKey);
    }
    
    // Handle ads system based on subscription type
    if (window.adsSystem) {
      if (subscriptionType === 'ad_supported') {
        window.adsSystem.enableAds();
      } else {
        window.adsSystem.disableAds();
      }
    }
    
    console.log('✅ Subscription activated:', {
      type: subscriptionType,
      startDate: this.subscriptionStartDate,
      endDate: this.subscriptionEndDate,
      daysRemaining: this.getDaysRemaining()
    });
    
    return true;
  }

  // Get features based on current mode
  getFeaturesByMode() {
    const features = {
      trial: {
        maxDoctors: 2,
        maxPatients: 50,
        features: ['basic_patient_management', 'appointment_scheduling'],
        duration: 30,
        price: 0,
        ads: false
      },
      ad_supported: {
        maxDoctors: 3,
        maxPatients: 100,
        features: ['basic_patient_management', 'appointment_scheduling', 'basic_financial', 'multi_language'],
        price: 0,
        ads: true,
        adFrequency: 'moderate'
      },
      premium_monthly: {
        maxDoctors: -1,
        maxPatients: -1,
        features: ['all_features', 'basic_patient_management', 'appointment_scheduling', 'basic_financial', 'multi_language'],
        price: 100,
        ads: false,
        duration: 30
      },
      premium_annual: {
        maxDoctors: -1,
        maxPatients: -1,
        features: ['all_features', 'advanced_patient_management', 'appointment_scheduling', 'financial_management', 'multi_language', 'calendar_sync'],
        price: 750,
        ads: false,
        duration: 365
      },
      premium_lifetime: {
        maxDoctors: -1,
        maxPatients: -1,
        features: ['all_features', 'custom_integrations', 'white_label', 'dedicated_support'],
        price: 2000,
        ads: false,
        duration: -1
      }
    };
    return features[this.currentMode] || features.trial;
  }

  // Check if feature is available
  hasFeature(featureName) {
    const features = this.getFeaturesByMode();
    return features.features.includes(featureName) || features.features.includes('all_features');
  }

  // Check if user can add more doctors
  canAddDoctor() {
    const features = this.getFeaturesByMode();
    if (features.maxDoctors === -1) return true;
    const currentDoctors = this.getCurrentDoctorsCount();
    return currentDoctors < features.maxDoctors;
  }

  // Check if user can add a doctor and show upgrade message if not
  checkCanAddDoctor() {
    if (this.canAddDoctor()) {
      return { canAdd: true };
    } else {
      const currentDoctors = this.getCurrentDoctorsCount();
      const maxDoctors = this.getFeaturesByMode().maxDoctors;
      return {
        canAdd: false,
        currentDoctors: currentDoctors,
        maxDoctors: maxDoctors,
        message: `لا يمكنك إضافة المزيد من الأطباء. الحد الأقصى المسموح في النسخة المجانية هو ${maxDoctors} أطباء. يرجى الترقية إلى النسخة المميزة لإضافة أطباء غير محدود.`
      };
    }
  }

  // Check if user can add more patients
  canAddPatient() {
    const features = this.getFeaturesByMode();
    if (features.maxPatients === -1) return true;
    const currentPatients = this.getCurrentPatientsCount();
    return currentPatients < features.maxPatients;
  }

  // Get current doctors count
  getCurrentDoctorsCount() {
    const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    return doctors.length;
  }

  // Get current patients count
  getCurrentPatientsCount() {
    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
    return patients.length;
  }

  setupAdSystem() {
    if (this.currentMode === 'ad_supported') {
      console.log('📊 DualOptionManager: Setting up ads system for ad_supported mode');
      
      // Initialize ads system if available
      if (window.adsSystem) {
        window.adsSystem.enableAds();
        console.log('✅ DualOptionManager: Ads system enabled via adsSystem');
      } else {
        // Fallback to internal ads system
        console.log('⚠️ DualOptionManager: adsSystem not available, using internal ads');
        this.scheduleAds();
        this.setupAdPlacements();
      }
    } else {
      // Disable ads for premium users
      if (window.adsSystem) {
        window.adsSystem.disableAds();
        console.log('🚫 DualOptionManager: Ads system disabled for premium mode');
      }
    }
  }

  // Schedule ads for ad-supported users
  scheduleAds() {
    const now = new Date();
    const lastAd = this.lastAdDisplay ? new Date(this.lastAdDisplay) : null;
    const adInterval = 30 * 60 * 1000; // 30 minutes

    if (!lastAd || (now - lastAd) > adInterval) {
      this.displayAd();
    }
  }

  // Display ads in appropriate locations
  displayAd() {
    if (this.currentMode !== 'ad_supported') return;

    const adTypes = [
      'banner',
      'sponsored_content',
      'upgrade_prompt'
    ];

    const randomAd = adTypes[Math.floor(Math.random() * adTypes.length)];
    this.showAd(randomAd);
    
    // Update ad display tracking
    this.lastAdDisplay = new Date().toISOString();
    this.adDisplayCount++;
    localStorage.setItem('durrah_last_ad_display', this.lastAdDisplay);
    localStorage.setItem('durrah_ad_display_count', this.adDisplayCount.toString());
  }

  // Show different types of ads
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

  // Create ad container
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

  // Show banner ad
  showBannerAd(container) {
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

  // Show sponsored content
  showSponsoredContent(container) {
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

  // Show upgrade prompt
  showUpgradePrompt(container) {
    container.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <span style="font-size: 12px; color: #666;">Upgrade to Premium</span>
        <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; cursor: pointer; font-size: 18px;">×</button>
      </div>
      <h4 style="margin: 0 0 5px 0; color: #333;">🚀 Upgrade to Premium</h4>
      <p style="margin: 0 0 10px 0; color: #666; font-size: 14px;">Remove ads and unlock unlimited features</p>
      <div style="display: flex; gap: 10px;">
        <button onclick="dualOptionManager.upgradeToPremium()" style="background: #007bff; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; flex: 1;">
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

  // Setup ad placements in the UI
  setupAdPlacements() {
    // Add ad placeholders in strategic locations
    this.addAdPlaceholder('sidebar', 'Sidebar Ad');
    this.addAdPlaceholder('dashboard', 'Dashboard Ad');
  }

  // Add ad placeholder
  addAdPlaceholder(location, title) {
    const placeholder = document.createElement('div');
    placeholder.className = `ad-placeholder ${location}-ad`;
    placeholder.innerHTML = `
      <div style="background: #f8f9fa; border: 1px dashed #dee2e6; padding: 20px; text-align: center; border-radius: 8px;">
        <h5 style="margin: 0 0 10px 0; color: #666;">${title}</h5>
        <p style="margin: 0; color: #999; font-size: 12px;">Ad space for premium features</p>
      </div>
    `;
    
    // Find appropriate location and insert
    const targetElement = document.querySelector(`.${location}-container`) || document.body;
    targetElement.appendChild(placeholder);
  }

  // Upgrade to premium
  upgradeToPremium() {
    this.showUpgradeModal();
  }

  // Show upgrade modal with three subscription options
  showUpgradeModal() {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'upgradeModal';
    modal.innerHTML = `
      <div class="modal-dialog modal-xl">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">🚀 ترقية إلى النسخة المميزة</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="row">
              <!-- Monthly Plan -->
              <div class="col-md-4">
                <div class="card text-center h-100">
                  <div class="card-body d-flex flex-column">
                    <h5 class="card-title">الخطة الشهرية</h5>
                    <h2 class="text-primary">100 ج.م</h2>
                    <p class="text-muted">شهرياً</p>
                    <ul class="list-unstyled flex-grow-1">
                      <li>✓ أطباء غير محدود</li>
                      <li>✓ مرضى غير محدود</li>
                      <li>✓ إدارة المرضى الأساسية</li>
                      <li>✓ جدولة المواعيد</li>
                      <li>✓ التقارير المالية الأساسية</li>
                      <li>✓ دعم متعدد اللغات</li>
                      <li>✓ بدون إعلانات</li>
                    </ul>
                    <button class="btn btn-primary" onclick="dualOptionManager.selectPlan('premium_monthly', 'monthly')">اختيار</button>
                  </div>
                </div>
              </div>
              
              <!-- Annual Plan -->
              <div class="col-md-4">
                <div class="card text-center border-primary h-100">
                  <div class="card-body d-flex flex-column">
                    <div class="badge bg-success position-absolute top-0 start-50 translate-middle-x mt-2">الأكثر شعبية</div>
                    <h5 class="card-title">الخطة السنوية</h5>
                    <h2 class="text-primary">750 ج.م</h2>
                    <p class="text-muted">سنوياً (توفير 450 ج.م)</p>
                    <ul class="list-unstyled flex-grow-1">
                      <li>✓ أطباء غير محدود</li>
                      <li>✓ مرضى غير محدود</li>
                      <li>✓ إدارة المرضى المتقدمة</li>
                      <li>✓ التقارير المالية المتقدمة</li>
                      <li>✓ مزامنة التقويم</li>
                      <li>✓ دعم فني مخصص</li>
                      <li>✓ بدون إعلانات</li>
                    </ul>
                    <button class="btn btn-primary" onclick="dualOptionManager.selectPlan('premium_annual', 'annual')">اختيار</button>
                  </div>
                </div>
              </div>
              
              <!-- Lifetime Plan -->
              <div class="col-md-4">
                <div class="card text-center border-warning h-100">
                  <div class="card-body d-flex flex-column">
                    <div class="badge bg-warning position-absolute top-0 start-50 translate-middle-x mt-2">الأفضل قيمة</div>
                    <h5 class="card-title">الخطة مدى الحياة</h5>
                    <h2 class="text-warning">2000 ج.م</h2>
                    <p class="text-muted">دفعة واحدة</p>
                    <ul class="list-unstyled flex-grow-1">
                      <li>✓ أطباء غير محدود</li>
                      <li>✓ مرضى غير محدود</li>
                      <li>✓ جميع الميزات</li>
                      <li>✓ تكامل مخصص</li>
                      <li>✓ دعم مخصص</li>
                      <li>✓ تحديثات مجانية</li>
                      <li>✓ بدون إعلانات</li>
                    </ul>
                    <button class="btn btn-warning" onclick="dualOptionManager.selectPlan('premium_lifetime', 'lifetime')">اختيار</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    new bootstrap.Modal(modal).show();
  }

  // Select plan with subscription type
  selectPlan(plan, subscriptionType) {
    this.currentMode = plan;
    this.subscriptionType = subscriptionType;
    localStorage.setItem('durrah_app_mode', plan);
    localStorage.setItem('durrah_subscription_tier', plan);
    localStorage.setItem('durrah_subscription_type', subscriptionType);
    
    // Remove ads if upgrading to premium
    if (plan.startsWith('premium_')) {
      this.removeAds();
      // Show payment modal for premium plans
      this.showPaymentModal(subscriptionType);
    } else {
      // For free plans, just reload the page
      window.location.reload();
    }
  }

  // Show payment modal
  showPaymentModal(subscriptionType) {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'paymentModal';
    modal.setAttribute('data-bs-backdrop', 'static');
    modal.setAttribute('data-bs-keyboard', 'false');
    
    // Cancel button is functional for all subscription types
    const cancelButtonHtml = '<button type="button" class="btn btn-secondary" onclick="dualOptionManager.cancelPayment()">إلغاء</button>';
    
    modal.innerHTML = `
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">💳 إتمام الدفع - خطة ${this.getSubscriptionTypeName(subscriptionType)}</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="alert alert-info">
              <h6><i class="fas fa-info-circle me-2"></i>تعليمات الدفع:</h6>
              <p class="mb-0">يرجى اتباع الخطوات التالية لإتمام عملية الدفع والحصول على رمز الترخيص.</p>
            </div>
            
            <div class="row">
              <div class="col-md-6">
                <div class="card border-primary">
                  <div class="card-header bg-primary text-white">
                    <h6 class="mb-0"><i class="fas fa-credit-card me-2"></i>معلومات الدفع</h6>
                  </div>
                  <div class="card-body">
                    <div class="mb-3">
                      <label class="form-label fw-bold">رقم الهاتف:</label>
                      <div class="input-group">
                        <input type="text" class="form-control" value="+201062774800" readonly>
                        <button class="btn btn-outline-primary" onclick="navigator.clipboard.writeText('+201062774800')">
                          <i class="fas fa-copy"></i>
                        </button>
                      </div>
                    </div>
                    
                    <div class="mb-3">
                      <label class="form-label fw-bold">نوع المحفظة:</label>
                      <p class="text-muted">محفظة إلكترونية</p>
                    </div>
                    
                    <div class="mb-3">
                      <label class="form-label fw-bold">المبلغ المطلوب:</label>
                      <p class="text-primary fw-bold fs-5">
                        ${this.getPlanPrice(subscriptionType)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="col-md-6">
                <div class="card border-success">
                  <div class="card-header bg-success text-white">
                    <h6 class="mb-0"><i class="fas fa-list-check me-2"></i>خطوات الدفع</h6>
                  </div>
                  <div class="card-body">
                    <ol class="mb-0">
                      <li class="mb-2">أرسل المبلغ المطلوب إلى الرقم: <strong>+201062774800</strong></li>
                      <li class="mb-2">التقط صورة شاشة لإيصال الدفع</li>
                      <li class="mb-2">أرسل الصورة عبر واتساب إلى نفس الرقم: <strong>+201062774800</strong></li>
                      <li class="mb-2">انتظر استلام رمز الترخيص عبر واتساب</li>
                      <li class="mb-2">أدخل رمز الترخيص في الحقل أدناه</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="alert alert-warning mt-3">
              <h6><i class="fas fa-exclamation-triangle me-2"></i>ملاحظة مهمة:</h6>
              <p class="mb-0">يرجى الاحتفاظ بإيصال الدفع حتى يتم تأكيد عملية الدفع وتفعيل الترخيص.</p>
            </div>
            
            <div class="mt-4">
              <label for="licenseCodeInput" class="form-label fw-bold">رمز الترخيص (سيتم إرساله عبر واتساب):</label>
              <input type="text" class="form-control" id="licenseCodeInput" placeholder="أدخل رمز الترخيص هنا بعد استلامه..." maxlength="50">
              <div class="form-text">مثال: MTH-ABC123-DEF456-GHI789-0123</div>
            </div>
            
            <div id="licenseValidationMessage"></div>
          </div>
          <div class="modal-footer">
            ${cancelButtonHtml}
            <button type="button" class="btn btn-success" onclick="dualOptionManager.openWhatsApp()">
              <i class="fab fa-whatsapp me-2"></i>فتح واتساب
            </button>
            <button type="button" class="btn btn-primary" onclick="dualOptionManager.validateAndActivateLicense()">تفعيل الترخيص</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    new bootstrap.Modal(modal).show();
    
    // Focus on input
    setTimeout(() => {
      const input = document.getElementById('licenseCodeInput');
      if (input) input.focus();
    }, 500);
  }

  // Get plan price
  getPlanPrice(subscriptionType) {
    const prices = {
      'monthly': '100 ج.م',
      'annual': '750 ج.م',
      'lifetime': '2000 ج.م'
    };
    return prices[subscriptionType] || '0 ج.م';
  }

  // Open WhatsApp
  openWhatsApp() {
    const phoneNumber = '201062774800';
    const message = encodeURIComponent(`مرحباً، أريد شراء خطة ${this.getSubscriptionTypeName(this.subscriptionType)} لنظام إدارة العيادات.`);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  }

  // Cancel payment
  cancelPayment() {
    // Reset to previous mode
    this.currentMode = localStorage.getItem('durrah_app_mode') || 'trial';
    this.subscriptionType = localStorage.getItem('durrah_subscription_type') || 'trial';
    
    // Close modal
    const modal = document.getElementById('paymentModal');
    if (modal) {
      const bootstrapModal = bootstrap.Modal.getInstance(modal);
      if (bootstrapModal) {
        bootstrapModal.hide();
      }
    }
  }

  // Show license code modal
  showLicenseCodeModal(subscriptionType) {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'licenseCodeModal';
    modal.setAttribute('data-bs-backdrop', 'static');
    modal.setAttribute('data-bs-keyboard', 'false');
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">🔑 إدخال رمز الترخيص</h5>
          </div>
          <div class="modal-body">
            <div class="alert alert-info">
              <h6><i class="fas fa-info-circle me-2"></i>معلومات مهمة:</h6>
              <p class="mb-0">يرجى إدخال رمز الترخيص الخاص بك للخطة ${this.getSubscriptionTypeName(subscriptionType)}.</p>
            </div>
            
            <div class="mb-3">
              <label for="licenseCodeInput" class="form-label">رمز الترخيص:</label>
              <input type="text" class="form-control" id="licenseCodeInput" placeholder="أدخل رمز الترخيص هنا..." maxlength="50">
              <div class="form-text">مثال: MTH-ABC123-DEF456-GHI789-0123</div>
            </div>
            
            <div id="licenseValidationMessage"></div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" onclick="dualOptionManager.cancelLicenseEntry()">إلغاء</button>
            <button type="button" class="btn btn-primary" onclick="dualOptionManager.validateAndActivateLicense()">تفعيل الترخيص</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    new bootstrap.Modal(modal).show();
    
    // Focus on input
    setTimeout(() => {
      const input = document.getElementById('licenseCodeInput');
      if (input) input.focus();
    }, 500);
  }

  // Get subscription type name in Arabic
  getSubscriptionTypeName(type) {
    const names = {
      'monthly': 'الشهرية',
      'annual': 'السنوية',
      'lifetime': 'مدى الحياة',
      'trial': 'فترة تجريبية',
      'ad_supported': 'مدعومة بالإعلانات',
      'premium_monthly': 'مميزة شهرية',
      'premium_annual': 'مميزة سنوية',
      'premium_lifetime': 'مميزة مدى الحياة'
    };
    return names[type] || type;
  }

  // Validate and activate license - ENHANCED with whitelist check
  validateAndActivateLicense() {
    const licenseCode = document.getElementById('licenseCodeInput').value.trim();
    const validationMessage = document.getElementById('licenseValidationMessage');
    
    if (!licenseCode) {
      validationMessage.innerHTML = '<div class="alert alert-danger">يرجى إدخال رمز الترخيص.</div>';
      return;
    }

    // First, check if license is in the whitelist
    if (window.licenseCodeGenerator && !window.licenseCodeGenerator.isLicenseInWhitelist(licenseCode)) {
      validationMessage.innerHTML = '<div class="alert alert-danger">رمز الترخيص غير موجود في قائمة الرموز المصرح بها.</div>';
      document.getElementById('licenseCodeInput').value = '';
      document.getElementById('licenseCodeInput').focus();
      return;
    }

    // Validate license code
    if (window.licenseCodeGenerator) {
      const validation = window.licenseCodeGenerator.validateLicenseCode(licenseCode);
      
      if (validation.valid) {
        // Check if subscription type matches
        if (validation.subscriptionType === this.subscriptionType || 
            validation.subscriptionType === 'premium_' + this.subscriptionType) {
          // Activate license
          this.activateLicense(licenseCode, validation);
        } else {
          // Show error message for wrong license codes
          validationMessage.innerHTML = '<div class="alert alert-danger">رمز الترخيص غير صالح لهذه الخطة.</div>';
          // Clear the input field
          document.getElementById('licenseCodeInput').value = '';
          // Focus back on input
          document.getElementById('licenseCodeInput').focus();
        }
      } else {
        // Show error message for invalid license codes
        validationMessage.innerHTML = `<div class="alert alert-danger">رمز الترخيص غير صالح: ${validation.reason}</div>`;
        // Clear the input field
        document.getElementById('licenseCodeInput').value = '';
        // Focus back on input
        document.getElementById('licenseCodeInput').focus();
      }
    } else {
      validationMessage.innerHTML = '<div class="alert alert-danger">خطأ في نظام الترخيص. يرجى المحاولة مرة أخرى.</div>';
    }
  }

  // Activate license - ENHANCED with immediate expiration check
  activateLicense(licenseCode, validation) {
    // Check if license is already expired
    const now = new Date();
    if (validation.expirationDate && now >= validation.expirationDate) {
      const validationMessage = document.getElementById('licenseValidationMessage');
      validationMessage.innerHTML = '<div class="alert alert-danger">رمز الترخيص منتهي الصلاحية.</div>';
      document.getElementById('licenseCodeInput').value = '';
      document.getElementById('licenseCodeInput').focus();
      return;
    }

    // Store license information
    localStorage.setItem('durrah_license_key', licenseCode);
    localStorage.setItem('durrah_license_issue_date', validation.issueDate.toISOString());
    localStorage.setItem('durrah_license_subscription_type', validation.subscriptionType);
    
    // Calculate and store expiry date
    if (validation.expirationDate) {
      localStorage.setItem('durrah_license_expiry_date', validation.expirationDate.toISOString());
      localStorage.setItem('durrah_subscription_end_date', validation.expirationDate.toISOString());
    }
    
    // Set subscription start date
    const startDate = new Date();
    localStorage.setItem('durrah_subscription_start_date', startDate.toISOString());
    localStorage.setItem('durrah_subscription_status', 'active');
    
    // Update current mode
    this.currentMode = validation.subscriptionType;
    this.subscriptionType = validation.subscriptionType;
    this.subscriptionStatus = 'active';
    localStorage.setItem('durrah_app_mode', validation.subscriptionType);
    localStorage.setItem('durrah_subscription_type', validation.subscriptionType);
    
    // Disable ads for premium users
    if (window.adsSystem) {
      window.adsSystem.disableAds();
    }
    
    // Close modal (check for both payment and license modals)
    const paymentModal = document.getElementById('paymentModal');
    const licenseModal = document.getElementById('licenseCodeModal');
    
    if (paymentModal) {
      const bootstrapModal = bootstrap.Modal.getInstance(paymentModal);
      if (bootstrapModal) {
        bootstrapModal.hide();
      }
    }
    
    if (licenseModal) {
      const bootstrapModal = bootstrap.Modal.getInstance(licenseModal);
      if (bootstrapModal) {
        bootstrapModal.hide();
      }
    }
    
    // Show success message
    this.showSuccessMessage(`تم تفعيل الترخيص بنجاح! خطة ${this.getSubscriptionTypeName(validation.subscriptionType)} مفعلة الآن.`);
    
    // Reload page to apply changes
    setTimeout(() => {
      window.location.reload();
    }, 2000);
  }

  // Cancel license entry
  cancelLicenseEntry() {
    // Reset to previous mode
    this.currentMode = localStorage.getItem('durrah_app_mode') || 'trial';
    this.subscriptionType = localStorage.getItem('durrah_subscription_type') || 'trial';
    
    // Close modal (check for both payment and license modals)
    const paymentModal = document.getElementById('paymentModal');
    const licenseModal = document.getElementById('licenseCodeModal');
    
    if (paymentModal) {
      const bootstrapModal = bootstrap.Modal.getInstance(paymentModal);
      if (bootstrapModal) {
        bootstrapModal.hide();
      }
    }
    
    if (licenseModal) {
      const bootstrapModal = bootstrap.Modal.getInstance(licenseModal);
      if (bootstrapModal) {
        bootstrapModal.hide();
      }
    }
  }

  // Handle plan selection
  handlePlanSelection(plan) {
    const planInfo = this.getFeaturesByMode();
    
    if (planInfo.price > 0) {
      // Show license code modal instead of redirecting to payment
      this.showLicenseCodeModal(this.subscriptionType);
    } else {
      // Free upgrade (shouldn't happen with premium plans)
      this.showSuccessMessage('تم الترقية بنجاح!');
    }
  }

  // Remove ads from the interface
  removeAds() {
    const adContainers = document.querySelectorAll('.ad-container, .ad-placeholder');
    adContainers.forEach(container => container.remove());
  }

  // Show success message
  showSuccessMessage(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success';
    alert.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 10001;
      padding: 15px 30px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    alert.textContent = message;
    document.body.appendChild(alert);
    
    setTimeout(() => {
      alert.remove();
    }, 3000);
  }

  // Setup upgrade prompts
  setupUpgradePrompts() {
    if (this.currentMode === 'ad_supported') {
      this.addUpgradePrompts();
    }
  }

  // Add upgrade prompts in the interface
  addUpgradePrompts() {
    // Add upgrade prompts in strategic locations
    this.addUpgradePrompt('header', 'Upgrade to remove ads');
    this.addUpgradePrompt('sidebar', 'Get premium features');
  }

  // Add upgrade prompt
  addUpgradePrompt(location, text) {
    const prompt = document.createElement('div');
    prompt.className = `upgrade-prompt ${location}-prompt`;
    prompt.innerHTML = `
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 10px; border-radius: 8px; text-align: center; cursor: pointer;" onclick="dualOptionManager.upgradeToPremium()">
        <i class="fas fa-crown" style="margin-right: 5px;"></i>
        ${text}
      </div>
    `;
    
    const targetElement = document.querySelector(`.${location}-container`) || document.body;
    targetElement.appendChild(prompt);
  }

  // Check license status
  checkLicenseStatus() {
    const validation = this.validateLicense();
    if (!validation.valid) {
      this.handleInvalidLicense(validation.reason);
    }
  }

  // Validate license - ENHANCED with whitelist check
  validateLicense() {
    const licenseKey = localStorage.getItem('durrah_license_key');
    
    if (!licenseKey) {
      return { valid: false, reason: 'No license key found' };
    }

    // First, check if license is in the whitelist
    if (window.licenseCodeGenerator && !window.licenseCodeGenerator.isLicenseInWhitelist(licenseKey)) {
      return { valid: false, reason: 'License code not found in authorized list' };
    }

    // Validate license code
    if (window.licenseCodeGenerator) {
      const validation = window.licenseCodeGenerator.validateLicenseCode(licenseKey);
      
      // Check for immediate expiration
      if (validation.valid && validation.expirationDate) {
        const now = new Date();
        if (now >= validation.expirationDate) {
          // License has expired, handle immediately
          this.handleSubscriptionExpired();
          return { valid: false, reason: 'License expired' };
        }
      }
      
      return validation;
    } else {
      return { valid: false, reason: 'License validation system not available' };
    }
  }

  // Handle invalid license
  handleInvalidLicense(reason) {
    switch(reason) {
      case 'trial_expired':
        this.showTrialExpiredModal();
        break;
      case 'invalid_license':
      case 'license_type_mismatch':
        this.showLicenseSelectionModal();
        break;
      case 'no_license':
        this.showLicenseSelectionModal();
        break;
    }
  }

  // Show trial expired modal
  showTrialExpiredModal() {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'trialExpiredModal';
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-warning text-dark">
            <h5 class="modal-title">⚠️ انتهت الفترة التجريبية</h5>
          </div>
          <div class="modal-body">
            <p>انتهت الفترة التجريبية المجانية. يرجى اختيار خطة للاستمرار:</p>
            <div class="row">
              <div class="col-md-6">
                <div class="card">
                  <div class="card-body text-center">
                    <h5>نسخة مدعومة بالإعلانات</h5>
                    <p class="text-muted">مجاناً</p>
                    <button class="btn btn-outline-primary" onclick="dualOptionManager.selectPlan('ad_supported', 'free')">اختيار</button>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="card">
                  <div class="card-body text-center">
                    <h5>نسخة مميزة</h5>
                    <p class="text-muted">من 100 ج.م شهرياً</p>
                    <button class="btn btn-primary" onclick="dualOptionManager.upgradeToPremium()">اختيار</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    new bootstrap.Modal(modal).show();
  }

  // Show license selection modal
  showLicenseSelectionModal() {
    this.showUpgradeModal();
  }

  // Show subscription expired modal
  showSubscriptionExpiredModal() {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'subscriptionExpiredModal';
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-danger text-white">
            <h5 class="modal-title">⚠️ انتهت صلاحية الاشتراك</h5>
          </div>
          <div class="modal-body">
            <p>انتهت صلاحية الاشتراك الخاص بك. يرجى الترقية للاستمرار في استخدام التطبيق.</p>
            <div class="row">
              <div class="col-md-6">
                <div class="card">
                  <div class="card-body text-center">
                    <h5>نسخة مدعومة بالإعلانات</h5>
                    <p class="text-muted">مجاناً</p>
                    <button class="btn btn-outline-primary" onclick="dualOptionManager.selectPlan('ad_supported', 'free')">اختيار</button>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="card">
                  <div class="card-body text-center">
                    <h5>نسخة مميزة</h5>
                    <p class="text-muted">من 100 ج.م شهرياً</p>
                    <button class="btn btn-primary" onclick="dualOptionManager.upgradeToPremium()">اختيار</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    new bootstrap.Modal(modal).show();
  }

  // Show subscription status modal
  showSubscriptionStatus() {
    const currentMode = this.getCurrentMode();
    const subscriptionDates = this.getSubscriptionDates();
    const features = this.getFeaturesByMode();
    
    let statusText = '';
    let statusColor = '';
    let statusIcon = '';
    
    // Determine status
    if (currentMode.isPremium) {
      statusText = 'نشط - نسخة مميزة';
      statusColor = 'success';
      statusIcon = '⭐';
    } else if (currentMode.isAdSupported) {
      statusText = 'نشط - نسخة مدعومة بالإعلانات';
      statusColor = 'warning';
      statusIcon = '📊';
    } else if (currentMode.isTrial) {
      statusText = 'نشط - فترة تجريبية';
      statusColor = 'info';
      statusIcon = '🆓';
    } else {
      statusText = 'غير محدد';
      statusColor = 'secondary';
      statusIcon = '❓';
    }
    
    // Calculate days remaining
    let daysRemainingText = '';
    if (subscriptionDates.daysRemaining !== null) {
      if (subscriptionDates.daysRemaining > 0) {
        daysRemainingText = `متبقي ${subscriptionDates.daysRemaining} يوم`;
      } else if (subscriptionDates.daysRemaining === 0) {
        daysRemainingText = 'ينتهي اليوم';
      } else {
        daysRemainingText = 'منتهي الصلاحية';
      }
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'subscriptionStatusModal';
    modal.innerHTML = `
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header bg-${statusColor} text-white">
            <h5 class="modal-title">${statusIcon} حالة الاشتراك</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="row">
              <div class="col-md-6">
                <div class="card border-${statusColor}">
                  <div class="card-header bg-${statusColor} text-white">
                    <h6 class="mb-0"><i class="fas fa-info-circle me-2"></i>معلومات الاشتراك</h6>
                  </div>
                  <div class="card-body">
                    <div class="mb-3">
                      <label class="form-label fw-bold">الحالة:</label>
                      <p class="text-${statusColor} fw-bold">${statusText}</p>
                    </div>
                    <div class="mb-3">
                      <label class="form-label fw-bold">نوع الاشتراك:</label>
                      <p class="text-muted">${this.getSubscriptionTypeName(currentMode.subscriptionType) || currentMode.subscriptionType}</p>
                    </div>
                    ${subscriptionDates.startDate ? `
                    <div class="mb-3">
                      <label class="form-label fw-bold">تاريخ البدء:</label>
                      <p class="text-muted">${subscriptionDates.startDate.toLocaleDateString('ar-EG', { calendar: 'gregory' })}</p>
                    </div>
                    ` : ''}
                    ${subscriptionDates.endDate ? `
                    <div class="mb-3">
                      <label class="form-label fw-bold">تاريخ الانتهاء:</label>
                      <p class="text-muted">${subscriptionDates.endDate.toLocaleDateString('ar-EG', { calendar: 'gregory' })}</p>
                    </div>
                    ` : ''}
                    ${daysRemainingText ? `
                    <div class="mb-3">
                      <label class="form-label fw-bold">الأيام المتبقية:</label>
                      <p class="text-${subscriptionDates.daysRemaining > 7 ? 'success' : subscriptionDates.daysRemaining > 0 ? 'warning' : 'danger'} fw-bold">${daysRemainingText}</p>
                    </div>
                    ` : ''}
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="card border-primary">
                  <div class="card-header bg-primary text-white">
                    <h6 class="mb-0"><i class="fas fa-list-check me-2"></i>الميزات المتاحة</h6>
                  </div>
                  <div class="card-body">
                    <div class="mb-3">
                      <label class="form-label fw-bold">عدد الأطباء:</label>
                      <p class="text-muted">${features.maxDoctors === -1 ? 'غير محدود' : features.maxDoctors}</p>
                    </div>
                    <div class="mb-3">
                      <label class="form-label fw-bold">عدد المرضى:</label>
                      <p class="text-muted">${features.maxPatients === -1 ? 'غير محدود' : features.maxPatients}</p>
                    </div>
                    <div class="mb-3">
                      <label class="form-label fw-bold">الإعلانات:</label>
                      <p class="text-muted">${features.ads ? 'مفعلة' : 'معطلة'}</p>
                    </div>
                    <div class="mb-3">
                      <label class="form-label fw-bold">الميزات:</label>
                      <ul class="list-unstyled">
                        ${features.features.map(feature => `<li><i class="fas fa-check text-success me-2"></i>${this.getFeatureName(feature)}</li>`).join('')}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            ${!currentMode.isPremium ? `
            <div class="alert alert-info mt-3">
              <h6><i class="fas fa-lightbulb me-2"></i>ترقية إلى النسخة المميزة</h6>
              <p class="mb-0">احصل على ميزات إضافية وإزالة الإعلانات من خلال الترقية إلى النسخة المميزة.</p>
            </div>
            ` : ''}
          </div>
          <div class="modal-footer">
            ${!currentMode.isPremium ? `
            <button type="button" class="btn btn-primary" onclick="dualOptionManager.upgradeToPremium()">
              <i class="fas fa-crown me-2"></i>ترقية إلى النسخة المميزة
            </button>
            ` : ''}
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    new bootstrap.Modal(modal).show();
  }

  // Get feature name in Arabic
  getFeatureName(feature) {
    const featureNames = {
      'basic_patient_management': 'إدارة المرضى الأساسية',
      'appointment_scheduling': 'جدولة المواعيد',
      'basic_financial': 'التقارير المالية الأساسية',
      'multi_language': 'دعم متعدد اللغات',
      'advanced_patient_management': 'إدارة المرضى المتقدمة',
      'financial_management': 'إدارة مالية متقدمة',
      'calendar_sync': 'مزامنة التقويم',
      'all_features': 'جميع الميزات',
      'custom_integrations': 'تكامل مخصص',
      'white_label': 'علامة تجارية خاصة',
      'dedicated_support': 'دعم مخصص'
    };
    return featureNames[feature] || feature;
  }
}

// Initialize dual option manager
window.dualOptionManager = new DualOptionManager(); 