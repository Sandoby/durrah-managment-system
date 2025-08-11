// Dual-Option Integration for Durrah Clinic Management System
class DualOptionIntegration {
  constructor() {
    this.dualOptionManager = null;
    this.initialSetupModal = null;
    this.init();
  }

  init() {
    // Initialize dual option manager
    if (typeof DualOptionManager !== 'undefined') {
      this.dualOptionManager = new DualOptionManager();
    }
    
    // Initialize initial setup modal
    if (typeof InitialSetupModal !== 'undefined') {
      this.initialSetupModal = new InitialSetupModal();
    }
    
    // Setup event listeners
    this.setupEventListeners();
    
    // Check and apply restrictions
    this.applyRestrictions();
  }

  // Setup event listeners
  setupEventListeners() {
    // Listen for feature access attempts
    document.addEventListener('click', (e) => {
      this.handleFeatureAccess(e);
    });
    
    // Listen for form submissions
    document.addEventListener('submit', (e) => {
      this.handleFormSubmission(e);
    });
  }

  // Handle feature access attempts
  handleFeatureAccess(event) {
    const target = event.target;
    
    // Check if trying to add doctor
    if (target.closest('[data-action="add-doctor"]') || target.closest('.add-doctor-btn')) {
      if (!this.dualOptionManager?.canAddDoctor()) {
        event.preventDefault();
        this.showUpgradePrompt('doctor_limit');
        return;
      }
    }
    
    // Check if trying to add patient
    if (target.closest('[data-action="add-patient"]') || target.closest('.add-patient-btn')) {
      if (!this.dualOptionManager?.canAddPatient()) {
        event.preventDefault();
        this.showUpgradePrompt('patient_limit');
        return;
      }
    }
    
    // Check if trying to access premium features
    if (target.closest('[data-feature]')) {
      const feature = target.closest('[data-feature]').dataset.feature;
      if (!this.dualOptionManager?.hasFeature(feature)) {
        event.preventDefault();
        this.showUpgradePrompt('feature_restricted');
        return;
      }
    }
  }

  // Handle form submissions
  handleFormSubmission(event) {
    const form = event.target;
    
    // Check if form is for adding doctor
    if (form.id === 'addDoctorForm' || form.classList.contains('doctor-form')) {
      if (!this.dualOptionManager?.canAddDoctor()) {
        event.preventDefault();
        this.showUpgradePrompt('doctor_limit');
        return;
      }
    }
    
    // Check if form is for adding patient
    if (form.id === 'addPatientForm' || form.classList.contains('patient-form')) {
      if (!this.dualOptionManager?.canAddPatient()) {
        event.preventDefault();
        this.showUpgradePrompt('patient_limit');
        return;
      }
    }
  }

  // Show upgrade prompt
  showUpgradePrompt(reason) {
    const messages = {
      'doctor_limit': 'لقد وصلت إلى الحد الأقصى لعدد الأطباء في خطتك الحالية. ترق إلى خطة أعلى لإضافة المزيد من الأطباء.',
      'patient_limit': 'لقد وصلت إلى الحد الأقصى لعدد المرضى في خطتك الحالية. ترق إلى خطة أعلى لإضافة المزيد من المرضى.',
      'feature_restricted': 'هذه الميزة متاحة فقط في النسخة المميزة. ترق إلى النسخة المميزة للوصول إلى جميع الميزات.',
      'trial_expired': 'انتهت الفترة التجريبية. يرجى اختيار خطة للاستمرار.'
    };
    
    const message = messages[reason] || messages['feature_restricted'];
    
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'upgradePromptModal';
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-warning text-dark">
            <h5 class="modal-title">
              <i class="fas fa-exclamation-triangle me-2"></i>
              ترقية مطلوبة
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <p>${message}</p>
            <div class="row">
              <div class="col-md-6">
                <div class="card">
                  <div class="card-body text-center">
                    <h6>النسخة المجانية</h6>
                    <p class="text-muted">مدعومة بالإعلانات</p>
                    <button class="btn btn-outline-primary btn-sm" onclick="dualOptionIntegration.selectPlan('ad_supported')">
                      اختيار
                    </button>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="card">
                  <div class="card-body text-center">
                    <h6>النسخة المميزة</h6>
                    <p class="text-muted">من $75 شهرياً</p>
                    <button class="btn btn-warning btn-sm" onclick="dualOptionIntegration.selectPlan('premium_starter')">
                      ترقية
                    </button>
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

  // Select plan
  selectPlan(plan) {
    if (this.dualOptionManager) {
      this.dualOptionManager.selectPlan(plan);
    }
    
    // Close modal
    const modal = document.getElementById('upgradePromptModal');
    if (modal) {
      const bootstrapModal = bootstrap.Modal.getInstance(modal);
      if (bootstrapModal) {
        bootstrapModal.hide();
      }
    }
  }

  // Apply restrictions based on current plan
  applyRestrictions() {
    if (!this.dualOptionManager) return;
    
    const currentMode = this.dualOptionManager.getCurrentMode();
    const features = this.dualOptionManager.getFeaturesByMode();
    
    // Apply doctor limit
    if (features.maxDoctors !== -1) {
      this.applyDoctorLimit(features.maxDoctors);
    }
    
    // Apply patient limit
    if (features.maxPatients !== -1) {
      this.applyPatientLimit(features.maxPatients);
    }
    
    // Apply feature restrictions
    this.applyFeatureRestrictions(features.features);
    
    // Apply ad restrictions
    if (features.ads) {
      this.setupAds();
    } else {
      this.removeAds();
    }
  }

  // Apply doctor limit
  applyDoctorLimit(maxDoctors) {
    const currentDoctors = this.dualOptionManager.getCurrentDoctorsCount();
    
    if (currentDoctors >= maxDoctors) {
      // Disable add doctor buttons
      const addDoctorButtons = document.querySelectorAll('[data-action="add-doctor"], .add-doctor-btn');
      addDoctorButtons.forEach(button => {
        button.disabled = true;
        button.title = `الحد الأقصى لعدد الأطباء (${maxDoctors}) تم الوصول إليه`;
        button.classList.add('disabled');
      });
    }
  }

  // Apply patient limit
  applyPatientLimit(maxPatients) {
    const currentPatients = this.dualOptionManager.getCurrentPatientsCount();
    
    if (currentPatients >= maxPatients) {
      // Disable add patient buttons
      const addPatientButtons = document.querySelectorAll('[data-action="add-patient"], .add-patient-btn');
      addPatientButtons.forEach(button => {
        button.disabled = true;
        button.title = `الحد الأقصى لعدد المرضى (${maxPatients}) تم الوصول إليه`;
        button.classList.add('disabled');
      });
    }
  }

  // Apply feature restrictions
  applyFeatureRestrictions(availableFeatures) {
    const restrictedFeatures = document.querySelectorAll('[data-feature]');
    
    restrictedFeatures.forEach(element => {
      const feature = element.dataset.feature;
      if (!availableFeatures.includes(feature) && !availableFeatures.includes('all_features')) {
        element.style.opacity = '0.5';
        element.style.pointerEvents = 'none';
        element.title = 'هذه الميزة متاحة فقط في النسخة المميزة';
        
        // Add upgrade prompt
        const upgradePrompt = document.createElement('div');
        upgradePrompt.className = 'upgrade-prompt';
        upgradePrompt.innerHTML = `
          <div style="background: rgba(255,193,7,0.1); border: 1px solid #ffc107; padding: 5px; border-radius: 4px; font-size: 12px; color: #856404;">
            <i class="fas fa-crown me-1"></i>
            ترق للوصول
          </div>
        `;
        element.appendChild(upgradePrompt);
      }
    });
  }

  // Setup ads
  setupAds() {
    if (this.dualOptionManager && this.dualOptionManager.currentMode === 'ad_supported') {
      // Schedule ads
      setInterval(() => {
        this.dualOptionManager.displayAd();
      }, 30 * 60 * 1000); // 30 minutes
      
      // Add ad placeholders
      this.addAdPlaceholders();
    }
  }

  // Remove ads
  removeAds() {
    const adContainers = document.querySelectorAll('.ad-container, .ad-placeholder, .upgrade-prompt');
    adContainers.forEach(container => container.remove());
  }

  // Add ad placeholders
  addAdPlaceholders() {
    const locations = [
      { selector: '.sidebar', title: 'إعلان جانبي' },
      { selector: '.dashboard', title: 'إعلان لوحة التحكم' },
      { selector: '.main-content', title: 'إعلان المحتوى' }
    ];
    
    locations.forEach(location => {
      const element = document.querySelector(location.selector);
      if (element && !element.querySelector('.ad-placeholder')) {
        const placeholder = document.createElement('div');
        placeholder.className = 'ad-placeholder';
        placeholder.innerHTML = `
          <div style="background: #f8f9fa; border: 1px dashed #dee2e6; padding: 15px; text-align: center; border-radius: 8px; margin: 10px 0;">
            <h6 style="margin: 0 0 5px 0; color: #666;">${location.title}</h6>
            <p style="margin: 0; color: #999; font-size: 12px;">مساحة إعلانية</p>
          </div>
        `;
        element.appendChild(placeholder);
      }
    });
  }

  // Get current plan info
  getCurrentPlanInfo() {
    if (!this.dualOptionManager) return null;
    
    const currentMode = this.dualOptionManager.getCurrentMode();
    const features = this.dualOptionManager.getFeaturesByMode();
    
    return {
      mode: currentMode.mode,
      isPremium: currentMode.isPremium,
      isAdSupported: currentMode.isAdSupported,
      maxDoctors: features.maxDoctors,
      maxPatients: features.maxPatients,
      features: features.features,
      price: features.price
    };
  }

  // Show plan status in UI
  showPlanStatus() {
    const planInfo = this.getCurrentPlanInfo();
    if (!planInfo) return;
    
    // Create or update plan status indicator
    let statusIndicator = document.getElementById('plan-status-indicator');
    if (!statusIndicator) {
      statusIndicator = document.createElement('div');
      statusIndicator.id = 'plan-status-indicator';
      statusIndicator.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        background: white;
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 10px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        z-index: 1000;
        font-size: 12px;
      `;
      document.body.appendChild(statusIndicator);
    }
    
    const planNames = {
      'trial': 'تجريبي',
      'ad_supported': 'مجاني',
      'premium_starter': 'مميز',
      'premium_professional': 'احترافي',
      'premium_enterprise': 'مؤسسي'
    };
    
    statusIndicator.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px;">
        <span style="font-weight: bold; color: ${planInfo.isPremium ? '#ffc107' : '#007bff'}">
          ${planNames[planInfo.mode] || planInfo.mode}
        </span>
        ${planInfo.isAdSupported ? '<span style="color: #666;">(مدعوم بالإعلانات)</span>' : ''}
        <button onclick="dualOptionIntegration.showUpgradeModal()" style="background: none; border: none; color: #007bff; cursor: pointer; font-size: 10px;">
          تغيير
        </button>
      </div>
    `;
  }

  // Show upgrade modal
  showUpgradeModal() {
    if (this.dualOptionManager) {
      this.dualOptionManager.showUpgradeModal();
    }
  }
}

// Initialize dual option integration
window.dualOptionIntegration = new DualOptionIntegration();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DualOptionIntegration;
} 