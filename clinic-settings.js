// Clinic Settings Utility
// This file provides functions to get and manage clinic information throughout the project

// Get clinic information from localStorage
function getClinicInfo() {
  try {
    return {
      name: localStorage.getItem('clinicName') || 'عيادات الدرة',
      phone: localStorage.getItem('clinicPhone') || '+966-XX-XXXXXXX',
      email: localStorage.getItem('clinicEmail') || 'info@clinic.com',
      address: localStorage.getItem('clinicAddress') || 'عنوان العيادة',
      description: localStorage.getItem('clinicDescription') || 'وصف العيادة',
      logo: localStorage.getItem('clinicLogo') || null,
      workingHours: getWorkingHours()
    };
  } catch (error) {
    console.error('❌ Error in getClinicInfo:', error);
    // Return default values if there's an error
    return {
      name: 'عيادات الدرة',
      phone: '+966-XX-XXXXXXX',
      email: 'info@clinic.com',
      address: 'عنوان العيادة',
      description: 'وصف العيادة',
      logo: null,
      workingHours: getWorkingHours()
    };
  }
}

// Get clinic name (with fallback)
function getClinicName() {
  return localStorage.getItem('clinicName') || 'عيادات الدرة';
}

// Get clinic phone (with fallback)
function getClinicPhone() {
  return localStorage.getItem('clinicPhone') || '+966-XX-XXXXXXX';
}

// Get clinic email (with fallback)
function getClinicEmail() {
  return localStorage.getItem('clinicEmail') || 'info@clinic.com';
}

// Get clinic address (with fallback)
function getClinicAddress() {
  return localStorage.getItem('clinicAddress') || 'عنوان العيادة';
}

// Get clinic description (with fallback)
function getClinicDescription() {
  return localStorage.getItem('clinicDescription') || 'وصف العيادة';
}

// Get clinic logo (with fallback)
function getClinicLogo() {
  return localStorage.getItem('clinicLogo') || null;
}

// Get working hours (with fallback)
function getWorkingHours() {
  try {
    const savedHours = localStorage.getItem('clinicWorkingHours');
    if (savedHours) {
      try {
        return JSON.parse(savedHours);
      } catch (error) {
        console.error('Error parsing working hours:', error);
      }
    }
  } catch (error) {
    console.error('Error getting working hours from localStorage:', error);
  }
  
  // Default working hours
  return {
    sunday: { open: '08:00', close: '17:00', closed: false },
    monday: { open: '08:00', close: '17:00', closed: false },
    tuesday: { open: '08:00', close: '17:00', closed: false },
    wednesday: { open: '08:00', close: '17:00', closed: false },
    thursday: { open: '08:00', close: '17:00', closed: false },
    friday: { open: '08:00', close: '13:00', closed: false },
    saturday: { open: '08:00', close: '17:00', closed: false }
  };
}

// Save working hours
function saveWorkingHours(workingHours) {
  localStorage.setItem('clinicWorkingHours', JSON.stringify(workingHours));
  console.log('✅ Working hours saved:', workingHours);
}

// Get formatted working hours for display
function getFormattedWorkingHours() {
  const hours = getWorkingHours();
  const dayNames = {
    sunday: 'الأحد',
    monday: 'الاثنين',
    tuesday: 'الثلاثاء',
    wednesday: 'الأربعاء',
    thursday: 'الخميس',
    friday: 'الجمعة',
    saturday: 'السبت'
  };
  
  let formatted = '';
  Object.keys(hours).forEach(day => {
    const dayHours = hours[day];
    const dayName = dayNames[day];
    
    if (dayHours.closed) {
      formatted += `${dayName}: مغلق\n`;
    } else {
      formatted += `${dayName}: ${dayHours.open} - ${dayHours.close}\n`;
    }
  });
  
  return formatted.trim();
}

// Update clinic name throughout the project
function updateClinicName(newName) {
  localStorage.setItem('clinicName', newName);
  
  // Update page titles
  const pages = document.querySelectorAll('title');
  pages.forEach(title => {
    if (title.textContent.includes('عيادات الدرة')) {
      title.textContent = title.textContent.replace('عيادات الدرة', newName);
    }
  });
  
  // Update any visible clinic names on the current page
  const clinicNameElements = document.querySelectorAll('.clinic-name, [data-clinic-name]');
  clinicNameElements.forEach(element => {
    element.textContent = newName;
  });
  
  // Dispatch custom event for other scripts to listen to
  window.dispatchEvent(new CustomEvent('clinicNameChanged', { detail: { name: newName } }));
}

// Update clinic phone throughout the project
function updateClinicPhone(newPhone) {
  localStorage.setItem('clinicPhone', newPhone);
  
  // Update any visible clinic phones on the current page
  const clinicPhoneElements = document.querySelectorAll('.clinic-phone, [data-clinic-phone]');
  clinicPhoneElements.forEach(element => {
    element.textContent = newPhone;
  });
  
  // Dispatch custom event for other scripts to listen to
  window.dispatchEvent(new CustomEvent('clinicPhoneChanged', { detail: { phone: newPhone } }));
}

// Initialize clinic settings on page load
function initializeClinicSettings() {
  const clinicInfo = getClinicInfo();
  
  // Update page title if it contains the default clinic name
  if (document.title.includes('عيادات الدرة')) {
    document.title = document.title.replace('عيادات الدرة', clinicInfo.name);
  }
  
  // Update any elements with clinic name or phone
  const clinicNameElements = document.querySelectorAll('.clinic-name, [data-clinic-name]');
  clinicNameElements.forEach(element => {
    element.textContent = clinicInfo.name;
  });
  
  const clinicPhoneElements = document.querySelectorAll('.clinic-phone, [data-clinic-phone]');
  clinicPhoneElements.forEach(element => {
    element.textContent = clinicInfo.phone;
  });
}

// Currency management functions
function getClinicCurrency() {
  return localStorage.getItem('clinicCurrency') || 'EGP';
}

function saveClinicCurrency(currencyCode) {
  localStorage.setItem('clinicCurrency', currencyCode);
  
  // Update currency manager if available
  if (window.currencyManager) {
    window.currencyManager.saveCurrencySettings(currencyCode);
  }
  
  // Dispatch custom event for other scripts to listen to
  window.dispatchEvent(new CustomEvent('clinicCurrencyChanged', { 
    detail: { currency: currencyCode } 
  }));
  
  console.log('💰 Clinic currency updated to:', currencyCode);
}

function formatCurrencyAmount(amount) {
  if (window.currencyManager) {
    return window.currencyManager.formatAmountWithLocale(amount);
  }
  return `${amount || 0} ج.م`;
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getClinicInfo,
    getClinicName,
    getClinicPhone,
    getClinicEmail,
    getClinicAddress,
    getClinicDescription,
    getClinicLogo,
    getWorkingHours,
    saveWorkingHours,
    getFormattedWorkingHours,
    updateClinicName,
    updateClinicPhone,
    initializeClinicSettings,
    getClinicCurrency,
    saveClinicCurrency,
    formatCurrencyAmount
  };
} 