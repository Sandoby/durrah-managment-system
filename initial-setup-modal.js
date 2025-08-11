// Initial Setup Modal for Durrah Clinic Management System
class InitialSetupModal {
  constructor() {
    this.hasShownSetup = localStorage.getItem('durrah_initial_setup_completed');
    this.init();
  }

  init() {
    // Don't auto-show on constructor - let the start menu control when to show
    console.log('🎯 InitialSetupModal initialized');
  }

  // Show initial setup modal
  showInitialSetupModal() {
    console.log('🎯 Showing initial setup modal...');
    
    // Check if modal already exists
    if (document.getElementById('initialSetupModal')) {
      console.log('⚠️ Modal already exists, removing...');
      document.getElementById('initialSetupModal').remove();
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'initialSetupModal';
    modal.setAttribute('data-bs-backdrop', 'static');
    modal.setAttribute('data-bs-keyboard', 'false');
    modal.innerHTML = `
      <div class="modal-dialog modal-xl">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h4 class="modal-title">🎉 مرحباً بك في نظام إدارة عيادات الدرة</h4>
          </div>
          <div class="modal-body">
            <div class="text-center mb-4">
              <h5 class="text-muted">اختر الخطة المناسبة لك</h5>
              <p class="text-muted">يمكنك تغيير الخطة في أي وقت من إعدادات التطبيق</p>
            </div>
            
            <div class="row">
              <!-- Option 1: Ad-Supported Free Version -->
              <div class="col-md-6">
                <div class="card h-100 border-primary">
                  <div class="card-header bg-primary text-white text-center">
                    <h5 class="mb-0">
                      <i class="fas fa-gift me-2"></i>
                      النسخة المجانية المدعومة بالإعلانات
                    </h5>
                  </div>
                  <div class="card-body d-flex flex-column">
                    <div class="text-center mb-3">
                      <h2 class="text-primary">مجاناً</h2>
                      <p class="text-muted">للأبد</p>
                    </div>
                    
                    <ul class="list-unstyled flex-grow-1">
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        حتى 3 أطباء
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        حتى 100 مريض
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        إدارة المرضى الأساسية
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        جدولة المواعيد
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        التقارير المالية الأساسية
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        دعم متعدد اللغات
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        العمل بدون إنترنت
                      </li>
                      <li class="mb-2 text-muted">
                        <i class="fas fa-info-circle me-2"></i>
                        إعلانات غير مزعجة
                      </li>
                    </ul>
                    
                    <div class="mt-auto">
                      <button class="btn btn-outline-primary w-100" onclick="initialSetupModal.selectOption('ad_supported')">
                        <i class="fas fa-play me-2"></i>
                        ابدأ مجاناً
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Option 2: Premium Subscription -->
              <div class="col-md-6">
                <div class="card h-100 border-warning">
                  <div class="card-header bg-warning text-dark text-center">
                    <h5 class="mb-0">
                      <i class="fas fa-crown me-2"></i>
                      النسخة المميزة
                    </h5>
                  </div>
                  <div class="card-body d-flex flex-column">
                    <div class="text-center mb-3">
                      <h2 class="text-warning">خطط مدفوعة</h2>
                      <p class="text-muted">شهرية، سنوية، أو مدى الحياة</p>
                    </div>
                    
                    <ul class="list-unstyled flex-grow-1">
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        أطباء غير محدود
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        مرضى غير محدود
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        جميع الميزات المتقدمة
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        تقارير مالية متقدمة
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        مزامنة التقويم
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        دعم فني مخصص
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        بدون إعلانات
                      </li>
                      <li class="mb-2">
                        <i class="fas fa-check text-success me-2"></i>
                        تحديثات مجانية
                      </li>
                    </ul>
                    
                    <div class="mt-auto">
                      <button class="btn btn-warning w-100" onclick="initialSetupModal.showPremiumOptions()">
                        <i class="fas fa-crown me-2"></i>
                        اختر الخطة المميزة
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    const bootstrapModal = new bootstrap.Modal(modal);
    bootstrapModal.show();
    
    console.log('✅ Initial setup modal shown');
  }

  // Show premium options modal
  showPremiumOptions() {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'premiumOptionsModal';
    modal.setAttribute('data-bs-backdrop', 'static');
    modal.setAttribute('data-bs-keyboard', 'false');
    modal.innerHTML = `
      <div class="modal-dialog modal-xl">
        <div class="modal-content">
          <div class="modal-header bg-warning text-dark">
            <h4 class="modal-title">👑 اختر خطة النسخة المميزة</h4>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="text-center mb-4">
              <h5 class="text-muted">اختر الخطة المناسبة لاحتياجاتك</h5>
              <p class="text-muted">جميع الخطط تشمل جميع الميزات بدون إعلانات</p>
            </div>
            
            <div class="row">
              <!-- Monthly Plan -->
              <div class="col-md-4">
                <div class="card text-center h-100">
                  <div class="card-body d-flex flex-column">
                    <h5 class="card-title">الخطة الشهرية</h5>
                    <h2 class="text-primary">$75</h2>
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
                    <button class="btn btn-primary" onclick="initialSetupModal.selectOption('premium_monthly', 'monthly')">اختيار</button>
                  </div>
                </div>
              </div>
              
              <!-- Annual Plan -->
              <div class="col-md-4">
                <div class="card text-center border-primary h-100">
                  <div class="card-body d-flex flex-column">
                    <div class="badge bg-success position-absolute top-0 start-50 translate-middle-x mt-2">الأكثر شعبية</div>
                    <h5 class="card-title">الخطة السنوية</h5>
                    <h2 class="text-primary">$750</h2>
                    <p class="text-muted">سنوياً (توفير $150)</p>
                    <ul class="list-unstyled flex-grow-1">
                      <li>✓ أطباء غير محدود</li>
                      <li>✓ مرضى غير محدود</li>
                      <li>✓ إدارة المرضى المتقدمة</li>
                      <li>✓ التقارير المالية المتقدمة</li>
                      <li>✓ مزامنة التقويم</li>
                      <li>✓ دعم فني مخصص</li>
                      <li>✓ بدون إعلانات</li>
                    </ul>
                    <button class="btn btn-primary" onclick="initialSetupModal.selectOption('premium_annual', 'annual')">اختيار</button>
                  </div>
                </div>
              </div>
              
              <!-- Lifetime Plan -->
              <div class="col-md-4">
                <div class="card text-center border-warning h-100">
                  <div class="card-body d-flex flex-column">
                    <div class="badge bg-warning position-absolute top-0 start-50 translate-middle-x mt-2">الأفضل قيمة</div>
                    <h5 class="card-title">الخطة مدى الحياة</h5>
                    <h2 class="text-warning">$2000</h2>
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
                    <button class="btn btn-warning" onclick="initialSetupModal.selectOption('premium_lifetime', 'lifetime')">اختيار</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" onclick="initialSetupModal.goBack()">
              <i class="fas fa-arrow-left me-2"></i>
              رجوع
            </button>
          </div>
        </div>
      </div>
    `;
    
    // Close current modal
    const currentModal = document.getElementById('initialSetupModal');
    if (currentModal) {
      const bootstrapModal = bootstrap.Modal.getInstance(currentModal);
      if (bootstrapModal) {
        bootstrapModal.hide();
      }
    }
    
    document.body.appendChild(modal);
    new bootstrap.Modal(modal).show();
  }

  // Go back to initial setup
  goBack() {
    // Close premium options modal
    const premiumModal = document.getElementById('premiumOptionsModal');
    if (premiumModal) {
      const bootstrapModal = bootstrap.Modal.getInstance(premiumModal);
      if (bootstrapModal) {
        bootstrapModal.hide();
      }
    }
    
    // Show initial setup modal again
    setTimeout(() => {
      this.showInitialSetupModal();
    }, 300);
  }

  // Select option
  selectOption(option, subscriptionType = null) {
    // Store the selection
    localStorage.setItem('durrah_app_mode', option);
    localStorage.setItem('durrah_initial_setup_completed', 'true'); // Changed from 'shown' to 'completed'
    localStorage.setItem('durrah_subscription_tier', option);
    
    if (subscriptionType) {
      localStorage.setItem('durrah_subscription_type', subscriptionType);
    }
    
    // Set trial start date if not already set
    if (!localStorage.getItem('durrah_trial_start')) {
      localStorage.setItem('durrah_trial_start', new Date().toISOString());
    }
    
    // Initialize the dual option manager
    if (window.dualOptionManager) {
      window.dualOptionManager.currentMode = option;
      if (subscriptionType) {
        window.dualOptionManager.subscriptionType = subscriptionType;
      }
      window.dualOptionManager.init();
    }
    
    // Show success message
    this.showSuccessMessage(option, subscriptionType);
    
    // Close modals
    const modals = ['initialSetupModal', 'premiumOptionsModal'];
    modals.forEach(modalId => {
      const modal = document.getElementById(modalId);
      if (modal) {
        const bootstrapModal = bootstrap.Modal.getInstance(modal);
        if (bootstrapModal) {
          bootstrapModal.hide();
        }
      }
    });
    
    // If premium plan selected, show payment modal
    if (option.startsWith('premium_') && subscriptionType) {
      setTimeout(() => {
        if (window.dualOptionManager) {
          window.dualOptionManager.showPaymentModal(subscriptionType);
        }
      }, 1000);
    } else {
      // Reload page to apply changes
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    }
  }

  // Show success message
  showSuccessMessage(option, subscriptionType = null) {
    const messages = {
      'ad_supported': 'تم تفعيل النسخة المجانية بنجاح! يمكنك البدء في استخدام التطبيق الآن.',
      'premium_monthly': 'تم اختيار الخطة الشهرية! يرجى إتمام عملية الدفع.',
      'premium_annual': 'تم اختيار الخطة السنوية! يرجى إتمام عملية الدفع.',
      'premium_lifetime': 'تم اختيار الخطة مدى الحياة! يرجى إتمام عملية الدفع.'
    };
    
    const message = messages[option] || messages['ad_supported'];
    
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
      min-width: 400px;
      text-align: center;
    `;
    alert.innerHTML = `
      <i class="fas fa-check-circle me-2"></i>
      ${message}
    `;
    document.body.appendChild(alert);
    
    setTimeout(() => {
      alert.remove();
    }, 5000);
  }

  // Check if setup has been shown
  hasShownSetup() {
    return localStorage.getItem('durrah_initial_setup_completed') === 'true';
  }

  // Reset setup (for testing)
  resetSetup() {
    localStorage.removeItem('durrah_initial_setup_completed');
    localStorage.removeItem('durrah_app_mode');
    localStorage.removeItem('durrah_subscription_tier');
    localStorage.removeItem('durrah_subscription_type');
    localStorage.removeItem('durrah_trial_start');
  }
}

// Initialize initial setup modal
window.initialSetupModal = new InitialSetupModal(); 