// Calendar Synchronization Utility
// This file provides shared calendar functionality across all pages

class CalendarSync {
  constructor() {
    this.currentDate = new Date();
    this.selectedDate = null;
    this.calendarInstances = new Map();
    this.eventListeners = [];
  }

  // Initialize calendar on any page
  initCalendar(containerId, options = {}) {
    const container = document.getElementById(containerId);
    if (!container) return null;

    // Get current doctor context
    const doctorContext = window.doctorDataManager ? window.doctorDataManager.getContextInfo() : null;
    const currentDoctorId = doctorContext ? doctorContext.doctorId : null;

    const defaultOptions = {
      initialView: 'dayGridMonth',
      locale: 'ar',
      height: 550,
      headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,listWeek'
      },
      buttonText: {
        today: 'اليوم',
        month: 'شهر',
        week: 'أسبوع',
        list: 'قائمة'
      },
      dayHeaderFormat: { weekday: 'long' },
      events: () => this.getAllAppointments(currentDoctorId),
      eventClick: this.handleEventClick.bind(this),
      eventDidMount: this.handleEventMount.bind(this),
      dateClick: this.handleDateClick.bind(this),
      editable: true,
      eventDrop: this.handleEventDrop.bind(this),
      eventResize: this.handleEventResize.bind(this)
    };

    const calendarOptions = { ...defaultOptions, ...options };
    
    // Destroy existing calendar if it exists
    if (this.calendarInstances.has(containerId)) {
      this.calendarInstances.get(containerId).destroy();
    }

    const calendar = new FullCalendar.Calendar(container, calendarOptions);
    calendar.render();
    
    this.calendarInstances.set(containerId, calendar);
    return calendar;
  }

  // Initialize calendar specifically for a doctor's dashboard
  initCalendarForDoctor(containerId, doctorId, options = {}) {
    const container = document.getElementById(containerId);
    if (!container) {
      console.error(`❌ Calendar container '${containerId}' not found`);
      return null;
    }

    const defaultOptions = {
      initialView: 'listWeek',
      locale: 'ar',
      height: 400,
      headerToolbar: {
        left: 'prev,next',
        center: 'title',
        right: 'dayGridMonth,listWeek'
      },
      buttonText: {
        month: 'شهر',
        list: 'قائمة'
      },
      events: () => this.getAllAppointments(doctorId),
      eventClick: this.handleEventClick.bind(this),
      eventDidMount: this.handleEventMount.bind(this),
      dateClick: this.handleDateClick.bind(this),
      editable: true,
      eventDrop: this.handleEventDrop.bind(this),
      eventResize: this.handleEventResize.bind(this)
    };

    const calendarOptions = { ...defaultOptions, ...options };
    
    // Destroy existing calendar if it exists
    if (this.calendarInstances.has(containerId)) {
      this.calendarInstances.get(containerId).destroy();
    }

    const calendar = new FullCalendar.Calendar(container, calendarOptions);
    calendar.render();
    
    // Store calendar instance with doctor reference
    this.calendarInstances.set(containerId, { calendar, doctorId });
    
    console.log(`✅ Doctor-specific calendar initialized for: ${doctorId}`);
    return calendar;
  }

  // Get all appointments from all doctors and patients
  getAllAppointments(doctorId = null) {
    const events = [];
    
    console.log('📅 Getting appointments for doctor:', doctorId);
    
    if (doctorId) {
      // Get appointments directly from appointments storage for specific doctor
      const appointmentsKey = `appointments_${doctorId}`;
      const allAppointments = JSON.parse(localStorage.getItem(appointmentsKey) || '[]');
      
      console.log('📅 Found appointments in storage:', allAppointments.length);
      console.log('📅 Raw appointments data:', allAppointments);
      
      // Get patients data for reference
      const patientsKey = `patients_${doctorId}`;
      const patients = JSON.parse(localStorage.getItem(patientsKey) || '[]');
      console.log('👥 Available patients:', patients.map(p => ({ id: p.id, name: p.name })));
      
      allAppointments.forEach((appointment, index) => {
        const color = this.getDoctorColor(doctorId);
        
        console.log(`📅 Processing appointment ${index + 1}:`, appointment);
        
        // Get the exact patient name from patients storage to ensure consistency
        let exactPatientName = appointment.patientName;
        let exactReason = appointment.reason;
        let patientId = appointment.patientId;
        
        // Try to get exact patient data from patients storage
        if (patientId) {
          const patient = patients.find(p => p.id == patientId);
          
          if (patient) {
            exactPatientName = patient.name;
            console.log(`👤 Found exact patient name: ${exactPatientName} for ID: ${patientId}`);
          } else {
            console.log(`⚠️ Patient not found for ID: ${patientId}`);
          }
        } else {
          console.log(`⚠️ No patient ID in appointment:`, appointment);
        }
        
        // Use the exact data from the appointment
        const eventTitle = `${exactPatientName || 'مريض'} - ${exactReason || appointment.note || 'موعد'}`;
        
        console.log(`📅 Creating event: ${eventTitle}`);
        console.log(`📅 Appointment details:`, {
          id: appointment.id,
          patientId: patientId,
          patientName: exactPatientName,
          reason: exactReason,
          date: appointment.date,
          time: appointment.time
        });
        
        events.push({
          id: `appointment_${appointment.id || Date.now()}`,
          title: eventTitle,
          date: appointment.date,
          time: appointment.time || '00:00',
          backgroundColor: color,
          borderColor: color,
          extendedProps: {
            appointmentId: appointment.id,
            patientId: patientId,
            patientName: exactPatientName,
            doctorId: appointment.doctorId,
            reason: exactReason,
            time: appointment.time,
            status: appointment.status || 'scheduled',
            type: 'appointment'
          }
        });
      });
    } else {
      // Get appointments from all doctors
      const doctors = JSON.parse(localStorage.getItem('doctors')) || [];
      
      doctors.forEach(doctor => {
        const appointmentsKey = `appointments_${doctor.id}`;
        const allAppointments = JSON.parse(localStorage.getItem(appointmentsKey) || '[]');
        
        allAppointments.forEach(appointment => {
          const color = this.getDoctorColor(doctor.id);
          
          // Get the exact patient name from patients storage
          let exactPatientName = appointment.patientName;
          let exactReason = appointment.reason;
          
          if (appointment.patientId) {
            const patientsKey = `patients_${doctor.id}`;
            const patients = JSON.parse(localStorage.getItem(patientsKey) || '[]');
            const patient = patients.find(p => p.id == appointment.patientId);
            
            if (patient) {
              exactPatientName = patient.name;
            }
          }
          
          const eventTitle = `${exactPatientName || 'مريض'} - ${exactReason || appointment.note || 'موعد'}`;
          
          events.push({
            id: `appointment_${appointment.id || Date.now()}`,
            title: eventTitle,
            date: appointment.date,
            time: appointment.time || '00:00',
            backgroundColor: color,
            borderColor: color,
            extendedProps: {
              appointmentId: appointment.id,
              patientId: appointment.patientId,
              patientName: exactPatientName,
              doctorId: appointment.doctorId,
              reason: exactReason,
              time: appointment.time,
              status: appointment.status || 'scheduled',
              type: 'appointment'
            }
          });
        });
      });
    }

    console.log('📅 Total events created:', events.length);
    console.log('📅 Final events:', events.map(e => ({ 
      title: e.title, 
      patientName: e.extendedProps.patientName, 
      reason: e.extendedProps.reason,
      patientId: e.extendedProps.patientId 
    })));
    return events;
  }

  // Generate consistent colors for doctors
  getDoctorColor(doctorId) {
    const colors = ['#0d6efd', '#28a745', '#dc3545', '#ffc107', '#6f42c1', '#20c997', '#fd7e14'];
    let hash = 0;
    for (let i = 0; i < doctorId.length; i++) {
      hash = doctorId.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  }

  // Handle event click
  handleEventClick(info) {
    const event = info.event;
    const patientId = event.extendedProps.patientId;
    const doctorId = event.extendedProps.doctorId;
    
    if (patientId && doctorId) {
      // Navigate to patient profile
      window.location.href = `profile.html?id=${patientId}&doctor=${doctorId}`;
    }
  }

  // Handle event mount (for styling)
  handleEventMount(info) {
    const event = info.event;
    const element = info.el;
    
    // Add custom styling based on event type
    if (event.extendedProps.type === 'appointment') {
      element.style.cursor = 'pointer';
    }
  }

  // Handle date click
  handleDateClick(info) {
    this.selectedDate = info.dateStr;
    this.showAddAppointmentModal(info.dateStr);
  }

  // Handle event drop (reschedule)
  handleEventDrop(info) {
    const event = info.event;
    const newDate = event.startStr;
    const patientId = event.extendedProps.patientId;
    const doctorId = event.extendedProps.doctorId;
    
    if (patientId && doctorId) {
      this.updateAppointmentDate(patientId, doctorId, event.id, newDate);
    }
  }

  // Handle event resize
  handleEventResize(info) {
    // Handle appointment duration changes if needed
    console.log('Event resized:', info.event);
  }

  // Show add appointment modal
  showAddAppointmentModal(date) {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'addAppointmentModal';
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">إضافة موعد جديد</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form id="addAppointmentForm">
              <div class="mb-3">
                <label class="form-label">التاريخ</label>
                <input type="date" class="form-control" id="appointmentDate" value="${date}" readonly>
              </div>
              <div class="mb-3">
                <label class="form-label">اسم المريض</label>
                <select class="form-select" id="appointmentPatient" required>
                  <option value="">اختر المريض</option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">سبب الموعد</label>
                <input type="text" class="form-control" id="appointmentReason" required>
              </div>
              <div class="mb-3">
                <label class="form-label">الوقت</label>
                <input type="time" class="form-control" id="appointmentTime" required>
              </div>
            </form>
          </div>
          <div class="modal-footer">
                              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إلغاء</button>

                  <button type="button" class="btn btn-primary" onclick="calendarSync.saveAppointment()">حفظ الموعد</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    
    // Load patients for dropdown
    this.loadPatientsForDropdown();
    
    // Pre-select current patient if available
    if (this.currentPatientContext) {
      setTimeout(() => {
        const select = document.getElementById('appointmentPatient');
        const targetValue = `${this.currentPatientContext.patientId}_${this.currentPatientContext.doctorId}`;
        console.log('🎯 Pre-selecting patient:', targetValue);
        if (select) {
          select.value = targetValue;
        }
      }, 100);
    }
    
    // Show modal
    const bootstrapModal = new bootstrap.Modal(modal);
    bootstrapModal.show();
    
    // Remove modal after hiding
    modal.addEventListener('hidden.bs.modal', () => {
      document.body.removeChild(modal);
    });
  }

  // Load patients for dropdown
  loadPatientsForDropdown() {
    const select = document.getElementById('appointmentPatient');
    if (!select) return;

    console.log('📋 Loading patients for appointment dropdown...');
    let allPatients = [];
    
    // Method 1: Try to get from doctors list (from systemUsers)
    const allUsers = JSON.parse(localStorage.getItem('systemUsers')) || [];
    const doctors = allUsers.filter(user => user.role === 'doctor');
    console.log('👨‍⚕️ Found doctors:', doctors.length);
    console.log('👨‍⚕️ Doctor details:', doctors.map(d => ({ id: d.id, name: d.name, type: typeof d.id })));
    
    doctors.forEach(doctor => {
      const patients = JSON.parse(localStorage.getItem(`patients_${doctor.id}`)) || [];
      console.log(`👥 Found ${patients.length} patients for doctor ${doctor.name} (${doctor.id})`);
      patients.forEach(patient => {
        // Add doctorId to patient data for proper handling
        patient.doctorId = doctor.id;
        patient.doctorName = doctor.name;
        allPatients.push(patient);
      });
    });
    
    // Method 2: Try to get current doctor's patients (fallback)
    let currentDoctorId = null;
    if (window.doctorDataManager) {
      const contextInfo = window.doctorDataManager.getContextInfo();
      currentDoctorId = contextInfo.doctorId;
    } else {
      currentDoctorId = localStorage.getItem('selectedDoctorId');
    }
    
    if (currentDoctorId && allPatients.length === 0) {
      console.log('🔍 Fallback: Loading patients for current doctor:', currentDoctorId);
      const currentPatients = JSON.parse(localStorage.getItem(`patients_${currentDoctorId}`)) || [];
      console.log(`👥 Found ${currentPatients.length} patients for current doctor`);
      
      // Find doctor name
      const currentDoctor = doctors.find(d => d.id == currentDoctorId);
      const doctorName = currentDoctor ? currentDoctor.name : 'الطبيب الحالي';
      console.log('👨‍⚕️ Current doctor info:', { id: currentDoctorId, name: doctorName });
      
      currentPatients.forEach(patient => {
        patient.doctorId = currentDoctorId;
        patient.doctorName = doctorName;
        allPatients.push(patient);
      });
    }
    
    // Method 3: Check URL parameters (for profile page)
    if (allPatients.length === 0) {
      const urlParams = new URLSearchParams(window.location.search);
      const urlDoctorId = urlParams.get('doctor');
      if (urlDoctorId) {
        console.log('🔍 URL Doctor ID found:', urlDoctorId);
        const urlPatients = JSON.parse(localStorage.getItem(`patients_${urlDoctorId}`)) || [];
        console.log(`👥 Found ${urlPatients.length} patients for URL doctor`);
        
        const urlDoctor = doctors.find(d => d.id === urlDoctorId);
        const doctorName = urlDoctor ? urlDoctor.name : 'طبيب';
        
        urlPatients.forEach(patient => {
          patient.doctorId = urlDoctorId;
          patient.doctorName = doctorName;
          allPatients.push(patient);
        });
      }
    }

    console.log('📊 Total patients loaded:', allPatients.length);
    
    select.innerHTML = '<option value="">اختر المريض</option>';
    
    if (allPatients.length === 0) {
      const noPatientOption = document.createElement('option');
      noPatientOption.value = '';
      noPatientOption.textContent = 'لا توجد مرضى متاحين';
      noPatientOption.disabled = true;
      select.appendChild(noPatientOption);
      console.log('⚠️ No patients found for dropdown');
    } else {
      allPatients.forEach(patient => {
        const option = document.createElement('option');
        option.value = `${patient.id}_${patient.doctorId}`;
        option.textContent = `${patient.name} (${patient.phone}) - د. ${patient.doctorName}`;
        option.setAttribute('data-patient-id', patient.id);
        option.setAttribute('data-doctor-id', patient.doctorId);
        select.appendChild(option);
        console.log(`👤 Added patient option: ID=${patient.id} (${typeof patient.id}), Doctor=${patient.doctorId}, Value="${option.value}"`);
      });
      console.log('✅ Patient dropdown populated with', allPatients.length, 'patients');
    }
  }

      // Save new appointment
    saveAppointment() {
      console.log('💾 Starting to save appointment...');
      
      // Trigger custom event for appointment creation
      const appointmentEvent = new CustomEvent('appointmentCreated', {
        detail: { timestamp: new Date().toISOString() }
      });
      window.dispatchEvent(appointmentEvent);
    
    const patientSelect = document.getElementById('appointmentPatient');
    const reason = document.getElementById('appointmentReason').value;
    const time = document.getElementById('appointmentTime').value;
    const date = document.getElementById('appointmentDate').value;

    console.log('📋 Appointment data:', { patient: patientSelect.value, reason, time, date });
    console.log('📋 Selected option:', patientSelect.selectedOptions[0]);
    console.log('📋 Selected option attributes:', {
      'data-patient-id': patientSelect.selectedOptions[0]?.getAttribute('data-patient-id'),
      'data-doctor-id': patientSelect.selectedOptions[0]?.getAttribute('data-doctor-id')
    });

    // Validate required fields
    if (!patientSelect.value || !reason || !time) {
      console.error('❌ Missing required fields:', {
        patient: !!patientSelect.value,
        reason: !!reason,
        time: !!time,
        date: !!date
      });
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    console.log('✅ All required fields present');

    // Parse patient and doctor IDs
    if (!patientSelect.value.includes('_')) {
      console.error('❌ Invalid patient selection format:', patientSelect.value);
      alert('خطأ: تنسيق اختيار المريض غير صحيح. يرجى إعادة تحديد المريض.');
      return;
    }

    const [patientId, doctorId] = patientSelect.value.split('_');
    console.log('👤 Raw Patient ID:', patientId, 'Raw Doctor ID:', doctorId);
    console.log('👤 Patient ID type:', typeof patientId, 'Doctor ID type:', typeof doctorId);
    
    // Validate IDs
    if (!patientId || !doctorId) {
      console.error('❌ Invalid patient or doctor ID:', { patientId, doctorId });
      alert('خطأ: معرف المريض أو الطبيب غير صحيح');
      return;
    }
    
    // Convert to proper types
    const numericPatientId = parseInt(patientId);
    console.log('👤 Converted Patient ID:', numericPatientId, 'Type:', typeof numericPatientId);
    
    // Create appointment object
    const appointment = {
      id: Date.now(),
      date: date,
      time: time,
      reason: reason,
      createdAt: new Date().toISOString()
    };
    
    console.log('📅 New appointment object:', appointment);

    // Add to patient's appointments
    const storageKey = `patients_${doctorId}`;
    console.log('🔑 localStorage key:', storageKey);
    
    const patientsData = localStorage.getItem(storageKey);
    console.log('💾 Raw localStorage data:', patientsData);
    
    const patients = JSON.parse(patientsData) || [];
    console.log('👥 Found patients for doctor:', patients.length);
    console.log('👥 Patient IDs in doctor list:', patients.map(p => ({ id: p.id, name: p.name, type: typeof p.id })));
    
    // Also check all doctors and their patients
    const allDoctors = JSON.parse(localStorage.getItem('systemUsers') || '[]').filter(u => u.role === 'doctor');
    console.log('👨‍⚕️ All doctors in system:', allDoctors.map(d => ({ id: d.id, name: d.name })));
    
    allDoctors.forEach(doctor => {
      const docPatients = JSON.parse(localStorage.getItem(`patients_${doctor.id}`) || '[]');
      console.log(`👨‍⚕️ Doctor ${doctor.name} (${doctor.id}) has ${docPatients.length} patients:`, 
        docPatients.map(p => ({ id: p.id, name: p.name, type: typeof p.id })));
    });
    
    // Try both string and numeric comparison
    let patientIndex = patients.findIndex(p => p.id == patientId);
    if (patientIndex === -1) {
      patientIndex = patients.findIndex(p => p.id == numericPatientId);
      console.log('🔍 Trying numeric patient ID, found index:', patientIndex);
    } else {
      console.log('🔍 Found patient with string ID, index:', patientIndex);
    }
    
    console.log('🔍 Final patient index:', patientIndex);
    
    if (patientIndex !== -1) {
      console.log('✅ Patient found! Name:', patients[patientIndex].name);
      
      if (!patients[patientIndex].appointments) {
        patients[patientIndex].appointments = [];
      }
      
      patients[patientIndex].appointments.push(appointment);
      console.log('✅ Added appointment to patient. Total appointments:', patients[patientIndex].appointments.length);
      
      localStorage.setItem(`patients_${doctorId}`, JSON.stringify(patients));
      console.log('💾 Saved to localStorage');
      
      // Update global patient data if this is the current patient (try both string and numeric)
      if (window.currentPatient && (window.currentPatient.id == patientId || window.currentPatient.id == numericPatientId)) {
        window.currentPatient.appointments = patients[patientIndex].appointments;
        console.log('🔄 Updated global current patient data');
      }
    } else {
      console.error('❌ Patient not found in doctor\'s patient list');
      console.error('🔍 Looking for patient ID:', patientId, '(type:', typeof patientId, ')');
      console.error('🔍 Also tried patient ID:', numericPatientId, '(type:', typeof numericPatientId, ')');
      console.error('🔍 Available patients in doctor list:', patients.map(p => ({ id: p.id, name: p.name, type: typeof p.id })));
      console.error('🔍 Doctor ID:', doctorId);
      console.error('🔍 localStorage key:', `patients_${doctorId}`);
      
      alert(`خطأ: لم يتم العثور على المريض في قائمة الطبيب
      
تفاصيل الخطأ:
- معرف المريض: ${patientId}
- معرف الطبيب: ${doctorId}
- عدد المرضى في القائمة: ${patients.length}

يرجى تحديث الصفحة والمحاولة مرة أخرى.`);
      return;
    }

    // Close modal
    const modal = document.getElementById('addAppointmentModal');
    if (modal) {
      bootstrap.Modal.getInstance(modal).hide();
    }
    
    // Update the appointment with exact patient data for consistency
    const updatedAppointment = {
      ...appointment,
      patientName: patients[patientIndex].name, // Use exact patient name
      patientPhone: patients[patientIndex].phone // Add phone for reference
    };
    
    // Update the appointment in the appointments array
    allAppointments[allAppointments.length - 1] = updatedAppointment;
    localStorage.setItem(appointmentsKey, JSON.stringify(allAppointments));
    
    console.log('✅ Updated appointment with exact patient data:', updatedAppointment);
    
    // Refresh all calendars
    console.log('🔄 Refreshing all calendars...');
    this.refreshAllCalendars();
    
    // Trigger storage event for other tabs
    window.dispatchEvent(new StorageEvent('storage', {
      key: appointmentsKey,
      newValue: JSON.stringify(allAppointments)
    }));
    
    console.log('✅ Appointment saved successfully');
    alert('تم إضافة الموعد بنجاح!');
  }

  // Update appointment date
  updateAppointmentDate(patientId, doctorId, appointmentId, newDate) {
    const patients = JSON.parse(localStorage.getItem(`patients_${doctorId}`)) || [];
    const patientIndex = patients.findIndex(p => p.id == patientId);
    
    if (patientIndex !== -1 && patients[patientIndex].appointments) {
      const appointmentIndex = patients[patientIndex].appointments.findIndex(a => 
        `appointment_${patientId}_${a.id}` === appointmentId
      );
      
      if (appointmentIndex !== -1) {
        patients[patientIndex].appointments[appointmentIndex].date = newDate;
        localStorage.setItem(`patients_${doctorId}`, JSON.stringify(patients));
        this.refreshAllCalendars();
      }
    }
  }

  // Refresh all calendar instances
  refreshAllCalendars() {
    console.log('🔄 Refreshing all calendars...');
    
    // Get current doctor context
    const doctorContext = window.doctorDataManager ? window.doctorDataManager.getContextInfo() : null;
    const contextDoctorId = doctorContext ? doctorContext.doctorId : null;
    
    console.log('👨‍⚕️ Current doctor context:', {
      isAdmin: doctorContext?.isAdmin,
      doctorId: contextDoctorId,
      doctorInfo: doctorContext?.doctorInfo
    });
    
    this.calendarInstances.forEach((calendarInstance, containerId) => {
      try {
        let calendar;
        
        // Handle both direct calendar instances and objects with calendar property
        if (calendarInstance.calendar) {
          calendar = calendarInstance.calendar;
        } else {
          calendar = calendarInstance;
        }
        
        if (calendar && typeof calendar.removeAllEvents === 'function') {
          calendar.removeAllEvents();
          
          // Get doctor ID for this calendar
          let doctorId = null;
          
          // Priority order for doctor ID:
          // 1. Calendar instance's doctorId
          // 2. Current doctor context
          // 3. URL parameter
          // 4. Session storage
          if (calendarInstance.doctorId) {
            doctorId = calendarInstance.doctorId;
          } else if (contextDoctorId) {
            doctorId = contextDoctorId;
          } else {
            const urlParams = new URLSearchParams(window.location.search);
            doctorId = urlParams.get('doctor') || sessionStorage.getItem('selectedDoctor');
          }
          
          console.log('📅 Refreshing calendar for doctor:', doctorId);
          
          // Use the original method to ensure events show up
          const appointmentsToShow = this.getAllAppointments(doctorId);
          
          if (appointmentsToShow.length > 0) {
            calendar.addEventSource(appointmentsToShow);
            console.log('✅ Added', appointmentsToShow.length, 'events to calendar');
          } else {
            console.log('⚠️ No appointments found for doctor:', doctorId);
          }
          
          // Force calendar to re-render
          calendar.render();
        } else {
          console.error('❌ Invalid calendar instance for container:', containerId);
        }
      } catch (error) {
        console.error('❌ Error refreshing calendar:', error);
      }
    });
  }
  
  // New method with data validation to prevent overwrites
  getAllAppointmentsWithValidation(doctorId = null) {
    const events = [];
    
    console.log('🔒 Getting appointments with validation for doctor:', doctorId);
    
    if (doctorId) {
      // Get appointments directly from appointments storage for specific doctor
      const appointmentsKey = `appointments_${doctorId}`;
      const allAppointments = JSON.parse(localStorage.getItem(appointmentsKey) || '[]');
      
      // Get patients data for reference
      const patientsKey = `patients_${doctorId}`;
      const patients = JSON.parse(localStorage.getItem(patientsKey) || '[]');
      
      console.log('🔒 Found appointments:', allAppointments.length);
      console.log('🔒 Available patients:', patients.map(p => ({ id: p.id, name: p.name })));
      
      // Create a map for quick patient lookup
      const patientMap = new Map();
      patients.forEach(patient => {
        patientMap.set(patient.id.toString(), patient);
        patientMap.set(patient.id, patient); // Handle both string and number IDs
      });
      
      allAppointments.forEach((appointment, index) => {
        const color = this.getDoctorColor(doctorId);
        
        console.log(`🔒 Processing appointment ${index + 1}:`, appointment);
        
        // Get the exact patient data with validation
        let exactPatientName = appointment.patientName;
        let exactReason = appointment.reason;
        let patientId = appointment.patientId;
        
        // Validate and get patient data
        if (patientId) {
          const patient = patientMap.get(patientId.toString()) || patientMap.get(patientId);
          
          if (patient) {
            // Always use the patient's actual name from the patients array
            exactPatientName = patient.name;
            console.log(`🔒 Using validated patient name: ${exactPatientName} for ID: ${patientId}`);
            
            // If the appointment has a different name, log the conflict
            if (appointment.patientName !== patient.name) {
              console.log(`⚠️ Name conflict detected: appointment="${appointment.patientName}" vs patient="${patient.name}"`);
            }
          } else {
            console.log(`⚠️ Patient not found for ID: ${patientId}, using appointment name: ${exactPatientName}`);
          }
        } else {
          console.log(`⚠️ No patient ID in appointment, using appointment name: ${exactPatientName}`);
        }
        
        // Create event title with validated data
        const eventTitle = `${exactPatientName || 'مريض'} - ${exactReason || appointment.note || 'موعد'}`;
        
        console.log(`🔒 Creating validated event: ${eventTitle}`);
        
        const event = {
          id: `appointment_${appointment.id || Date.now()}`,
          title: eventTitle,
          date: appointment.date,
          time: appointment.time || '00:00',
          backgroundColor: color,
          borderColor: color,
          extendedProps: {
            appointmentId: appointment.id,
            patientId: patientId,
            patientName: exactPatientName,
            doctorId: appointment.doctorId,
            reason: exactReason,
            time: appointment.time,
            status: appointment.status || 'scheduled',
            type: 'appointment',
            validated: true // Mark as validated
          }
        };
        
        events.push(event);
        
        console.log(`🔒 Final event data:`, {
          title: event.title,
          patientName: event.extendedProps.patientName,
          patientId: event.extendedProps.patientId,
          reason: event.extendedProps.reason
        });
      });
    }
    
    console.log('🔒 Total validated events created:', events.length);
    return events;
  }

  // Initialize calendar with doctor-specific filtering
  initCalendarForDoctor(containerId, doctorId, options = {}) {
    const container = document.getElementById(containerId);
    if (!container) return null;

    const defaultOptions = {
      initialView: 'dayGridMonth',
      locale: 'ar',
      height: 550,
      headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,listWeek'
      },
      buttonText: {
        today: 'اليوم',
        month: 'شهر',
        week: 'أسبوع',
        list: 'قائمة'
      },
      dayHeaderFormat: { weekday: 'long' },
      events: this.getAllAppointments(doctorId),
      eventClick: this.handleEventClick.bind(this),
      eventDidMount: this.handleEventMount.bind(this),
      dateClick: this.handleDateClick.bind(this),
      editable: true,
      eventDrop: this.handleEventDrop.bind(this),
      eventResize: this.handleEventResize.bind(this)
    };

    const calendarOptions = { ...defaultOptions, ...options };
    
    // Destroy existing calendar if it exists
    if (this.calendarInstances.has(containerId)) {
      this.calendarInstances.get(containerId).destroy();
    }

    const calendar = new FullCalendar.Calendar(container, calendarOptions);
    calendar.render();
    
    this.calendarInstances.set(containerId, calendar);
    return calendar;
  }

  // Add event listener for calendar updates
  addEventListener(event, callback) {
    this.eventListeners.push({ event, callback });
  }

  // Remove event listener
  removeEventListener(event, callback) {
    this.eventListeners = this.eventListeners.filter(listener => 
      !(listener.event === event && listener.callback === callback)
    );
  }

  // Trigger event
  triggerEvent(event, data) {
    this.eventListeners.forEach(listener => {
      if (listener.event === event) {
        listener.callback(data);
      }
    });
  }

  // Get appointments for specific date
  getAppointmentsForDate(date) {
    const events = this.getAllAppointments();
    return events.filter(event => event.date === date);
  }

  // Get appointments for specific patient
  getAppointmentsForPatient(patientId) {
    const events = this.getAllAppointments();
    return events.filter(event => event.extendedProps.patientId == patientId);
  }

  // Get appointments for specific doctor
  getAppointmentsForDoctor(doctorId) {
    const events = this.getAllAppointments();
    return events.filter(event => event.extendedProps.doctorId == doctorId);
  }

  // Delete appointment
  deleteAppointment(patientId, doctorId, appointmentId) {
    const patients = JSON.parse(localStorage.getItem(`patients_${doctorId}`)) || [];
    const patientIndex = patients.findIndex(p => p.id == patientId);
    
    if (patientIndex !== -1 && patients[patientIndex].appointments) {
      patients[patientIndex].appointments = patients[patientIndex].appointments.filter(
        a => a.id != appointmentId
      );
      localStorage.setItem(`patients_${doctorId}`, JSON.stringify(patients));
      this.refreshAllCalendars();
      return true;
    }
    return false;
  }

  // Export calendar data
  exportCalendarData() {
    const events = this.getAllAppointments();
    const csvContent = [
      ['التاريخ', 'الوقت', 'اسم المريض', 'رقم الهاتف', 'السبب', 'الطبيب'],
      ...events.map(event => [
        event.date,
        event.extendedProps.time || '',
        event.extendedProps.patientName,
        event.extendedProps.patientPhone || '',
        event.extendedProps.reason || '',
        event.extendedProps.doctorName || ''
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `appointments_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // Get calendar statistics
  getCalendarStats() {
    const events = this.getAllAppointments();
    const today = new Date().toISOString().split('T')[0];
    const currentMonth = new Date().toISOString().slice(0, 7);
    
    return {
      total: events.length,
      today: events.filter(e => e.date === today).length,
      thisMonth: events.filter(e => e.date.startsWith(currentMonth)).length,
      upcoming: events.filter(e => e.date >= today).length
    };
  }
}

// Create global instance
window.calendarSync = new CalendarSync();

// Auto-refresh calendars when data changes
window.addEventListener('storage', (e) => {
  if (e.key && (e.key.includes('patients_') || e.key === 'doctors')) {
    setTimeout(() => {
      window.calendarSync.refreshAllCalendars();
    }, 100);
  }
});

// Create global instance
if (typeof window !== 'undefined') {
  console.log('🔄 Creating global CalendarSync instance...');
  window.calendarSync = new CalendarSync();
  console.log('✅ Global CalendarSync instance created');
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CalendarSync;
} 