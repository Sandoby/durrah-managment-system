/**
 * Test Script for Doctor Selection and Dashboard Routing
 * This script tests that when an admin selects a doctor, the dashboard shows the correct doctor's data
 */

function testDoctorSelection() {
  console.log('🧪 Testing Doctor Selection and Dashboard Routing...');
  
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
  
  // Test 1: Check selectedDoctorId in localStorage
  console.log('\n🔍 Test 1: Selected Doctor ID');
  const selectedDoctorId = localStorage.getItem('selectedDoctorId');
  console.log('Selected Doctor ID from localStorage:', selectedDoctorId);
  
  // Test 2: Check current doctor ID in data manager
  console.log('\n🔍 Test 2: Current Doctor ID in Data Manager');
  const currentDoctorId = window.doctorDataManager.getCurrentDoctorId();
  console.log('Current Doctor ID in Data Manager:', currentDoctorId);
  
  // Test 3: Check if they match
  console.log('\n🔍 Test 3: ID Matching');
  if (selectedDoctorId === currentDoctorId) {
    console.log('✅ Selected Doctor ID matches Current Doctor ID');
  } else {
    console.log('❌ Selected Doctor ID does NOT match Current Doctor ID');
    console.log('This indicates a routing problem!');
  }
  
  // Test 4: Get doctor information
  console.log('\n🔍 Test 4: Doctor Information');
  const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
  console.log('Total doctors in system:', doctors.length);
  
  if (selectedDoctorId) {
    const selectedDoctor = doctors.find(d => d.id === selectedDoctorId);
    if (selectedDoctor) {
      console.log('✅ Selected Doctor Found:', {
        id: selectedDoctor.id,
        name: selectedDoctor.name,
        specialization: selectedDoctor.specialization
      });
    } else {
      console.log('❌ Selected Doctor NOT found in doctors list');
    }
  }
  
  if (currentDoctorId) {
    const currentDoctor = doctors.find(d => d.id === currentDoctorId);
    if (currentDoctor) {
      console.log('✅ Current Doctor Found:', {
        id: currentDoctor.id,
        name: currentDoctor.name,
        specialization: currentDoctor.specialization
      });
    } else {
      console.log('❌ Current Doctor NOT found in doctors list');
    }
  }
  
  // Test 5: Check patient data
  console.log('\n🔍 Test 5: Patient Data Access');
  const patients = window.doctorDataManager.getCurrentDoctorPatients();
  console.log('Patients count for current doctor:', patients.length);
  
  if (selectedDoctorId && currentDoctorId && selectedDoctorId === currentDoctorId) {
    const selectedDoctorPatients = window.doctorDataManager.getDoctorPatients(selectedDoctorId);
    console.log('Patients count for selected doctor:', selectedDoctorPatients.length);
    
    if (patients.length === selectedDoctorPatients.length) {
      console.log('✅ Patient data matches between selected and current doctor');
    } else {
      console.log('❌ Patient data does NOT match between selected and current doctor');
    }
  }
  
  // Test 6: Check appointments data
  console.log('\n🔍 Test 6: Appointments Data Access');
  const appointments = window.doctorDataManager.getCurrentDoctorAppointments();
  console.log('Appointments count for current doctor:', appointments.length);
  
  if (selectedDoctorId && currentDoctorId && selectedDoctorId === currentDoctorId) {
    const selectedDoctorAppointments = window.doctorDataManager.getDoctorAppointments(selectedDoctorId);
    console.log('Appointments count for selected doctor:', selectedDoctorAppointments.length);
    
    if (appointments.length === selectedDoctorAppointments.length) {
      console.log('✅ Appointments data matches between selected and current doctor');
    } else {
      console.log('❌ Appointments data does NOT match between selected and current doctor');
    }
  }
  
  // Test 7: Check payments data
  console.log('\n🔍 Test 7: Payments Data Access');
  const payments = window.doctorDataManager.getCurrentDoctorPayments();
  console.log('Payments count for current doctor:', payments.length);
  
  if (selectedDoctorId && currentDoctorId && selectedDoctorId === currentDoctorId) {
    const selectedDoctorPayments = window.doctorDataManager.getDoctorPayments(selectedDoctorId);
    console.log('Payments count for selected doctor:', selectedDoctorPayments.length);
    
    if (payments.length === selectedDoctorPayments.length) {
      console.log('✅ Payments data matches between selected and current doctor');
    } else {
      console.log('❌ Payments data does NOT match between selected and current doctor');
    }
  }
  
  // Test 8: Check page display
  console.log('\n🔍 Test 8: Page Display');
  const doctorNameElement = document.getElementById('doctorName');
  const doctorSpecializationElement = document.getElementById('doctorSpecialization');
  
  if (doctorNameElement) {
    console.log('Doctor Name Display:', doctorNameElement.textContent);
  }
  
  if (doctorSpecializationElement) {
    console.log('Doctor Specialization Display:', doctorSpecializationElement.textContent);
  }
  
  // Test 9: Verify correct doctor is displayed
  console.log('\n🔍 Test 9: Display Verification');
  if (selectedDoctorId && currentDoctorId && selectedDoctorId === currentDoctorId) {
    const selectedDoctor = doctors.find(d => d.id === selectedDoctorId);
    if (selectedDoctor && doctorNameElement) {
      const expectedName = `د. ${selectedDoctor.name}`;
      const actualName = doctorNameElement.textContent.trim();
      
      if (actualName.includes(selectedDoctor.name)) {
        console.log('✅ Correct doctor name is displayed');
      } else {
        console.log('❌ Wrong doctor name is displayed');
        console.log('Expected:', expectedName);
        console.log('Actual:', actualName);
      }
    }
  }
  
  console.log('\n✅ Doctor Selection Test Complete!');
  
  // Summary
  console.log('\n📋 Summary:');
  if (currentUser.role === 'admin') {
    if (selectedDoctorId && currentDoctorId && selectedDoctorId === currentDoctorId) {
      console.log('👑 Admin: Successfully viewing selected doctor dashboard');
    } else if (selectedDoctorId && !currentDoctorId) {
      console.log('❌ Admin: Selected doctor but data manager not using it');
    } else if (!selectedDoctorId) {
      console.log('👑 Admin: No doctor selected - viewing admin dashboard');
    } else {
      console.log('❌ Admin: Doctor selection mismatch detected');
    }
  } else if (currentUser.role === 'doctor') {
    console.log('👨‍⚕️ Doctor: Viewing own dashboard');
  } else {
    console.log('❓ Unknown role: Cannot determine dashboard type');
  }
}

// Test doctor selection on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', testDoctorSelection);
} else {
  testDoctorSelection();
}

// Make function globally available
window.testDoctorSelection = testDoctorSelection; 