/**
 * Debug Script for Patient Addition Issue
 * This script helps identify why adding patients is not working
 */

function debugPatientAddition() {
  console.log('🔍 Debugging Patient Addition Issue...');
  
  // Test 1: Check if form exists
  console.log('\n🔍 Test 1: Form Elements');
  const form = document.getElementById('addPatientForm');
  const nameInput = document.getElementById('patientName');
  const phoneInput = document.getElementById('patientPhone');
  const ageInput = document.getElementById('patientAge');
  const genderInput = document.getElementById('patientGender');
  const notesInput = document.getElementById('patientNotes');
  const costInput = document.getElementById('patientTotalCost');
  
  console.log('Form exists:', !!form);
  console.log('Name input exists:', !!nameInput);
  console.log('Phone input exists:', !!phoneInput);
  console.log('Age input exists:', !!ageInput);
  console.log('Gender input exists:', !!genderInput);
  console.log('Notes input exists:', !!notesInput);
  console.log('Cost input exists:', !!costInput);
  
  // Test 2: Check form submission
  console.log('\n🔍 Test 2: Form Submission');
  if (form) {
    console.log('Form action:', form.action);
    console.log('Form method:', form.method);
    
    // Check if event listener is attached
    const events = getEventListeners ? getEventListeners(form) : 'getEventListeners not available';
    console.log('Form event listeners:', events);
  }
  
  // Test 3: Check Doctor Data Manager
  console.log('\n🔍 Test 3: Doctor Data Manager');
  console.log('Doctor Data Manager exists:', !!window.doctorDataManager);
  
  if (window.doctorDataManager) {
    const context = window.doctorDataManager.getContextInfo();
    console.log('Context info:', context);
    
    // Test addPatient method
    console.log('addPatient method exists:', typeof window.doctorDataManager.addPatient === 'function');
  }
  
  // Test 4: Check current user
  console.log('\n🔍 Test 4: Current User');
  const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
  console.log('Current user:', currentUser);
  console.log('Is admin:', currentUser.role === 'admin');
  
  // Test 5: Check selected doctor
  console.log('\n🔍 Test 5: Selected Doctor');
  const selectedDoctorId = localStorage.getItem('selectedDoctorId');
  console.log('Selected doctor ID:', selectedDoctorId);
  
  if (selectedDoctorId) {
    const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    const selectedDoctor = doctors.find(d => d.id === selectedDoctorId);
    console.log('Selected doctor:', selectedDoctor);
  }
  
  // Test 6: Check modal elements
  console.log('\n🔍 Test 6: Modal Elements');
  const modal = document.getElementById('addPatientModal');
  const modalDoctorSelection = document.getElementById('modalDoctorSelection');
  const modalDoctorSelect = document.getElementById('modalDoctorSelect');
  
  console.log('Modal exists:', !!modal);
  console.log('Modal doctor selection exists:', !!modalDoctorSelection);
  console.log('Modal doctor select exists:', !!modalDoctorSelect);
  
  if (modalDoctorSelection) {
    console.log('Modal doctor selection display:', modalDoctorSelection.style.display);
  }
  
  // Test 7: Simulate form submission
  console.log('\n🔍 Test 7: Simulate Form Submission');
  if (form) {
    console.log('Attempting to trigger form submission...');
    
    // Fill form with test data
    if (nameInput) nameInput.value = 'Test Patient Debug';
    if (phoneInput) phoneInput.value = '1234567890';
    if (ageInput) ageInput.value = '30';
    if (genderInput) genderInput.value = 'male';
    if (notesInput) notesInput.value = 'Debug test patient';
    if (costInput) costInput.value = '100';
    
    // Trigger submit event
    const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
    form.dispatchEvent(submitEvent);
    
    console.log('Form submission event dispatched');
  }
  
  console.log('\n✅ Debug Complete!');
  console.log('Check the console for any errors or issues.');
}

// Test patient addition debug on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', debugPatientAddition);
} else {
  debugPatientAddition();
}

// Make function globally available
window.debugPatientAddition = debugPatientAddition; 