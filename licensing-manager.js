// Licensing Manager for Durrah Clinic Management System
class LicensingManager {
  constructor() {
    this.licenseKey = localStorage.getItem('durrah_license_key');
    this.subscriptionTier = localStorage.getItem('durrah_subscription_tier') || 'trial';
    this.expiryDate = localStorage.getItem('durrah_license_expiry');
    this.features = this.getFeaturesByTier();
  }

  getFeaturesByTier() {
    const features = {
      trial: {
        maxDoctors: 2,
        maxPatients: 50,
        features: ['basic_patient_management', 'appointment_scheduling'],
        duration: 30,
        price: 0
      },
      starter: {
        maxDoctors: 3,
        maxPatients: 200,
        features: ['basic_patient_management', 'appointment_scheduling', 'basic_financial'],
        price: 75
      },
      professional: {
        maxDoctors: 10,
        maxPatients: 1000,
        features: ['advanced_patient_management', 'appointment_scheduling', 'financial_management', 'multi_language', 'calendar_sync'],
        price: 150
      },
      enterprise: {
        maxDoctors: -1,
        maxPatients: -1,
        features: ['all_features', 'custom_integrations', 'white_label', 'dedicated_support'],
        price: 300
      }
    };
    return features[this.subscriptionTier] || features.trial;
  }

  hasFeature(featureName) {
    return this.features.features.includes(featureName) || this.features.features.includes('all_features');
  }

  canAddDoctor() {
    if (this.features.maxDoctors === -1) return true;
    const currentDoctors = this.getCurrentDoctorsCount();
    return currentDoctors < this.features.maxDoctors;
  }

  canAddPatient() {
    if (this.features.maxPatients === -1) return true;
    const currentPatients = this.getCurrentPatientsCount();
    return currentPatients < this.features.maxPatients;
  }

  getCurrentDoctorsCount() {
    const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    return doctors.length;
  }

  getCurrentPatientsCount() {
    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
    return patients.length;
  }

  validateLicense() {
    if (!this.licenseKey) {
      return { valid: false, reason: 'no_license' };
    }

    if (this.subscriptionTier === 'trial') {
      const trialStart = localStorage.getItem('durrah_trial_start');
      const trialDays = 30;
      const trialEnd = new Date(trialStart);
      trialEnd.setDate(trialEnd.getDate() + trialDays);
      
      if (new Date() > trialEnd) {
        return { valid: false, reason: 'trial_expired' };
      }
    }

    return { valid: true };
  }
}

window.licensingManager = new LicensingManager(); 