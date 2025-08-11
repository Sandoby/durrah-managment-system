/**
 * Test Script for Patient Addition
 * This script tests the patient addition functionality to ensure it's working correctly
 */

function testPatientAddition() {
  console.log('🧪 Testing Patient Addition Functionality...');
  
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
  
  // Test 1: Check if current doctor ID is set correctly
  console.log('\n🔍 Test 1: Current Doctor ID');
  const currentDoctorId = window.doctorDataManager.getCurrentDoctorId();
  console.log('Current Doctor ID:', currentDoctorId);
  
  if (!currentDoctorId) {
    console.error('❌ No current doctor ID found - this will cause patient addition to fail');
    return;
  }
  
  // Test 2: Check if we can get doctor patients
  console.log('\n🔍 Test 2: Doctor Patients Access');
  const doctorPatients = window.doctorDataManager.getDoctorPatients(currentDoctorId);
  console.log('Current doctor patients count:', doctorPatients.length);
  
  // Test 3: Try to add a test patient
  console.log('\n🔍 Test 3: Adding Test Patient');
  const testPatientData = {
    name: 'Test Patient ' + Date.now(),
    phone: '1234567890',
    age: 30,
    gender: 'male',
    notes: 'Test patient for verification',
    totalCost: 100.00
  };
  
  console.log('Test patient data:', testPatientData);
  
  const success = window.doctorDataManager.addPatient(testPatientData);
  
  if (success) {
    console.log('✅ Test patient added successfully!');
    
    // Verify the patient was actually added
    const updatedPatients = window.doctorDataManager.getDoctorPatients(currentDoctorId);
    console.log('Updated patients count:', updatedPatients.length);
    
    const addedPatient = updatedPatients.find(p => p.name === testPatientData.name);
    if (addedPatient) {
      console.log('✅ Patient found in storage:', addedPatient);
      
      // Clean up - remove the test patient
      const filteredPatients = updatedPatients.filter(p => p.name !== testPatientData.name);
      const patientsKey = `patients_${currentDoctorId}`;
      localStorage.setItem(patientsKey, JSON.stringify(filteredPatients));
      console.log('🧹 Test patient cleaned up');
    } else {
      console.error('❌ Test patient not found in storage after addition');
    }
  } else {
    console.error('❌ Failed to add test patient');
  }
  
  // Test 4: Check localStorage keys
  console.log('\n🔍 Test 4: localStorage Keys');
  const allKeys = Object.keys(localStorage);
  const doctorKeys = allKeys.filter(key => key.startsWith('patients_'));
  console.log('Doctor-specific patient keys:', doctorKeys);
  
  doctorKeys.forEach(key => {
    const patients = JSON.parse(localStorage.getItem(key) || '[]');
    console.log(`${key}: ${patients.length} patients`);
  });
  
  console.log('\n✅ Patient Addition Test Complete!');
}

// Test patient addition on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', testPatientAddition);
} else {
  testPatientAddition();
}

// Make function globally available
window.testPatientAddition = testPatientAddition; 