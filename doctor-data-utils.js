/**
 * Enhanced Doctor Data Management System
 * Ensures complete data separation between doctors
 * Aggregation only happens in admin views (start-menu.html and financial-management.html)
 */

class DoctorDataManager {
  constructor() {
    this.currentUser = null;
    this.currentDoctorId = null;
    this.isAdminView = false;
    this.isAggregationPage = false;
    this.initialize();
  }

  initialize() {
    console.log('🔧 Initializing Enhanced Doctor Data Manager...');
    
    // Check if we're on an aggregation page
    this.isAggregationPage = this.isAggregationPageView();
    
    // Get current user from session
    this.currentUser = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    
    if (this.currentUser.role === 'admin') {
      this.isAdminView = true;
      
      // Check if admin has selected a specific doctor
      const selectedDoctorId = localStorage.getItem('selectedDoctorId');
      if (selectedDoctorId) {
        this.currentDoctorId = selectedDoctorId;
        console.log('👑 Admin view initialized with selected doctor:', selectedDoctorId);
      } else {
        this.currentDoctorId = null;
        console.log('👑 Admin view initialized (no specific doctor selected)');
      }
    } else if (this.currentUser.role === 'doctor') {
      this.isAdminView = false;
      this.currentDoctorId = this.currentUser.userId;
      console.log('👨‍⚕️ Doctor view initialized for:', this.currentDoctorId);
    } else {
      // Try to get from URL parameters
      const urlParams = new URLSearchParams(window.location.search);
      const doctorId = urlParams.get('doctor');
      if (doctorId) {
        this.isAdminView = false;
        this.currentDoctorId = doctorId;
        console.log('🔗 Doctor view from URL:', doctorId);
      } else {
        this.isAdminView = true;
        this.currentDoctorId = null;
        console.log('📊 Default admin view');
      }
    }
  }

  // Check if current page is an aggregation page
  isAggregationPageView() {
    const currentPage = window.location.pathname.split('/').pop();
    return currentPage === 'start-menu.html' || currentPage === 'financial-management.html' || currentPage === 'patients.html';
  }

  // Get all doctors
  getAllDoctors() {
    const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
    const systemUsers = JSON.parse(localStorage.getItem('systemUsers') || '[]');
    const systemDoctors = systemUsers.filter(u => u.role === 'doctor');
    
    // Combine and deduplicate doctors
    const allDoctors = [...doctors, ...systemDoctors];
    
    // Remove duplicates based on ID
    const uniqueDoctors = [];
    const seenIds = new Set();
    
    allDoctors.forEach(doctor => {
      if (!seenIds.has(doctor.id)) {
        seenIds.add(doctor.id);
        uniqueDoctors.push(doctor);
      }
    });
    
    console.log(`✅ Loaded ${uniqueDoctors.length} unique doctors`);
    return uniqueDoctors;
  }

  // Get patients for specific doctor (strict separation)
  getDoctorPatients(doctorId) {
    if (!doctorId) {
      console.error('❌ Doctor ID is required');
      return [];
    }
    
    const patientsKey = `patients_${doctorId}`;
    const patients = JSON.parse(localStorage.getItem(patientsKey) || '[]');
    console.log(`✅ Loaded ${patients.length} patients for doctor ${doctorId}`);
    return patients;
  }

  // Get current doctor's patients (no aggregation unless on aggregation page)
  getCurrentDoctorPatients() {
    if (this.isAdminView && this.currentDoctorId) {
      // For admin with selected doctor, return that doctor's patients (regardless of page)
      console.log('👑 Admin view with selected doctor - returning doctor patients:', this.currentDoctorId);
      return this.getDoctorPatients(this.currentDoctorId);
    } else if (this.isAdminView && this.isAggregationPage) {
      // For admin on aggregation pages without selected doctor, return all patients
      console.log('👑 Admin view on aggregation page - returning all patients');
      return this.getAllPatients();
    } else if (this.isAdminView) {
      // For admin on non-aggregation pages without selected doctor, return empty list
      console.log('👑 Admin view on non-aggregation page without selected doctor - returning empty list');
      return [];
    } else {
      // For doctor users, return only their patients
      return this.getDoctorPatients(this.currentDoctorId);
    }
  }

  // Get all patients (for aggregation pages)
  getAllPatients() {
    if (!this.isAggregationPage) {
      console.error('❌ getAllPatients() can only be called on aggregation pages');
      return [];
    }

    const allDoctors = this.getAllDoctors();
    let allPatients = [];
    
    allDoctors.forEach(doctor => {
      const doctorPatients = this.getDoctorPatients(doctor.id);
      doctorPatients.forEach(patient => {
        patient.doctorName = doctor.name;
        patient.doctorId = doctor.id;
      });
      allPatients = allPatients.concat(doctorPatients);
    });
    
    console.log(`✅ Aggregated ${allPatients.length} patients from all doctors`);
    return allPatients;
  }

  // Add a new patient (strict doctor separation)
  addPatient(patientData) {
    // Determine target doctor ID
    let targetDoctorId = patientData.doctorId;
    
    if (!targetDoctorId) {
      if (this.isAdminView) {
        console.error('❌ Admin must specify doctorId when adding patients');
        return false;
      } else {
        targetDoctorId = this.currentDoctorId;
      }
    }
    
    if (!targetDoctorId) {
      console.error('❌ No doctor ID for adding patient');
      return false;
    }
    
    // Generate unique ID
    patientData.id = Date.now();
    patientData.doctorId = targetDoctorId;
    patientData.createdAt = new Date().toISOString();
    
    // Get existing patients for this specific doctor
    const patients = this.getDoctorPatients(targetDoctorId);
    
    // Add new patient
    patients.push(patientData);
    
    // Save to doctor-specific storage
    const patientsKey = `patients_${targetDoctorId}`;
    localStorage.setItem(patientsKey, JSON.stringify(patients));
    
    console.log(`✅ Added patient ${patientData.name} for doctor ${targetDoctorId}`);
    return true;
  }

  // Get appointments for specific doctor (strict separation)
  getDoctorAppointments(doctorId) {
    if (!doctorId) return [];
    
    const appointmentsKey = `appointments_${doctorId}`;
    const appointments = JSON.parse(localStorage.getItem(appointmentsKey) || '[]');
    console.log(`✅ Loaded ${appointments.length} appointments for doctor ${doctorId}`);
    return appointments;
  }

  // Get current doctor's appointments (no aggregation unless on aggregation page)
  getCurrentDoctorAppointments() {
    if (this.isAdminView && this.currentDoctorId) {
      // For admin with selected doctor, return that doctor's appointments (regardless of page)
      console.log('👑 Admin view with selected doctor - returning doctor appointments:', this.currentDoctorId);
      return this.getDoctorAppointments(this.currentDoctorId);
    } else if (this.isAdminView && this.isAggregationPage) {
      // For admin on aggregation pages without selected doctor, return all appointments
      return this.getAllAppointments();
    } else if (this.isAdminView) {
      console.log('⚠️ Admin view on non-aggregation page without selected doctor - returning empty appointment list');
      return [];
    } else {
      return this.getDoctorAppointments(this.currentDoctorId);
    }
  }

  // Get all appointments (only for aggregation pages)
  getAllAppointments() {
    if (!this.isAggregationPage) {
      console.error('❌ getAllAppointments() can only be called on aggregation pages');
      return [];
    }

    const allDoctors = this.getAllDoctors();
    let allAppointments = [];
    
    allDoctors.forEach(doctor => {
      const doctorAppointments = this.getDoctorAppointments(doctor.id);
      doctorAppointments.forEach(appointment => {
        appointment.doctorName = doctor.name;
        appointment.doctorId = doctor.id;
      });
      allAppointments = allAppointments.concat(doctorAppointments);
    });
    
    console.log(`✅ Aggregated ${allAppointments.length} appointments from all doctors`);
    return allAppointments;
  }

  // Add a new appointment (strict doctor separation)
  addAppointment(appointmentData) {
    let targetDoctorId = appointmentData.doctorId;
    
    if (!targetDoctorId) {
      if (this.isAdminView) {
        console.error('❌ Admin must specify doctorId when adding appointments');
        return false;
      } else {
        targetDoctorId = this.currentDoctorId;
      }
    }
    
    if (!targetDoctorId) {
      console.error('❌ No doctor ID for adding appointment');
      return false;
    }
    
    // Generate unique ID
    appointmentData.id = Date.now();
    appointmentData.doctorId = targetDoctorId;
    appointmentData.createdAt = new Date().toISOString();
    
    // Get existing appointments for this specific doctor
    const appointments = this.getDoctorAppointments(targetDoctorId);
    
    // Add new appointment
    appointments.push(appointmentData);
    
    // Save to doctor-specific storage
    const appointmentsKey = `appointments_${targetDoctorId}`;
    localStorage.setItem(appointmentsKey, JSON.stringify(appointments));
    
    console.log(`✅ Added appointment for ${appointmentData.patientName} with doctor ${targetDoctorId}`);
    return true;
  }

  // Get payments for specific doctor (strict separation)
  getDoctorPayments(doctorId) {
    if (!doctorId) return [];
    
    const paymentsKey = `payments_${doctorId}`;
    const payments = JSON.parse(localStorage.getItem(paymentsKey) || '[]');
    console.log(`✅ Loaded ${payments.length} payments for doctor ${doctorId}`);
    return payments;
  }

  // Get current doctor's payments (no aggregation unless on aggregation page)
  getCurrentDoctorPayments() {
    if (this.isAdminView && this.currentDoctorId) {
      // For admin with selected doctor, return that doctor's payments (regardless of page)
      console.log('👑 Admin view with selected doctor - returning doctor payments:', this.currentDoctorId);
      return this.getDoctorPayments(this.currentDoctorId);
    } else if (this.isAdminView && this.isAggregationPage) {
      // For admin on aggregation pages without selected doctor, return all payments
      return this.getAllPayments();
    } else if (this.isAdminView) {
      console.log('⚠️ Admin view on non-aggregation page without selected doctor - returning empty payment list');
      return [];
    } else {
      return this.getDoctorPayments(this.currentDoctorId);
    }
  }

  // Get all payments (only for aggregation pages)
  getAllPayments() {
    if (!this.isAggregationPage) {
      console.error('❌ getAllPayments() can only be called on aggregation pages');
      return [];
    }

    const allDoctors = this.getAllDoctors();
    let allPayments = [];
    
    allDoctors.forEach(doctor => {
      const doctorPayments = this.getDoctorPayments(doctor.id);
      doctorPayments.forEach(payment => {
        payment.doctorName = doctor.name;
        payment.doctorId = doctor.id;
      });
      allPayments = allPayments.concat(doctorPayments);
    });
    
    console.log(`✅ Aggregated ${allPayments.length} payments from all doctors`);
    return allPayments;
  }

  // Add a new payment (strict doctor separation)
  addPayment(paymentData) {
    try {
      console.log('💰 Adding payment:', paymentData);
      
      // Determine target doctor ID
      let targetDoctorId = paymentData.doctorId;
      
      if (!targetDoctorId) {
        if (this.isAdminView) {
          console.error('❌ Admin must specify doctorId when adding payments');
          return false;
        } else {
          targetDoctorId = this.currentDoctorId;
        }
      }
      
      // If still no doctor ID, try to find from patient data
      if (!targetDoctorId && paymentData.patientId) {
        console.log('🔍 Searching for doctor ID from patient data...');
        
        if (this.isAdminView) {
          // For admin, search through all doctors
          const allDoctors = this.getAllDoctors();
          for (const doctor of allDoctors) {
            const doctorPatients = this.getDoctorPatients(doctor.id);
            const foundPatient = doctorPatients.find(p => p.id == paymentData.patientId);
            if (foundPatient) {
              targetDoctorId = doctor.id;
              console.log('✅ Found doctor ID from patient data:', targetDoctorId);
              break;
            }
          }
        } else {
          // For doctor, search in their own patients
          const doctorPatients = this.getDoctorPatients(this.currentDoctorId);
          const foundPatient = doctorPatients.find(p => p.id == paymentData.patientId);
          if (foundPatient) {
            targetDoctorId = this.currentDoctorId;
            console.log('✅ Found doctor ID from patient data:', targetDoctorId);
          }
        }
      }
      
      if (!targetDoctorId) {
        console.error('❌ No doctor ID found for adding payment');
        return false;
      }
      
      // Validate payment data
      if (!paymentData.patientId) {
        console.error('❌ Patient ID is required');
        return false;
      }
      
      if (!paymentData.amount || paymentData.amount <= 0) {
        console.error('❌ Invalid payment amount');
        return false;
      }
      
      if (!paymentData.method) {
        console.error('❌ Payment method is required');
        return false;
      }
      
      // Generate unique ID
      paymentData.id = Date.now();
      paymentData.doctorId = targetDoctorId;
      paymentData.createdAt = new Date().toISOString();
      
      // Ensure payment has a proper date format
      if (!paymentData.date) {
        paymentData.date = new Date().toISOString().split('T')[0];
      } else if (typeof paymentData.date === 'string' && paymentData.date.includes('T')) {
        paymentData.date = paymentData.date.split('T')[0];
      }
      
      console.log(`📅 Payment date set to: ${paymentData.date}`);
      console.log(`👨‍⚕️ Final doctor ID: ${targetDoctorId}`);
      
      // Get existing payments for this specific doctor
      const payments = this.getDoctorPayments(targetDoctorId);
      
      // Add new payment
      payments.push(paymentData);
      
      // Save to doctor-specific storage
      const paymentsKey = `payments_${targetDoctorId}`;
      localStorage.setItem(paymentsKey, JSON.stringify(payments));
      
      console.log(`✅ Added payment ${paymentData.amount} for ${paymentData.patientName} with doctor ${targetDoctorId}`);
      return true;
      
    } catch (error) {
      console.error('❌ Error in addPayment:', error);
      return false;
    }
  }

  // Get doctor info
  getDoctorInfo(doctorId = null) {
    const targetDoctorId = doctorId || this.currentDoctorId;
    if (!targetDoctorId) return null;
    
    const allDoctors = this.getAllDoctors();
    return allDoctors.find(d => d.id === targetDoctorId);
  }

  // Get context info
  getContextInfo() {
    return {
      isAdmin: this.isAdminView,
      isAggregationPage: this.isAggregationPage,
      doctorId: this.currentDoctorId,
      currentUser: this.currentUser
    };
  }

  // Update page header
  updatePageHeader(defaultTitle = '') {
    const headerTitle = document.getElementById('pageTitle');
    if (headerTitle) {
      if (this.isAdminView && this.isAggregationPage) {
        headerTitle.textContent = defaultTitle || 'لوحة التحكم الإدارية';
      } else if (this.isAdminView) {
        headerTitle.textContent = defaultTitle || 'لوحة التحكم (عرض محدود)';
      } else {
        const doctorInfo = this.getDoctorInfo();
        if (doctorInfo) {
          headerTitle.textContent = `${defaultTitle || 'لوحة التحكم'} - ${doctorInfo.name}`;
        } else {
          headerTitle.textContent = defaultTitle || 'لوحة التحكم';
        }
      }
    }
  }

  // Calculate monthly revenue (respects doctor separation)
  calculateMonthlyRevenue(payments = null, doctorId = null) {
    const allPayments = payments || (doctorId ? this.getDoctorPayments(doctorId) : this.getCurrentDoctorPayments());
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    let monthlyRevenue = 0;
    
    console.log(`📊 Calculating monthly revenue for ${currentMonth + 1}/${currentYear}`);
    console.log(`📊 Total payments to check: ${allPayments.length}`);
    
    allPayments.forEach((payment, index) => {
      const amount = parseFloat(payment.amount) || 0;
      
      // Parse payment date
      let paymentDate;
      if (payment.date) {
        if (typeof payment.date === 'string') {
          if (payment.date.includes('T')) {
            paymentDate = new Date(payment.date);
          } else if (payment.date.includes('-')) {
            paymentDate = new Date(payment.date + 'T00:00:00');
          } else {
            paymentDate = new Date(payment.date);
          }
        } else {
          paymentDate = new Date(payment.date);
        }
      }
      
      if (paymentDate && !isNaN(paymentDate.getTime())) {
        const paymentMonth = paymentDate.getMonth();
        const paymentYear = paymentDate.getFullYear();
        
        if (paymentMonth === currentMonth && paymentYear === currentYear) {
          monthlyRevenue += amount;
        }
      }
    });
    
    console.log(`💰 Final monthly revenue: ${monthlyRevenue} ج.م`);
    return monthlyRevenue;
  }

  // Calculate total revenue for a specific doctor or current doctor
  calculateTotalRevenue(payments = null, doctorId = null) {
    const allPayments = payments || (doctorId ? this.getDoctorPayments(doctorId) : this.getCurrentDoctorPayments());
    const totalRevenue = allPayments.reduce((sum, payment) => sum + (parseFloat(payment.amount) || 0), 0);
    console.log(`💰 Total revenue calculated: ${totalRevenue} ج.م`);
    return totalRevenue;
  }

  // Calculate patient payments total (respects doctor separation)
  calculatePatientPayments(patientId, doctorId = null) {
    const targetDoctorId = doctorId || this.currentDoctorId;
    if (!targetDoctorId) {
      console.error('❌ No doctor ID for calculating patient payments');
      return 0;
    }
    
    const allPayments = this.getDoctorPayments(targetDoctorId);
    const patientPayments = allPayments.filter(pay => pay.patientId == patientId);
    const totalPaid = patientPayments.reduce((sum, pay) => sum + (parseFloat(pay.amount) || 0), 0);
    console.log(`💰 Patient ${patientId} total payments: ${totalPaid} ج.م`);
    return totalPaid;
  }

  // Get patient total cost (respects doctor separation)
  getPatientTotalCost(patientId, doctorId = null) {
    try {
      const targetDoctorId = doctorId || this.currentDoctorId;
      if (!targetDoctorId) {
        console.error('❌ No doctor ID for getting patient total cost');
        return 0;
      }
      
      const patients = this.getDoctorPatients(targetDoctorId);
      const patient = patients.find(p => p.id == patientId);
      if (patient) {
        const totalCost = parseFloat(patient.totalCost) || 0;
        console.log(`💰 Patient ${patientId} total cost: ${totalCost} ج.م`);
        return totalCost;
      }
      return 0;
    } catch (error) {
      console.error('❌ Error getting patient total cost:', error);
      return 0;
    }
  }

  // Calculate patient remaining amount (respects doctor separation)
  calculatePatientRemainingAmount(patientId, doctorId = null) {
    const targetDoctorId = doctorId || this.currentDoctorId;
    if (!targetDoctorId) {
      console.error('❌ No doctor ID for calculating patient remaining amount');
      return 0;
    }
    
    const totalCost = this.getPatientTotalCost(patientId, targetDoctorId);
    const totalPaid = this.calculatePatientPayments(patientId, targetDoctorId);
    const remaining = totalCost - totalPaid;
    console.log(`💰 Patient ${patientId} remaining amount: ${remaining} ج.م`);
    return remaining;
  }

  // Get pending payments count (respects doctor separation)
  getPendingPaymentsCount(patients = null, doctorId = null) {
    const targetDoctorId = doctorId || this.currentDoctorId;
    if (!targetDoctorId) {
      console.error('❌ No doctor ID for getting pending payments count');
      return 0;
    }
    
    const allPatients = patients || this.getDoctorPatients(targetDoctorId);
    let pendingCount = 0;
    
    allPatients.forEach(patient => {
      const totalCost = parseFloat(patient.totalCost) || 0;
      const totalPaid = this.calculatePatientPayments(patient.id, targetDoctorId);
      const remaining = totalCost - totalPaid;
      if (remaining > 0) {
        pendingCount++;
      }
    });
    
    console.log(`💰 Pending payments count: ${pendingCount}`);
    return pendingCount;
  }

  // Get financial statistics for dashboard (respects doctor separation)
  getFinancialStatistics(doctorId = null) {
    try {
      const targetDoctorId = doctorId || this.currentDoctorId;
      if (!targetDoctorId) {
        console.error('❌ No doctor ID for getting financial statistics');
        return {
          totalRevenue: 0,
          monthlyRevenue: 0,
          totalPatients: 0,
          pendingPayments: 0,
          totalAppointments: 0,
          todayAppointments: 0,
          upcomingAppointments: 0
        };
      }
      
      const allPayments = this.getDoctorPayments(targetDoctorId);
      const allPatients = this.getDoctorPatients(targetDoctorId);
      const allAppointments = this.getDoctorAppointments(targetDoctorId);
      
      const stats = {
        totalRevenue: this.calculateTotalRevenue(allPayments, targetDoctorId),
        monthlyRevenue: this.calculateMonthlyRevenue(allPayments, targetDoctorId),
        totalPatients: allPatients.length,
        pendingPayments: this.getPendingPaymentsCount(allPatients, targetDoctorId),
        totalAppointments: allAppointments.length,
        todayAppointments: this.calculateTodayAppointments(allAppointments),
        upcomingAppointments: this.calculateUpcomingAppointments(allAppointments)
      };
      
      console.log('📊 Financial statistics calculated:', stats);
      return stats;
    } catch (error) {
      console.error('❌ Error calculating financial statistics:', error);
      return {
        totalRevenue: 0,
        monthlyRevenue: 0,
        totalPatients: 0,
        pendingPayments: 0,
        totalAppointments: 0,
        todayAppointments: 0,
        upcomingAppointments: 0
      };
    }
  }

  // Get recent payments for display (respects doctor separation)
  getRecentPayments(limit = 10, doctorId = null) {
    const targetDoctorId = doctorId || this.currentDoctorId;
    if (!targetDoctorId) {
      console.error('❌ No doctor ID for getting recent payments');
      return [];
    }
    
    const allPayments = this.getDoctorPayments(targetDoctorId);
    const sortedPayments = [...allPayments].sort((a, b) => new Date(b.date) - new Date(a.date));
    const recentPayments = sortedPayments.slice(0, limit);
    
    // Enhance payment data with patient information
    const enhancedPayments = recentPayments.map(payment => {
      const patients = this.getDoctorPatients(targetDoctorId);
      const patient = patients.find(p => p.id == payment.patientId);
      return {
        ...payment,
        patientName: patient ? patient.name : 'مريض غير محدد',
        patientPhone: patient ? patient.phone : 'غير محدد'
      };
    });
    
    console.log(`💰 Recent payments retrieved: ${enhancedPayments.length}`);
    return enhancedPayments;
  }

  // Get pending patients (with remaining payments) - respects doctor separation
  getPendingPatients(doctorId = null) {
    const targetDoctorId = doctorId || this.currentDoctorId;
    if (!targetDoctorId) {
      console.error('❌ No doctor ID for getting pending patients');
      return [];
    }
    
    const allPatients = this.getDoctorPatients(targetDoctorId);
    const pendingPatients = [];
    
    allPatients.forEach(patient => {
      const totalCost = parseFloat(patient.totalCost) || 0;
      const totalPaid = this.calculatePatientPayments(patient.id, targetDoctorId);
      const remaining = totalCost - totalPaid;
      
      if (remaining > 0) {
        pendingPatients.push({
          ...patient,
          totalPaid: totalPaid,
          remainingAmount: remaining,
          paymentPercentage: totalCost > 0 ? ((totalPaid / totalCost) * 100).toFixed(1) : 0
        });
      }
    });
    
    // Sort by remaining amount (highest first)
    pendingPatients.sort((a, b) => b.remainingAmount - a.remainingAmount);
    
    console.log(`💰 Pending patients found: ${pendingPatients.length}`);
    return pendingPatients;
  }

  // Calculate today's appointments
  calculateTodayAppointments(appointments = null) {
    const allAppointments = appointments || this.getCurrentDoctorAppointments();
    const today = new Date().toISOString().split('T')[0];
    
    const todayAppointments = allAppointments.filter(app => app.date === today);
    console.log(`📅 Today's appointments: ${todayAppointments.length}`);
    return todayAppointments.length;
  }

  // Calculate upcoming appointments
  calculateUpcomingAppointments(appointments = null) {
    const allAppointments = appointments || this.getCurrentDoctorAppointments();
    const today = new Date().toISOString().split('T')[0];
    
    const upcomingAppointments = allAppointments.filter(app => app.date > today);
    console.log(`📅 Upcoming appointments: ${upcomingAppointments.length}`);
    return upcomingAppointments.length;
  }

  // Get patient by ID (respects doctor separation)
  getPatientById(patientId) {
    try {
      if (this.isAdminView && this.isAggregationPage) {
        // For admin on aggregation pages, search across all patients
        const allPatients = this.getAllPatients();
        const patient = allPatients.find(p => p.id == patientId);
        console.log(`🔍 Admin search for patient ${patientId}:`, patient ? 'found' : 'not found');
        return patient;
      } else if (this.isAdminView) {
        // For admin on non-aggregation pages, cannot search
        console.log('⚠️ Admin cannot search for patients on non-aggregation pages');
        return null;
      } else {
        // For doctor users, search in current doctor's patients
        const allPatients = this.getDoctorPatients(this.currentDoctorId);
        const patient = allPatients.find(p => p.id == patientId);
        console.log(`🔍 Doctor search for patient ${patientId}:`, patient ? 'found' : 'not found');
        return patient;
      }
    } catch (error) {
      console.error('❌ Error in getPatientById:', error);
      return null;
    }
  }

  // Update patient (respects doctor separation)
  updatePatient(patientId, patientData) {
    if (this.isAdminView && !this.isAggregationPage) {
      console.error('❌ Admin cannot update patients on non-aggregation pages');
      return false;
    }
    
    if (this.isAdminView && this.isAggregationPage) {
      // For admin on aggregation pages, find which doctor this patient belongs to
      const allPatients = this.getAllPatients();
      const patient = allPatients.find(p => p.id == patientId);
      if (!patient || !patient.doctorId) {
        console.error('❌ Patient not found or no doctor ID');
        return false;
      }
      
      const doctorPatients = this.getDoctorPatients(patient.doctorId);
      const patientIndex = doctorPatients.findIndex(p => p.id == patientId);
      
      if (patientIndex === -1) {
        console.error('❌ Patient not found in doctor\'s list');
        return false;
      }
      
      doctorPatients[patientIndex] = { ...doctorPatients[patientIndex], ...patientData };
      const patientsKey = `patients_${patient.doctorId}`;
      localStorage.setItem(patientsKey, JSON.stringify(doctorPatients));
      
      console.log(`✅ Updated patient ${patientData.name} for doctor ${patient.doctorId}`);
      return true;
    } else {
      // For doctor users
      const patients = this.getDoctorPatients(this.currentDoctorId);
      const patientIndex = patients.findIndex(p => p.id == patientId);
      
      if (patientIndex === -1) {
        console.error('❌ Patient not found');
        return false;
      }
      
      patients[patientIndex] = { ...patients[patientIndex], ...patientData };
      const patientsKey = `patients_${this.currentDoctorId}`;
      localStorage.setItem(patientsKey, JSON.stringify(patients));
      
      console.log(`✅ Updated patient ${patientData.name}`);
      return true;
    }
  }

  // Delete patient (respects doctor separation)
  deletePatient(patientId) {
    if (this.isAdminView && !this.isAggregationPage) {
      console.error('❌ Admin cannot delete patients on non-aggregation pages');
      return false;
    }
    
    if (this.isAdminView && this.isAggregationPage) {
      // For admin on aggregation pages, find which doctor this patient belongs to
      const allPatients = this.getAllPatients();
      const patient = allPatients.find(p => p.id == patientId);
      if (!patient || !patient.doctorId) {
        console.error('❌ Patient not found or no doctor ID');
        return false;
      }
      
      const doctorPatients = this.getDoctorPatients(patient.doctorId);
      const filteredDoctorPatients = doctorPatients.filter(p => p.id != patientId);
      
      if (filteredDoctorPatients.length === doctorPatients.length) {
        console.error('❌ Patient not found in doctor\'s list');
        return false;
      }
      
      const patientsKey = `patients_${patient.doctorId}`;
      localStorage.setItem(patientsKey, JSON.stringify(filteredDoctorPatients));
      
      console.log(`✅ Deleted patient ${patientId} from doctor ${patient.doctorId}`);
      return true;
    } else {
      // For doctor users
      const patients = this.getDoctorPatients(this.currentDoctorId);
      const filteredPatients = patients.filter(p => p.id != patientId);
      
      if (filteredPatients.length === patients.length) {
        console.error('❌ Patient not found');
        return false;
      }
      
      const patientsKey = `patients_${this.currentDoctorId}`;
      localStorage.setItem(patientsKey, JSON.stringify(filteredPatients));
      
      console.log(`✅ Deleted patient ${patientId}`);
      return true;
    }
  }

  // Get current doctor ID
  getCurrentDoctorId() {
    return this.currentDoctorId;
  }

  // Check if current view is admin
  isAdmin() {
    return this.isAdminView;
  }

  // Check if current page allows aggregation
  allowsAggregation() {
    return this.isAggregationPage;
  }
}

// Create global instance
window.doctorDataManager = new DoctorDataManager();