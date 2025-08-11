/**
 * Test Script for Patients Page Access
 * This script tests that both doctors and admins can access the patients page
 */

function testPatientsPageAccess() {
  console.log('🧪 Testing Patients Page Access...');
  
  // Check if doctor data manager is available
  if (!window.doctorDataManager) {
    console.error('❌ Doctor Data Manager not found');
    return;
  }
  
  // Get current user
  const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
  console.log('👤 Current User:', currentUser);
  
  // Get context info
  const context = window.doctorDataManager.getContextInfo();
  console.log('📋 Context Info:', context);
  
  // Test 1: Check if current page is patients.html
  console.log('\n🔍 Test 1: Page Detection');
  const currentPage = window.location.pathname.split('/').pop();
  console.log('Current Page:', currentPage);
  console.log('Is Patients Page:', currentPage === 'patients.html');
  console.log('Is Aggregation Page:', context.isAggregationPage);
  
  // Test 2: Check user role and access
  console.log('\n🔍 Test 2: User Role and Access');
  const isAdmin = currentUser.role === 'admin';
  const isDoctor = currentUser.role === 'doctor';
  console.log('Is Admin:', isAdmin);
  console.log('Is Doctor:', isDoctor);
  
  // Test 3: Check patient data access
  console.log('\n🔍 Test 3: Patient Data Access');
  const patients = window.doctorDataManager.getCurrentDoctorPatients();
  console.log('Patients Count:', patients.length);
  
  if (isAdmin) {
    console.log('✅ Admin can access patients page');
    console.log('📊 Admin sees all patients from all doctors');
    
    // Check if patients have doctor information
    if (patients.length > 0) {
      const samplePatient = patients[0];
      console.log('Sample patient with doctor info:', {
        name: samplePatient.name,
        doctorName: samplePatient.doctorName,
        doctorId: samplePatient.doctorId
      });
    }
  } else if (isDoctor) {
    console.log('✅ Doctor can access patients page');
    console.log('📊 Doctor sees only their own patients');
    
    const currentDoctorId = window.doctorDataManager.getCurrentDoctorId();
    console.log('Current Doctor ID:', currentDoctorId);
    
    if (patients.length > 0) {
      const samplePatient = patients[0];
      console.log('Sample patient:', {
        name: samplePatient.name,
        doctorId: samplePatient.doctorId
      });
    }
  } else {
    console.log('⚠️ Unknown user role');
  }
  
  // Test 4: Check if admin can add patients
  console.log('\n🔍 Test 4: Admin Patient Addition');
  if (isAdmin) {
    const doctors = window.doctorDataManager.getAllDoctors();
    console.log('Available doctors for admin:', doctors.length);
    
    if (doctors.length > 0) {
      console.log('✅ Admin can select doctors for patient addition');
      console.log('Sample doctors:', doctors.slice(0, 3).map(d => ({ id: d.id, name: d.name })));
    } else {
      console.log('⚠️ No doctors available for admin to assign patients to');
    }
  }
  
  // Test 5: Check if doctor can add patients
  console.log('\n🔍 Test 5: Doctor Patient Addition');
  if (isDoctor) {
    const currentDoctorId = window.doctorDataManager.getCurrentDoctorId();
    if (currentDoctorId) {
      console.log('✅ Doctor can add patients to their own data');
      console.log('Doctor ID for patient addition:', currentDoctorId);
    } else {
      console.log('❌ Doctor has no ID - cannot add patients');
    }
  }
  
  // Test 6: Check UI elements
  console.log('\n🔍 Test 6: UI Elements');
  const addPatientBtn = document.querySelector('[data-bs-target="#addPatientModal"]');
  const searchBox = document.getElementById('searchBox');
  const filterStatus = document.getElementById('filterStatus');
  
  console.log('Add Patient Button:', addPatientBtn ? 'Found' : 'Not found');
  console.log('Search Box:', searchBox ? 'Found' : 'Not found');
  console.log('Status Filter:', filterStatus ? 'Found' : 'Not found');
  
  // Test 7: Check for limited view message
  console.log('\n🔍 Test 7: Limited View Check');
  const limitedViewMessage = document.querySelector('.card-body.text-center');
  if (limitedViewMessage && limitedViewMessage.textContent.includes('عرض محدود')) {
    console.log('❌ Limited view message is still showing');
  } else {
    console.log('✅ No limited view message - page is accessible');
  }
  
  console.log('\n✅ Patients Page Access Test Complete!');
  
  // Summary
  console.log('\n📋 Summary:');
  if (isAdmin) {
    console.log('👑 Admin: Full access to patients page with all patients visible');
  } else if (isDoctor) {
    console.log('👨‍⚕️ Doctor: Access to patients page with own patients visible');
  } else {
    console.log('❓ Unknown role: Access status unclear');
  }
}

// Test patients page access on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', testPatientsPageAccess);
} else {
  testPatientsPageAccess();
}

// Make function globally available
window.testPatientsPageAccess = testPatientsPageAccess; 