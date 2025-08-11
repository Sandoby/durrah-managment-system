/**
 * Test Script for Add Button Click
 * This script tests if the Add button click is working
 */

function testAddButton() {
  console.log('🔍 Testing Add Button Click...');
  
  // Test 1: Check if Add button exists
  const addButton = document.querySelector('#addPatientModal button[type="submit"]');
  console.log('Add button exists:', !!addButton);
  
  if (addButton) {
    console.log('Add button text:', addButton.textContent);
    console.log('Add button type:', addButton.type);
    console.log('Add button class:', addButton.className);
  }
  
  // Test 2: Check if form exists
  const form = document.getElementById('addPatientForm');
  console.log('Form exists:', !!form);
  
  // Test 3: Add a simple click handler to test
  if (addButton) {
    console.log('Adding test click handler...');
    addButton.addEventListener('click', function(e) {
      console.log('🎯 Add button clicked!');
      alert('Add button clicked! This is a test.');
    });
    console.log('✅ Test click handler added');
  }
  
  // Test 4: Check if addPatient function exists
  console.log('addPatient function exists:', typeof addPatient === 'function');
  
  // Test 5: Try to trigger a click programmatically
  if (addButton) {
    console.log('Attempting to trigger click programmatically...');
    addButton.click();
  }
  
  console.log('✅ Add Button Test Complete!');
}

// Test add button on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', testAddButton);
} else {
  testAddButton();
}

// Make function globally available
window.testAddButton = testAddButton; 