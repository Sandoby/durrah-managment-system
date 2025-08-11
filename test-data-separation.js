/**
 * Test Script for Doctor Data Separation System
 * Run this in the browser console to verify the system is working correctly
 */

function testDataSeparation() {
  console.log('🧪 Testing Doctor Data Separation System...');
  
  // Check if doctor data manager is available
  if (!window.doctorDataManager) {
    console.error('❌ Doctor Data Manager not found');
    return;
  }
  
  const context = window.doctorDataManager.getContextInfo();
  console.log('📋 Context Info:', context);
  
  // Test 1: Check current page type
  console.log('\n🔍 Test 1: Page Type Detection');
  console.log('Current Page:', window.location.pathname.split('/').pop());
  console.log('Is Aggregation Page:', context.isAggregationPage);
  console.log('Is Admin View:', context.isAdmin);
  
  // Test 2: Check data access
  console.log('\n🔍 Test 2: Data Access');
  const patients = window.doctorDataManager.getCurrentDoctorPatients();
  const appointments = window.doctorDataManager.getCurrentDoctorAppointments();
  const payments = window.doctorDataManager.getCurrentDoctorPayments();
  
  console.log('Patients Count:', patients.length);
  console.log('Appointments Count:', appointments.length);
  console.log('Payments Count:', payments.length);
  
  // Test 3: Check doctor-specific data
  console.log('\n🔍 Test 3: Doctor-Specific Data');
  if (context.doctorId) {
    const doctorPatients = window.doctorDataManager.getDoctorPatients(context.doctorId);
    const doctorAppointments = window.doctorDataManager.getDoctorAppointments(context.doctorId);
    const doctorPayments = window.doctorDataManager.getDoctorPayments(context.doctorId);
    
    console.log('Doctor ID:', context.doctorId);
    console.log('Doctor Patients:', doctorPatients.length);
    console.log('Doctor Appointments:', doctorAppointments.length);
    console.log('Doctor Payments:', doctorPayments.length);
  } else {
    console.log('No specific doctor ID found');
  }
  
  // Test 4: Check all doctors data (only on aggregation pages)
  console.log('\n🔍 Test 4: All Doctors Data');
  if (context.isAggregationPage) {
    const allDoctors = window.doctorDataManager.getAllDoctors();
    console.log('Total Doctors:', allDoctors.length);
    
    allDoctors.forEach(doctor => {
      const doctorPatients = window.doctorDataManager.getDoctorPatients(doctor.id);
      const doctorAppointments = window.doctorDataManager.getDoctorAppointments(doctor.id);
      const doctorPayments = window.doctorDataManager.getDoctorPayments(doctor.id);
      
      console.log(`Doctor ${doctor.name} (${doctor.id}):`, {
        patients: doctorPatients.length,
        appointments: doctorAppointments.length,
        payments: doctorPayments.length
      });
    });
  } else {
    console.log('Not on aggregation page - skipping all doctors test');
  }
  
  // Test 5: Check data isolation
  console.log('\n🔍 Test 5: Data Isolation');
  const allDoctors = window.doctorDataManager.getAllDoctors();
  if (allDoctors.length > 1) {
    const doctor1 = allDoctors[0];
    const doctor2 = allDoctors[1];
    
    const doctor1Patients = window.doctorDataManager.getDoctorPatients(doctor1.id);
    const doctor2Patients = window.doctorDataManager.getDoctorPatients(doctor2.id);
    
    // Check for any patient ID conflicts
    const doctor1PatientIds = doctor1Patients.map(p => p.id);
    const doctor2PatientIds = doctor2Patients.map(p => p.id);
    
    const conflicts = doctor1PatientIds.filter(id => doctor2PatientIds.includes(id));
    
    if (conflicts.length === 0) {
      console.log('✅ Data isolation verified - no patient ID conflicts');
    } else {
      console.error('❌ Data isolation issue - patient ID conflicts found:', conflicts);
    }
  } else {
    console.log('⚠️ Need at least 2 doctors to test data isolation');
  }
  
  // Test 6: Check localStorage keys
  console.log('\n🔍 Test 6: localStorage Keys');
  const allKeys = Object.keys(localStorage);
  const doctorKeys = allKeys.filter(key => 
    key.startsWith('patients_') || 
    key.startsWith('appointments_') || 
    key.startsWith('payments_')
  );
  
  console.log('Doctor-specific keys found:', doctorKeys.length);
  doctorKeys.forEach(key => {
    const data = JSON.parse(localStorage.getItem(key) || '[]');
    console.log(`${key}: ${data.length} items`);
  });
  
  console.log('\n✅ Data Separation Test Complete!');
}

// Test data separation on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', testDataSeparation);
} else {
  testDataSeparation();
}

// Make function globally available
window.testDataSeparation = testDataSeparation; 