// Global Language Management System
class LanguageManager {
    constructor() {
        this.currentLanguage = 'ar'; // Default to Arabic
        this.translations = {
            ar: {
                // Login Page
                loginTitle: 'تسجيل الدخول',
                username: 'اسم المستخدم',
                password: 'كلمة المرور',
                loginButton: 'دخول',
                loginError: 'خطأ في اسم المستخدم أو كلمة المرور',
                welcomeMessage: 'مرحباً بك في نظام إدارة العيادة',
                
                // Language Selector
                languageLabel: 'اللغة',
                arabic: 'عربي',
                english: 'English',
                
                // Navigation
                dashboard: 'لوحة التحكم',
                patients: 'المرضى',
                appointments: 'المواعيد',
                financial: 'المالية',
                settings: 'الإعدادات',
                profile: 'الملف الشخصي',
                logout: 'تسجيل الخروج',
                
                // Common Actions
                add: 'إضافة',
                edit: 'تعديل',
                delete: 'حذف',
                save: 'حفظ',
                cancel: 'إلغاء',
                search: 'بحث',
                filter: 'تصفية',
                export: 'تصدير',
                print: 'طباعة',
                sync: 'مزامنة',
                
                // Patient Management
                patientName: 'اسم المريض',
                patientPhone: 'رقم الهاتف',
                patientAge: 'العمر',
                patientGender: 'الجنس',
                male: 'ذكر',
                female: 'أنثى',
                patientNotes: 'ملاحظات',
                totalCost: 'التكلفة الإجمالية',
                totalPaid: 'إجمالي المدفوع',
                remaining: 'المتبقي',
                addPatient: 'إضافة مريض جديد',
                patientProfile: 'الملف الشخصي للمريض',
                
                // Financial
                revenue: 'الإيرادات',
                payments: 'المدفوعات',
                invoices: 'الفواتير',
                amount: 'المبلغ',
                paymentMethod: 'طريقة الدفع',
                cash: 'نقدي',
                card: 'بطاقة',
                transfer: 'تحويل',
                check: 'شيك',
                date: 'التاريخ',
                status: 'الحالة',
                paid: 'مدفوع',
                unpaid: 'غير مدفوع',
                pending: 'في الانتظار',
                
                // Settings
                generalSettings: 'الإعدادات العامة',
                clinicName: 'اسم العيادة',
                clinicPhone: 'هاتف العيادة',
                clinicAddress: 'عنوان العيادة',
                workingHours: 'ساعات العمل',
                currencySettings: 'إعدادات العملة',
                languageSettings: 'إعدادات اللغة',
                
                // Messages
                success: 'تم بنجاح',
                error: 'حدث خطأ',
                confirm: 'تأكيد',
                loading: 'جاري التحميل...',
                noData: 'لا توجد بيانات',
                saveSuccess: 'تم الحفظ بنجاح',
                deleteConfirm: 'هل أنت متأكد من الحذف؟',
                
                // Time
                today: 'اليوم',
                yesterday: 'أمس',
                tomorrow: 'غداً',
                thisWeek: 'هذا الأسبوع',
                thisMonth: 'هذا الشهر',
                thisYear: 'هذا العام',
                
                // Status
                active: 'نشط',
                inactive: 'غير نشط',
                completed: 'مكتمل',
                cancelled: 'ملغي',
                scheduled: 'مجدول',
                
                // Medical Terms
                doctor: 'طبيب',
                nurse: 'ممرض',
                receptionist: 'موظف استقبال',
                admin: 'مدير',
                appointment: 'موعد',
                visit: 'زيارة',
                treatment: 'علاج',
                diagnosis: 'تشخيص',
                prescription: 'وصفة طبية',
                
                // Statistics
                totalPatients: 'إجمالي المرضى',
                totalAppointments: 'إجمالي المواعيد',
                totalRevenue: 'إجمالي الإيرادات',
                todayAppointments: 'مواعيد اليوم',
                monthlyRevenue: 'الإيرادات الشهرية',
                pendingPayments: 'المدفوعات المعلقة',
                completedPayments: 'مكتمل الدفع',
                
                // All Patients Modal
                allPatients: 'جميع المرضى',
                allPatientsInClinic: 'جميع المرضى في العيادة',
                searchPatientByName: 'البحث عن مريض بالاسم...',
                allDoctors: 'جميع الأطباء',
                allStatuses: 'جميع الحالات',
                actions: 'الإجراءات',
                viewProfile: 'عرض الملف',
                printInvoice: 'طباعة الفاتورة',
                exportList: 'تصدير القائمة',
                close: 'إغلاق',
                patientsList: 'مرضى',
                exportSuccess: '✅ تم تصدير قائمة المرضى بنجاح!',
                exportError: 'حدث خطأ في تصدير قائمة المرضى',
                patientNotFound: '❌ لم يتم العثور على بيانات المريض',
                printError: 'حدث خطأ في طباعة الفاتورة',
                patientInvoice: 'فاتورة المريض',
                printDate: 'تاريخ الطباعة',
                patientInformation: 'معلومات المريض',
                notSpecified: 'غير محدد',
                paymentDetails: 'تفاصيل المدفوعات',
                date: 'التاريخ',
                amount: 'المبلغ',
                paymentMethod: 'الطريقة',
                cash: 'نقدي',
                noPaymentsRecorded: 'لا توجد مدفوعات مسجلة',
                accountSummary: 'ملخص الحساب',
                totalPaid: 'إجمالي المدفوع',
                remaining: 'المتبقي',
                thankYouMessage: 'شكراً لثقتكم في',
                forInquiries: 'للاستفسارات',
                
                // Start Menu
                mainMenuTitle: 'القائمة الرئيسية - عيادات الدرة',
                clinicName: 'عيادات الدرة',
                selectUserType: 'اختر نوع المستخدم للمتابعة',
                systemManager: 'مدير النظام',
                systemManagerDesc: 'إدارة كاملة للعيادة والمستخدمين',
                doctor: 'طبيب',
                doctorDesc: 'إدارة المرضى والمواعيد',
                receptionist: 'موظف استقبال',
                receptionistDesc: 'إدارة المواعيد والاستقبال',
                nurse: 'ممرض/ممرضة',
                nurseDesc: 'مساعدة الأطباء ومتابعة المرضى',
                quickActions: '⚡ الإجراءات السريعة',
                userManagement: 'إدارة المستخدمين',
                viewAppointments: 'عرض المواعيد',
                exportData: 'تصدير البيانات',
                backup: 'نسخ احتياطي',
                importBackup: 'استيراد نسخة احتياطية',
                financialManagement: 'إدارة المالية',
                settings: 'الإعدادات',
                subscriptionStatus: 'حالة الاشتراك',
                clinicStats: '📊 إحصائيات العيادة',
                totalDoctors: 'إجمالي الأطباء',
                refreshStats: 'تحديث الإحصائيات',
                
                // Subscription Status
                freeVersion: 'النسخة المجانية',
                withAds: 'مع الإعلانات',
                trialVersion: 'النسخة التجريبية',
                daysLeft: 'يوم متبقي',
                upgradeToPremium: 'ترقية إلى النسخة المميزة',
                viewDetails: 'عرض التفاصيل',
                allowedDoctors: 'الأطباء المسموح',
                allowedPatients: 'المرضى المسموح',
                unlimited: 'غير محدود',
                availableFeatures: 'الميزات المتاحة',
                allFeatures: 'جميع الميزات',
                basicPatientManagement: 'إدارة المرضى الأساسية',
                appointmentScheduling: 'جدولة المواعيد',
                basicFinancial: 'التقارير المالية الأساسية',
                multiLanguage: 'دعم متعدد اللغات',
                advancedPatientManagement: 'إدارة المرضى المتقدمة',
                calendarSync: 'مزامنة التقويم',
                customIntegrations: 'تكامل مخصص',
                whiteLabel: 'علامة تجارية مخصصة',
                dedicatedSupport: 'دعم مخصص',
                subscriptionInfo: 'معلومات الاشتراك',
                subscriptionType: 'نوع الاشتراك',
                freeVersionMessage: 'أنت تستخدم النسخة المجانية مع الإعلانات. ترقية إلى النسخة المميزة لإزالة الإعلانات والحصول على ميزات إضافية.',
                
                // Doctor Dashboard
                doctorDashboardTitle: 'لوحة تحكم الطبيب - عيادات الدرة',
                doctorDashboard: '👨‍⚕️ لوحة تحكم الطبيب',
                upcomingAppointments: 'المواعيد القادمة',
                viewAllPatients: 'عرض جميع المرضى',
                financialReports: 'التقارير المالية',
                editProfile: 'تعديل الملف الشخصي',
                todaySchedule: '📅 مواعيد اليوم',
                noAppointmentsToday: 'لا توجد مواعيد اليوم',
                recentActivities: '🕒 الأنشطة الحديثة',
                noRecentActivities: 'لا توجد أنشطة حديثة',
                appointmentsCalendar: '📅 تقويم المواعيد',
                
                // Patients Page
                patientsListTitle: 'قائمة المرضى - عيادات الدرة',
                patientsList: '👥 قائمة المرضى',
                patientsManagementDesc: 'إدارة بيانات المرضى والمواعيد',
                selectGender: 'اختر الجنس',
                responsibleDoctor: '👨‍⚕️ الطبيب المسؤول *',
                selectDoctor: '-- اختر الطبيب --',
                
                // Financial Page
                financialManagementTitle: 'الإدارة المالية - عيادات الدرة',
                financialManagement: '💰 الإدارة المالية',
                financialManagementDesc: 'إدارة الإيرادات والمصروفات والمدفوعات',
                financialActions: '🛠️ إجراءات مالية',
                addNewPayment: 'إضافة دفعة جديدة',
                recentPayments: '💰 آخر المدفوعات',
                loadingPayments: 'جاري تحميل المدفوعات...',
                patientsWithPendingPayments: '👥 المرضى مع مدفوعات معلقة',
                loadingData: 'جاري تحميل البيانات...',
                monthlyRevenueChart: '📊 إيرادات الشهور',
                chartsComingSoon: 'سيتم إضافة الرسوم البيانية قريباً',
                
                // Test Page
                languageSystemTest: 'اختبار نظام اللغة - عيادات الدرة',
                testDescription: 'اختبار نظام تغيير اللغة في جميع صفحات التطبيق',
                selectLanguage: 'اختر اللغة:',
                currentStatus: '📊 الحالة الحالية',
                currentLanguage: 'اللغة الحالية:',
                textDirection: 'اتجاه النص:',
                translationExamples: '🔤 أمثلة على الترجمة',
                startMenuTranslations: 'ترجمات القائمة الرئيسية',
                doctorDashboardTranslations: 'ترجمات لوحة تحكم الطبيب',
                patientsTranslations: 'ترجمات صفحة المرضى',
                financialTranslations: 'ترجمات الصفحة المالية',
                testPages: '🧪 صفحات الاختبار',
                testPagesDesc: 'انتقل إلى الصفحات التالية لاختبار نظام اللغة:',
                loginPage: 'صفحة تسجيل الدخول',
                startMenu: 'القائمة الرئيسية',
                doctorDashboard: 'لوحة تحكم الطبيب',
                patientsPage: 'صفحة المرضى',
                financialPage: 'الصفحة المالية',
                settingsPage: 'الإعدادات',
                languageManagerInfo: 'ℹ️ معلومات مدير اللغة',
                availableLanguages: 'اللغات المتاحة:',
                translationKeys: 'مفاتيح الترجمة:',
                refreshInfo: 'تحديث المعلومات',
                exportTranslations: 'تصدير الترجمات',
                
                // Profile Page
                patientProfileTitle: 'ملف المريض - عيادات الدرة',
                patientProfile: '👤 ملف المريض',
                patientProfileDesc: 'عرض وإدارة بيانات المريض',
                syncData: 'مزامنة البيانات',
                backToPatientsList: 'العودة لقائمة المرضى',
                remainingAmount: 'المبلغ المتبقي',
                nextAppointment: 'الموعد القادم',
                patientDetails: '📋 تفاصيل المريض',
                editData: 'تعديل البيانات',
                editTotalCost: 'تعديل التكلفة الإجمالية',
                addAppointment: 'إضافة موعد',
                addPayment: 'إضافة دفعة',
                printBill: 'طباعة الفاتورة',
                upcomingAppointments: '📅 المواعيد القادمة',
                appointmentsHistory: '📅 سجل المواعيد',
                paymentsHistory: '💰 سجل المدفوعات',
                
                // Financial Management Page
                backToMainMenu: 'العودة للقائمة الرئيسية',
                overview: 'نظرة عامة',
                invoices: 'الفواتير',
                payments: 'المدفوعات',
                reports: 'التقارير',
                financialOverview: '📊 النظرة العامة المالية',
                totalInvoices: 'إجمالي الفواتير',
                
                // Patient Financial Page
                patientFinancialTitle: 'الملف المالي للمريض - عيادات الدرة',
                patientFinancialFile: 'الملف المالي للمريض',
                doctorFinancial: 'المالية العامة للطبيب',
                goBack: 'رجوع',
                
                // Choose Doctor Page
                chooseDoctorTitle: 'اختر الطبيب',
                chooseDoctor: 'اختر الطبيب',
                activeDoctors: '🟢 الأطباء النشطين',
                showCalendar: 'عرض التقويم',
                importData: 'استيراد البيانات',
                
                // Index Page
                indexTitle: 'عيادات الدرة - نظام إدارة العيادات',
                clinicManagementSystem: 'نظام إدارة العيادات الطبية',
                loading: 'جاري التحميل...',
                
                // Doctor Patient Page
                doctorPatientsTitle: 'مرضى الطبيب - عيادات الدرة',
                doctorPatients: '👥 مرضى الطبيب',
                
                // Doctor Profile Page
                doctorProfileTitle: 'ملف المريض - الطبيب',
                patientFile: '📄 ملف المريض',
                backToPatients: 'العودة للمرضى',
                
                // Profile New Page
                profileNewTitle: 'ملف المريض - عيادات الدرة',
                
                // Restore Data Page
                restoreDataTitle: 'استعادة البيانات - عيادات الدرة',
                restoreData: '🔧 استعادة البيانات',

                // Calendar and Date Related
                calendar: 'التقويم',
                patientCalendar: 'تقويم المريض',
                appointmentDate: 'تاريخ الموعد',
                appointmentTime: 'وقت الموعد',
                appointmentReason: 'سبب الموعد',
                appointmentNotes: 'ملاحظات الموعد',
                registrationDate: 'تاريخ التسجيل',
                lastLogin: 'آخر دخول',
                printDate: 'تاريخ الطباعة',
                invoiceDate: 'تاريخ الفاتورة',
                paymentDate: 'تاريخ الدفع',
                today: 'اليوم',
                yesterday: 'أمس',
                tomorrow: 'غداً',
                thisWeek: 'هذا الأسبوع',
                thisMonth: 'هذا الشهر',
                thisYear: 'هذا العام',

                // Bill Printing
                invoice: 'فاتورة',
                invoiceNumber: 'رقم الفاتورة',
                invoiceDetails: 'تفاصيل الفاتورة',
                invoiceInformation: 'معلومات الفاتورة',
                patientInformation: 'معلومات المريض',
                paymentDetails: 'تفاصيل المدفوعات',
                totalAmount: 'المبلغ الإجمالي',
                amountPaid: 'المبلغ المدفوع',
                remainingBalance: 'الرصيد المتبقي',
                paymentMethod: 'طريقة الدفع',
                paymentNotes: 'ملاحظات الدفع',
                printInvoice: 'طباعة الفاتورة',
                close: 'إغلاق',
                print: 'طباعة',
                invoiceHeader: 'فاتورة طبية',
                doctorInformation: 'معلومات الطبيب',
                doctorPhone: 'هاتف الطبيب',
                clinicInformation: 'معلومات العيادة',

                // Doctor Dashboard Specific
                returnToMainMenu: 'العودة للقائمة الرئيسية',
                dataSync: 'مزامنة البيانات',
                updateImage: 'تحديث الصورة',
                checkImage: 'فحص الصورة',
                doctorAvatar: 'صورة الطبيب',
                generalMedicine: 'طب عام',
                lastLoginText: 'آخر دخول:',
                systemManagerRole: 'مدير النظام',
                welcomeDoctor: 'مرحباً',
                quickActionsTitle: '⚡ إجراءات سريعة',
                addNewPatient: 'إضافة مريض جديد',
                viewAllPatients: 'عرض جميع المرضى',
                financialReports: 'التقارير المالية',
                editProfile: 'تعديل الملف الشخصي',
                monthlyRevenue: 'إيرادات الشهر',

                // Recent Activities
                recentActivitiesTitle: '🕒 النشاط الأخير',
                noRecentActivity: 'لا يوجد نشاط حديث',
                appointmentActivity: 'موعد',
                paymentActivity: 'دفع',
                unspecifiedPatient: 'مريض غير محدد',

                // Status Labels
                awaitingPayment: 'في انتظار الدفع',
                years: 'سنة',
                age: 'العمر:',
                gender: 'الجنس:',
                doctorLabel: 'الطبيب:',
                totalCostLabel: 'إجمالي التكلفة :',
                paidLabel: 'المدفوع:',
                remainingLabel: 'المتبقي:',
                notes: 'ملاحظات'
            },
            en: {
                // Login Page
                loginTitle: 'Login',
                username: 'Username',
                password: 'Password',
                loginButton: 'Login',
                loginError: 'Invalid username or password',
                welcomeMessage: 'Welcome to Clinic Management System',
                
                // Language Selector
                languageLabel: 'Language',
                arabic: 'عربي',
                english: 'English',
                
                // Navigation
                dashboard: 'Dashboard',
                patients: 'Patients',
                appointments: 'Appointments',
                financial: 'Financial',
                settings: 'Settings',
                profile: 'Profile',
                logout: 'Logout',
                
                // Common Actions
                add: 'Add',
                edit: 'Edit',
                delete: 'Delete',
                save: 'Save',
                cancel: 'Cancel',
                search: 'Search',
                filter: 'Filter',
                export: 'Export',
                print: 'Print',
                sync: 'Sync',
                
                // Patient Management
                patientName: 'Patient Name',
                patientPhone: 'Phone Number',
                patientAge: 'Age',
                patientGender: 'Gender',
                male: 'Male',
                female: 'Female',
                patientNotes: 'Notes',
                totalCost: 'Total Cost',
                totalPaid: 'Total Paid',
                remaining: 'Remaining',
                addPatient: 'Add New Patient',
                patientProfile: 'Patient Profile',
                
                // Financial
                revenue: 'Revenue',
                payments: 'Payments',
                invoices: 'Invoices',
                amount: 'Amount',
                paymentMethod: 'Payment Method',
                cash: 'Cash',
                card: 'Card',
                transfer: 'Transfer',
                check: 'Check',
                date: 'Date',
                status: 'Status',
                paid: 'Paid',
                unpaid: 'Unpaid',
                pending: 'Pending',
                
                // Settings
                generalSettings: 'General Settings',
                clinicName: 'Clinic Name',
                clinicPhone: 'Clinic Phone',
                clinicAddress: 'Clinic Address',
                workingHours: 'Working Hours',
                currencySettings: 'Currency Settings',
                languageSettings: 'Language Settings',
                
                // Messages
                success: 'Success',
                error: 'Error',
                confirm: 'Confirm',
                loading: 'Loading...',
                noData: 'No Data',
                saveSuccess: 'Saved Successfully',
                deleteConfirm: 'Are you sure you want to delete?',
                
                // Time
                today: 'Today',
                yesterday: 'Yesterday',
                tomorrow: 'Tomorrow',
                thisWeek: 'This Week',
                thisMonth: 'This Month',
                thisYear: 'This Year',
                
                // Status
                active: 'Active',
                inactive: 'Inactive',
                completed: 'Completed',
                cancelled: 'Cancelled',
                scheduled: 'Scheduled',
                
                // Medical Terms
                doctor: 'Doctor',
                nurse: 'Nurse',
                receptionist: 'Receptionist',
                admin: 'Admin',
                appointment: 'Appointment',
                visit: 'Visit',
                treatment: 'Treatment',
                diagnosis: 'Diagnosis',
                prescription: 'Prescription',
                
                // Statistics
                totalPatients: 'Total Patients',
                totalAppointments: 'Total Appointments',
                totalRevenue: 'Total Revenue',
                todayAppointments: 'Today\'s Appointments',
                monthlyRevenue: 'Monthly Revenue',
                pendingPayments: 'Pending Payments',
                completedPayments: 'Completed Payments',
                
                // All Patients Modal
                allPatients: 'All Patients',
                allPatientsInClinic: 'All Patients in Clinic',
                searchPatientByName: 'Search patient by name...',
                allDoctors: 'All Doctors',
                allStatuses: 'All Statuses',
                actions: 'Actions',
                viewProfile: 'View Profile',
                printInvoice: 'Print Invoice',
                exportList: 'Export List',
                close: 'Close',
                patientsList: 'Patients',
                exportSuccess: '✅ Patients list exported successfully!',
                exportError: 'Error exporting patients list',
                patientNotFound: '❌ Patient data not found',
                printError: 'Error printing invoice',
                patientInvoice: 'Patient Invoice',
                printDate: 'Print Date',
                patientInformation: 'Patient Information',
                notSpecified: 'Not Specified',
                paymentDetails: 'Payment Details',
                date: 'Date',
                amount: 'Amount',
                paymentMethod: 'Method',
                cash: 'Cash',
                noPaymentsRecorded: 'No payments recorded',
                accountSummary: 'Account Summary',
                totalPaid: 'Total Paid',
                remaining: 'Remaining',
                thankYouMessage: 'Thank you for your trust in',
                forInquiries: 'For inquiries',
                
                // Start Menu
                mainMenuTitle: 'Main Menu - Durrah Clinics',
                clinicName: 'Durrah Clinics',
                selectUserType: 'Select User Type to Continue',
                systemManager: 'System Manager',
                systemManagerDesc: 'Complete clinic and user management',
                doctor: 'Doctor',
                doctorDesc: 'Patient and appointment management',
                receptionist: 'Receptionist',
                receptionistDesc: 'Appointment and reception management',
                nurse: 'Nurse',
                nurseDesc: 'Assist doctors and follow up patients',
                quickActions: '⚡ Quick Actions',
                userManagement: 'User Management',
                viewAppointments: 'View Appointments',
                exportData: 'Export Data',
                backup: 'Backup',
                importBackup: 'Import Backup',
                financialManagement: 'Financial Management',
                settings: 'Settings',
                subscriptionStatus: 'Subscription Status',
                clinicStats: '📊 Clinic Statistics',
                totalDoctors: 'Total Doctors',
                refreshStats: 'Refresh Statistics',
                
                // Subscription Status
                freeVersion: 'Free Version',
                withAds: 'With Ads',
                trialVersion: 'Trial Version',
                daysLeft: 'Days Left',
                upgradeToPremium: 'Upgrade to Premium',
                viewDetails: 'View Details',
                allowedDoctors: 'Allowed Doctors',
                allowedPatients: 'Allowed Patients',
                unlimited: 'Unlimited',
                availableFeatures: 'Available Features',
                allFeatures: 'All Features',
                basicPatientManagement: 'Basic Patient Management',
                appointmentScheduling: 'Appointment Scheduling',
                basicFinancial: 'Basic Financial Reports',
                multiLanguage: 'Multi-Language Support',
                advancedPatientManagement: 'Advanced Patient Management',
                calendarSync: 'Calendar Sync',
                customIntegrations: 'Custom Integrations',
                whiteLabel: 'White Label',
                dedicatedSupport: 'Dedicated Support',
                subscriptionInfo: 'Subscription Info',
                subscriptionType: 'Subscription Type',
                freeVersionMessage: 'You are using the free version with ads. Upgrade to the premium version to remove ads and get additional features.',
                
                // Doctor Dashboard
                doctorDashboardTitle: 'Doctor Dashboard - Durrah Clinics',
                doctorDashboard: '👨‍⚕️ Doctor Dashboard',
                upcomingAppointments: 'Upcoming Appointments',
                viewAllPatients: 'View All Patients',
                financialReports: 'Financial Reports',
                editProfile: 'Edit Profile',
                todaySchedule: '📅 Today\'s Schedule',
                noAppointmentsToday: 'No appointments today',
                recentActivities: '🕒 Recent Activities',
                noRecentActivities: 'No recent activities',
                appointmentsCalendar: '📅 Appointments Calendar',
                
                // Patients Page
                patientsListTitle: 'Patients List - Durrah Clinics',
                patientsList: '👥 Patients List',
                patientsManagementDesc: 'Manage patient data and appointments',
                selectGender: 'Select Gender',
                responsibleDoctor: '👨‍⚕️ Responsible Doctor *',
                selectDoctor: '-- Select Doctor --',
                
                // Financial Page
                financialManagementTitle: 'Financial Management - Durrah Clinics',
                financialManagement: '💰 Financial Management',
                financialManagementDesc: 'Manage revenues, expenses and payments',
                financialActions: '🛠️ Financial Actions',
                addNewPayment: 'Add New Payment',
                recentPayments: '💰 Recent Payments',
                loadingPayments: 'Loading payments...',
                patientsWithPendingPayments: '👥 Patients with Pending Payments',
                loadingData: 'Loading data...',
                monthlyRevenueChart: '📊 Monthly Revenue Chart',
                chartsComingSoon: 'Charts will be added soon',
                
                // Test Page
                languageSystemTest: 'Language System Test - Durrah Clinics',
                testDescription: 'Test the language switching system across all application pages',
                selectLanguage: 'Select Language:',
                currentStatus: '📊 Current Status',
                currentLanguage: 'Current Language:',
                textDirection: 'Text Direction:',
                translationExamples: '🔤 Translation Examples',
                startMenuTranslations: 'Start Menu Translations',
                doctorDashboardTranslations: 'Doctor Dashboard Translations',
                patientsTranslations: 'Patients Page Translations',
                financialTranslations: 'Financial Page Translations',
                testPages: '🧪 Test Pages',
                testPagesDesc: 'Navigate to the following pages to test the language system:',
                loginPage: 'Login Page',
                startMenu: 'Start Menu',
                doctorDashboard: 'Doctor Dashboard',
                patientsPage: 'Patients Page',
                financialPage: 'Financial Page',
                settingsPage: 'Settings',
                languageManagerInfo: 'ℹ️ Language Manager Info',
                availableLanguages: 'Available Languages:',
                translationKeys: 'Translation Keys:',
                refreshInfo: 'Refresh Info',
                exportTranslations: 'Export Translations',
                
                // Profile Page
                patientProfileTitle: 'Patient Profile - Durrah Clinics',
                patientProfile: '👤 Patient Profile',
                patientProfileDesc: 'View and manage patient data',
                syncData: 'Sync Data',
                backToPatientsList: 'Back to Patients List',
                remainingAmount: 'Remaining Amount',
                nextAppointment: 'Next Appointment',
                patientDetails: '📋 Patient Details',
                editData: 'Edit Data',
                editTotalCost: 'Edit Total Cost',
                addAppointment: 'Add Appointment',
                addPayment: 'Add Payment',
                printBill: 'Print Bill',
                upcomingAppointments: '📅 Upcoming Appointments',
                appointmentsHistory: '📅 Appointments History',
                paymentsHistory: '💰 Payments History',
                
                // Financial Management Page
                backToMainMenu: 'Back to Main Menu',
                overview: 'Overview',
                invoices: 'Invoices',
                payments: 'Payments',
                reports: 'Reports',
                financialOverview: '📊 Financial Overview',
                totalInvoices: 'Total Invoices',
                
                // Patient Financial Page
                patientFinancialTitle: 'Patient Financial File - Durrah Clinics',
                patientFinancialFile: 'Patient Financial File',
                doctorFinancial: 'Doctor General Financial',
                goBack: 'Go Back',
                
                // Choose Doctor Page
                chooseDoctorTitle: 'Choose Doctor',
                chooseDoctor: 'Choose Doctor',
                activeDoctors: '🟢 Active Doctors',
                showCalendar: 'Show Calendar',
                importData: 'Import Data',
                
                // Index Page
                indexTitle: 'Durrah Clinics - Clinic Management System',
                clinicManagementSystem: 'Medical Clinic Management System',
                loading: 'Loading...',
                
                // Doctor Patient Page
                doctorPatientsTitle: 'Doctor Patients - Durrah Clinics',
                doctorPatients: '👥 Doctor Patients',
                
                // Doctor Profile Page
                doctorProfileTitle: 'Patient File - Doctor',
                patientFile: '📄 Patient File',
                backToPatients: 'Back to Patients',
                
                // Profile New Page
                profileNewTitle: 'Patient File - Durrah Clinics',
                
                // Restore Data Page
                restoreDataTitle: 'Restore Data - Durrah Clinics',
                restoreData: '🔧 Restore Data',

                // Calendar and Date Related
                calendar: 'Calendar',
                patientCalendar: 'Patient Calendar',
                appointmentDate: 'Appointment Date',
                appointmentTime: 'Appointment Time',
                appointmentReason: 'Appointment Reason',
                appointmentNotes: 'Appointment Notes',
                registrationDate: 'Registration Date',
                lastLogin: 'Last Login',
                printDate: 'Print Date',
                invoiceDate: 'Invoice Date',
                paymentDate: 'Payment Date',
                today: 'Today',
                yesterday: 'Yesterday',
                tomorrow: 'Tomorrow',
                thisWeek: 'This Week',
                thisMonth: 'This Month',
                thisYear: 'This Year',

                // Bill Printing
                invoice: 'Invoice',
                invoiceNumber: 'Invoice Number',
                invoiceDetails: 'Invoice Details',
                invoiceInformation: 'Invoice Information',
                patientInformation: 'Patient Information',
                paymentDetails: 'Payment Details',
                totalAmount: 'Total Amount',
                amountPaid: 'Amount Paid',
                remainingBalance: 'Remaining Balance',
                paymentMethod: 'Payment Method',
                paymentNotes: 'Payment Notes',
                printInvoice: 'Print Invoice',
                close: 'Close',
                print: 'Print',
                invoiceHeader: 'Medical Invoice',
                doctorInformation: 'Doctor Information',
                doctorPhone: 'Doctor Phone',
                clinicInformation: 'Clinic Information',

                // Doctor Dashboard Specific
                returnToMainMenu: 'Return to Main Menu',
                dataSync: 'Data Synchronization',
                updateImage: 'Update Image',
                checkImage: 'Check Image',
                doctorAvatar: 'Doctor Avatar',
                generalMedicine: 'General Medicine',
                lastLoginText: 'Last login:',
                systemManagerRole: 'System Manager',
                welcomeDoctor: 'Hello',
                quickActionsTitle: '⚡ Quick Actions',
                addNewPatient: 'Add New Patient',
                viewAllPatients: 'View All Patients',
                financialReports: 'Financial Reports',
                editProfile: 'Edit Profile',
                monthlyRevenue: 'Monthly Revenue',

                // Recent Activities
                recentActivitiesTitle: '🕒 Recent Activities',
                noRecentActivity: 'No recent activity',
                appointmentActivity: 'appointment',
                paymentActivity: 'payment',
                unspecifiedPatient: 'unspecified patient',

                // Status Labels
                awaitingPayment: 'Awaiting Payment',
                years: 'years',
                age: 'Age:',
                gender: 'Gender:',
                doctorLabel: 'Doctor:',
                totalCostLabel: 'Total Cost:',
                paidLabel: 'Paid:',
                remainingLabel: 'Remaining:',
                notes: 'Notes'
            }
        };
        
        this.loadLanguageSettings();
    }

    // Load language settings from localStorage
    loadLanguageSettings() {
        try {
            const savedLanguage = localStorage.getItem('appLanguage');
            if (savedLanguage && this.translations[savedLanguage]) {
                this.currentLanguage = savedLanguage;
            }
        } catch (error) {
            console.log('🌐 Language load error:', error);
        }
    }

    // Save language settings to localStorage
    saveLanguageSettings(language) {
        try {
            if (this.translations[language]) {
                this.currentLanguage = language;
                localStorage.setItem('appLanguage', language);
                
                // Dispatch custom event to notify other components
                window.dispatchEvent(new CustomEvent('languageChanged', {
                    detail: { language: language }
                }));
                
                console.log('🌐 Language saved:', language);
                return true;
            }
            return false;
        } catch (error) {
            console.log('🌐 Language save error:', error);
            return false;
        }
    }

    // Get current language
    getCurrentLanguage() {
        return this.currentLanguage;
    }

    // Get translation for a key
    getText(key) {
        try {
            const currentTranslations = this.translations[this.currentLanguage];
            return currentTranslations[key] || key;
        } catch (error) {
            console.log('🌐 Translation error for key:', key, error);
            return key;
        }
    }

    // Get all translations for current language
    getCurrentTranslations() {
        return this.translations[this.currentLanguage];
    }

    // Format date according to current language
    formatDate(date, options = {}) {
        try {
            const dateObj = new Date(date);
            if (isNaN(dateObj.getTime())) {
                return date; // Return original if invalid date
            }

            const defaultOptions = {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            };

            const locale = this.currentLanguage === 'ar' ? 'ar-SA' : 'en-US';
            return dateObj.toLocaleDateString(locale, { ...defaultOptions, ...options });
        } catch (error) {
            console.log('🌐 Date format error:', error);
            return date;
        }
    }

    // Format time according to current language
    formatTime(date, options = {}) {
        try {
            const dateObj = new Date(date);
            if (isNaN(dateObj.getTime())) {
                return date; // Return original if invalid date
            }

            const defaultOptions = {
                hour: '2-digit',
                minute: '2-digit'
            };

            const locale = this.currentLanguage === 'ar' ? 'ar-SA' : 'en-US';
            return dateObj.toLocaleTimeString(locale, { ...defaultOptions, ...options });
        } catch (error) {
            console.log('🌐 Time format error:', error);
            return date;
        }
    }

    // Format date and time according to current language
    formatDateTime(date, options = {}) {
        try {
            const dateObj = new Date(date);
            if (isNaN(dateObj.getTime())) {
                return date; // Return original if invalid date
            }

            const defaultOptions = {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            };

            const locale = this.currentLanguage === 'ar' ? 'ar-SA' : 'en-US';
            return dateObj.toLocaleString(locale, { ...defaultOptions, ...options });
        } catch (error) {
            console.log('🌐 DateTime format error:', error);
            return date;
        }
    }

    // Update all text elements on the page
    updatePageLanguage() {
        try {
            // Update elements with data-translate attribute
            const elements = document.querySelectorAll('[data-translate]');
            elements.forEach(element => {
                const key = element.getAttribute('data-translate');
                const translation = this.getText(key);
                if (translation) {
                    element.textContent = translation;
                }
            });

            // Update placeholder attributes
            const placeholders = document.querySelectorAll('[data-translate-placeholder]');
            placeholders.forEach(element => {
                const key = element.getAttribute('data-translate-placeholder');
                const translation = this.getText(key);
                if (translation) {
                    element.placeholder = translation;
                }
            });

            // Update title attributes
            const titles = document.querySelectorAll('[data-translate-title]');
            titles.forEach(element => {
                const key = element.getAttribute('data-translate-title');
                const translation = this.getText(key);
                if (translation) {
                    element.title = translation;
                }
            });

            // Update page title
            const pageTitle = document.querySelector('title');
            if (pageTitle && pageTitle.getAttribute('data-translate')) {
                const key = pageTitle.getAttribute('data-translate');
                const translation = this.getText(key);
                if (translation) {
                    pageTitle.textContent = translation;
                }
            }

            // Refresh calendars if they exist
            this.refreshCalendars();

            console.log('🌐 Page language updated to:', this.currentLanguage);
        } catch (error) {
            console.log('🌐 Update page language error:', error);
        }
    }

    // Refresh calendars when language changes
    refreshCalendars() {
        try {
            // Refresh FullCalendar instances
            if (window.patientCalendar) {
                window.patientCalendar.setOption('locale', this.currentLanguage === 'en' ? 'en' : 'ar');
                window.patientCalendar.setOption('direction', this.currentLanguage === 'en' ? 'ltr' : 'rtl');
                window.patientCalendar.refetchEvents();
            }
            
            if (window.doctorCalendar) {
                window.doctorCalendar.setOption('locale', this.currentLanguage === 'en' ? 'en' : 'ar');
                window.doctorCalendar.setOption('direction', this.currentLanguage === 'en' ? 'ltr' : 'rtl');
                window.doctorCalendar.refetchEvents();
            }

            // Refresh any other calendar instances
            const calendarElements = document.querySelectorAll('.fc');
            calendarElements.forEach(calendarEl => {
                if (calendarEl.fullCalendar) {
                    calendarEl.fullCalendar('option', 'locale', this.currentLanguage === 'en' ? 'en' : 'ar');
                    calendarEl.fullCalendar('option', 'direction', this.currentLanguage === 'en' ? 'ltr' : 'rtl');
                    calendarEl.fullCalendar('refetchEvents');
                }
            });

            console.log('📅 Calendars refreshed for language:', this.currentLanguage);
        } catch (error) {
            console.log('📅 Calendar refresh error:', error);
        }
    }

    // Initialize language manager
    init() {
        this.loadLanguageSettings();
        this.updatePageLanguage();
        
        console.log('🌐 Language manager initialized with:', this.currentLanguage);
    }

    // Switch language
    switchLanguage(language) {
        if (this.saveLanguageSettings(language)) {
            this.updatePageLanguage();
            return true;
        }
        return false;
    }

    // Get available languages
    getAvailableLanguages() {
        return Object.keys(this.translations).map(code => ({
            code: code,
            name: code === 'ar' ? 'العربية' : 'English',
            nativeName: code === 'ar' ? 'العربية' : 'English'
        }));
    }
}

// Create global instance
window.languageManager = new LanguageManager();

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (window.languageManager) {
        window.languageManager.init();
    }
});

// Listen for language changes across the app
window.addEventListener('languageChanged', function(event) {
    console.log('🌐 Language changed to:', event.detail.language);
    if (window.languageManager) {
        window.languageManager.updatePageLanguage();
    }
});

// Utility function for easy translation
function translate(key) {
    if (window.languageManager) {
        return window.languageManager.getText(key);
    }
    return key;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LanguageManager;
} 