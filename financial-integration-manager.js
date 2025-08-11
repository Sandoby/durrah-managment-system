/**
 * Financial Integration Manager for Durrah Clinic
 * Synchronizes all financial systems and pages
 */

class FinancialIntegrationManager {
    constructor() {
        this.systems = {};
        this.currentPage = this.getCurrentPage();
        this.syncInterval = null;
        this.lastSync = null;
        this.init();
    }

    init() {
        console.log('🚀 Initializing Financial Integration Manager...');
        console.log(`📍 Current page: ${this.currentPage}`);
        
        this.initializeSystems();
        this.setupCrossPageCommunication();
        this.startSync();
        this.setupNavigationHandlers();
        
        console.log('✅ Financial Integration Manager initialized');
    }

    getCurrentPage() {
        const path = window.location.pathname;
        if (path.includes('financial-management.html')) return 'financial-management';
        if (path.includes('financial.html')) return 'financial';
        if (path.includes('patient-financial.html')) return 'patient-financial';
        if (path.includes('settings.html')) return 'settings';
        return 'unknown';
    }

    initializeSystems() {
        // Initialize all financial systems
        this.systems = {
            doctorData: window.doctorDataManager || null,
            currency: window.currencyManager || null,
            dualOption: window.dualOptionManager || null,
            ads: window.adsSystem || null
        };

        // Wait for systems to be available
        this.waitForSystems();
    }

    async waitForSystems() {
        const maxWaitTime = 10000; // 10 seconds
        const startTime = Date.now();
        
        while (Date.now() - startTime < maxWaitTime) {
            if (this.allSystemsAvailable()) {
                break;
            }
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        
        if (this.allSystemsAvailable()) {
            console.log('✅ All financial systems available');
            this.onSystemsReady();
        } else {
            console.warn('⚠️ Some financial systems not available');
        }
    }

    allSystemsAvailable() {
        return Object.values(this.systems).every(system => system !== null);
    }

    onSystemsReady() {
        // Initialize cross-page data sharing
        this.initializeDataSharing();
        
        // Load shared financial data
        this.loadSharedData();
        
        // Setup real-time updates
        this.setupRealTimeUpdates();
    }

    initializeDataSharing() {
        // Create a shared financial data object in localStorage
        if (!localStorage.getItem('durrah_shared_financial_data')) {
            localStorage.setItem('durrah_shared_financial_data', JSON.stringify({
                lastUpdate: new Date().toISOString(),
                revenue: {},
                subscription: {},
                currency: {},
                patients: {},
                ads: {}
            }));
        }
    }

    async loadSharedData() {
        try {
            const sharedData = JSON.parse(localStorage.getItem('durrah_shared_financial_data') || '{}');
            
            // Load data from each system
            await this.loadRevenueData(sharedData);
            await this.loadSubscriptionData(sharedData);
            await this.loadCurrencyData(sharedData);
            await this.loadPatientData(sharedData);
            await this.loadAdsData(sharedData);
            
            // Update shared data
            sharedData.lastUpdate = new Date().toISOString();
            localStorage.setItem('durrah_shared_financial_data', JSON.stringify(sharedData));
            
            console.log('✅ Shared financial data loaded');
        } catch (error) {
            console.error('❌ Error loading shared data:', error);
        }
    }

    async loadRevenueData(sharedData) {
        if (this.systems.doctorData) {
            const payments = this.systems.doctorData.getAllPayments();
            const totalRevenue = this.systems.doctorData.calculateTotalRevenue(payments);
            const monthlyRevenue = this.systems.doctorData.calculateMonthlyRevenue(payments);
            
            sharedData.revenue = {
                total: totalRevenue,
                monthly: monthlyRevenue,
                payments: payments.length,
                lastPayment: payments.length > 0 ? payments[payments.length - 1] : null
            };
        }
    }

    async loadSubscriptionData(sharedData) {
        if (this.systems.dualOption) {
            const mode = this.systems.dualOption.getCurrentMode();
            const subscription = this.systems.dualOption.getSubscriptionDates();
            const daysRemaining = this.systems.dualOption.getDaysRemaining();
            
            sharedData.subscription = {
                mode: mode,
                subscription: subscription,
                daysRemaining: daysRemaining,
                isExpired: this.systems.dualOption.isSubscriptionExpired(),
                features: this.systems.dualOption.getFeaturesByMode()
            };
        }
    }

    async loadCurrencyData(sharedData) {
        if (this.systems.currency) {
            const currentCurrency = this.systems.currency.getCurrentCurrency();
            const exchangeRates = this.systems.currency.getExchangeRates();
            
            sharedData.currency = {
                current: currentCurrency,
                rates: exchangeRates,
                lastUpdate: new Date().toISOString()
            };
        }
    }

    async loadPatientData(sharedData) {
        if (this.systems.doctorData) {
            const patients = this.systems.doctorData.getAllPatients();
            const pendingPayments = this.systems.doctorData.getPendingPaymentsCount(patients);
            
            sharedData.patients = {
                total: patients.length,
                pendingPayments: pendingPayments,
                recentPatients: patients.slice(-5)
            };
        }
    }

    async loadAdsData(sharedData) {
        if (this.systems.ads) {
            // Get ads data from ads system
            sharedData.ads = {
                enabled: this.systems.ads.isEnabled,
                displayCount: this.systems.ads.adDisplayCount || 0,
                lastDisplay: this.systems.ads.lastAdDisplay,
                revenue: 0 // Will be calculated based on display count
            };
        }
    }

    setupCrossPageCommunication() {
        // Listen for storage changes (cross-page communication)
        window.addEventListener('storage', (event) => {
            if (event.key === 'durrah_shared_financial_data') {
                console.log('🔄 Financial data updated from another page');
                this.handleDataUpdate(event.newValue);
            }
        });

        // Listen for custom events
        window.addEventListener('durrah_financial_update', (event) => {
            console.log('🔄 Financial update event received');
            this.handleDataUpdate(event.detail);
        });
    }

    handleDataUpdate(newData) {
        try {
            if (typeof newData === 'string') {
                newData = JSON.parse(newData);
            }
            
            // Update current page with new data
            this.updateCurrentPage(newData);
            
            // Update last sync time
            this.lastSync = new Date();
            
        } catch (error) {
            console.error('❌ Error handling data update:', error);
        }
    }

    updateCurrentPage(data) {
        switch (this.currentPage) {
            case 'financial-management':
                this.updateFinancialManagementPage(data);
                break;
            case 'financial':
                this.updateFinancialPage(data);
                break;
            case 'patient-financial':
                this.updatePatientFinancialPage(data);
                break;
            case 'settings':
                this.updateSettingsPage(data);
                break;
        }
    }

    updateFinancialManagementPage(data) {
        // Update statistics
        if (data.revenue) {
            this.updateElement('totalRevenue', this.formatCurrency(data.revenue.total));
            this.updateElement('revenueChange', `Monthly: ${this.formatCurrency(data.revenue.monthly)}`);
        }
        
        if (data.subscription) {
            this.updateElement('subscriptionStatus', data.subscription.mode.toUpperCase());
            this.updateElement('subscriptionDays', `${data.subscription.daysRemaining} days remaining`);
        }
        
        if (data.ads) {
            this.updateElement('adsRevenue', this.formatCurrency(data.ads.revenue));
        }
        
        if (data.patients) {
            this.updateElement('pendingPayments', data.patients.pendingPayments);
        }
    }

    updateFinancialPage(data) {
        // Update financial calculator page
        if (data.revenue) {
            this.updateElement('totalRevenueDisplay', this.formatCurrency(data.revenue.total));
        }
        
        if (data.currency) {
            this.updateElement('currentCurrency', data.currency.current);
        }
    }

    updatePatientFinancialPage(data) {
        // Update patient financial page
        if (data.patients) {
            this.updateElement('totalPatients', data.patients.total);
            this.updateElement('pendingPaymentsCount', data.patients.pendingPayments);
        }
    }

    updateSettingsPage(data) {
        // Update settings page
        if (data.subscription) {
            this.updateElement('subscriptionMode', data.subscription.mode);
            this.updateElement('subscriptionStatus', data.subscription.isExpired ? 'Expired' : 'Active');
        }
    }

    updateElement(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = value;
        }
    }

    formatCurrency(amount) {
        if (this.systems.currency) {
            return this.systems.currency.formatCurrency(amount);
        }
        return `$${amount.toFixed(2)}`;
    }

    setupRealTimeUpdates() {
        // Setup periodic updates
        this.syncInterval = setInterval(() => {
            this.syncData();
        }, 30000); // Sync every 30 seconds
    }

    async syncData() {
        try {
            console.log('🔄 Syncing financial data...');
            
            // Reload shared data
            await this.loadSharedData();
            
            // Notify other pages
            this.notifyDataUpdate();
            
            // Update current page
            this.updateCurrentPage(JSON.parse(localStorage.getItem('durrah_shared_financial_data')));
            
            this.lastSync = new Date();
            console.log('✅ Financial data synced');
            
        } catch (error) {
            console.error('❌ Error syncing data:', error);
        }
    }

    notifyDataUpdate() {
        // Notify other pages via localStorage
        const sharedData = localStorage.getItem('durrah_shared_financial_data');
        localStorage.setItem('durrah_shared_financial_data', sharedData);
        
        // Also dispatch custom event
        window.dispatchEvent(new CustomEvent('durrah_financial_update', {
            detail: sharedData
        }));
    }

    setupNavigationHandlers() {
        // Handle navigation between financial pages
        document.addEventListener('click', (event) => {
            const target = event.target.closest('a, button');
            if (!target) return;
            
            const href = target.href || target.getAttribute('data-href');
            if (href && href.includes('financial')) {
                event.preventDefault();
                this.navigateToFinancialPage(href);
            }
        });
    }

    navigateToFinancialPage(url) {
        // Save current page state
        this.savePageState();
        
        // Navigate to the page
        window.location.href = url;
    }

    savePageState() {
        // Save current page state for seamless navigation
        const pageState = {
            page: this.currentPage,
            timestamp: new Date().toISOString(),
            data: JSON.parse(localStorage.getItem('durrah_shared_financial_data') || '{}')
        };
        
        localStorage.setItem('durrah_page_state', JSON.stringify(pageState));
    }

    // Public API methods
    getSharedData() {
        return JSON.parse(localStorage.getItem('durrah_shared_financial_data') || '{}');
    }

    updateSharedData(key, value) {
        const sharedData = this.getSharedData();
        sharedData[key] = value;
        sharedData.lastUpdate = new Date().toISOString();
        
        localStorage.setItem('durrah_shared_financial_data', JSON.stringify(sharedData));
        this.notifyDataUpdate();
    }

    forceSync() {
        this.syncData();
    }

    getLastSync() {
        return this.lastSync;
    }

    // Cleanup
    destroy() {
        if (this.syncInterval) {
            clearInterval(this.syncInterval);
        }
        console.log('🧹 Financial Integration Manager destroyed');
    }
}

// Global instance
window.financialIntegrationManager = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.financialIntegrationManager = new FinancialIntegrationManager();
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (window.financialIntegrationManager) {
        window.financialIntegrationManager.savePageState();
    }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FinancialIntegrationManager;
} 