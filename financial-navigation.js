/**
 * Financial Navigation Component for Durrah Clinic
 * Provides consistent navigation between all financial pages
 */

class FinancialNavigation {
    constructor() {
        this.currentPage = this.getCurrentPage();
        this.navigationData = {};
        this.init();
    }

    init() {
        console.log('🧭 Initializing Financial Navigation...');
        this.loadNavigationData();
        this.createNavigationBar();
        this.setupEventListeners();
        console.log('✅ Financial Navigation initialized');
    }

    getCurrentPage() {
        const path = window.location.pathname;
        if (path.includes('financial-management.html')) return 'financial-management';
        if (path.includes('financial.html')) return 'financial';
        if (path.includes('patient-financial.html')) return 'patient-financial';
        if (path.includes('settings.html')) return 'settings';
        return 'unknown';
    }

    loadNavigationData() {
        // Load shared financial data for navigation
        const sharedData = localStorage.getItem('durrah_shared_financial_data');
        if (sharedData) {
            this.navigationData = JSON.parse(sharedData);
        }
    }

    createNavigationBar() {
        // Create navigation bar if it doesn't exist
        if (document.getElementById('financialNavigationBar')) {
            return;
        }

        const navBar = document.createElement('div');
        navBar.id = 'financialNavigationBar';
        navBar.className = 'financial-navigation-bar';
        navBar.innerHTML = this.getNavigationHTML();

        // Insert at the top of the body
        document.body.insertBefore(navBar, document.body.firstChild);

        // Add styles
        this.addNavigationStyles();
    }

    getNavigationHTML() {
        const currentPage = this.currentPage;
        const sharedData = this.navigationData;
        
        return `
            <div class="financial-nav-container">
                <div class="financial-nav-header">
                    <div class="financial-nav-title">
                        <i class="fas fa-chart-line"></i>
                        <span>Financial Management</span>
                    </div>
                    <div class="financial-nav-status">
                        <div class="status-item">
                            <i class="fas fa-dollar-sign"></i>
                            <span id="navTotalRevenue">${this.formatCurrency(sharedData.revenue?.total || 0)}</span>
                        </div>
                        <div class="status-item">
                            <i class="fas fa-crown"></i>
                            <span id="navSubscriptionStatus">${sharedData.subscription?.mode || 'Trial'}</span>
                        </div>
                        <div class="status-item">
                            <i class="fas fa-users"></i>
                            <span id="navPendingPayments">${sharedData.patients?.pendingPayments || 0}</span>
                        </div>
                    </div>
                </div>
                <div class="financial-nav-links">
                    <a href="financial-management.html" class="nav-link ${currentPage === 'financial-management' ? 'active' : ''}">
                        <i class="fas fa-tachometer-alt"></i>
                        <span>Dashboard</span>
                    </a>
                    <a href="financial.html" class="nav-link ${currentPage === 'financial' ? 'active' : ''}">
                        <i class="fas fa-calculator"></i>
                        <span>Calculator</span>
                    </a>
                    <a href="patient-financial.html" class="nav-link ${currentPage === 'patient-financial' ? 'active' : ''}">
                        <i class="fas fa-user-md"></i>
                        <span>Patient Financial</span>
                    </a>
                    <a href="settings.html" class="nav-link ${currentPage === 'settings' ? 'active' : ''}">
                        <i class="fas fa-cog"></i>
                        <span>Settings</span>
                    </a>
                </div>
                <div class="financial-nav-actions">
                    <button class="nav-action-btn" onclick="refreshFinancialData()" title="Refresh Data">
                        <i class="fas fa-sync-alt"></i>
                    </button>
                    <button class="nav-action-btn" onclick="exportFinancialReport()" title="Export Report">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="nav-action-btn" onclick="showCurrencyManager()" title="Currency Manager">
                        <i class="fas fa-exchange-alt"></i>
                    </button>
                </div>
            </div>
        `;
    }

    addNavigationStyles() {
        const styleId = 'financial-navigation-styles';
        if (document.getElementById(styleId)) {
            return;
        }

        const styles = document.createElement('style');
        styles.id = styleId;
        styles.textContent = `
            .financial-navigation-bar {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(10px);
                border-bottom: 2px solid #e2e8f0;
                z-index: 1000;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            }

            .financial-nav-container {
                max-width: 1400px;
                margin: 0 auto;
                padding: 15px 20px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 15px;
            }

            .financial-nav-header {
                display: flex;
                align-items: center;
                gap: 20px;
            }

            .financial-nav-title {
                display: flex;
                align-items: center;
                gap: 10px;
                font-size: 1.2rem;
                font-weight: 600;
                color: #2d3748;
            }

            .financial-nav-title i {
                color: #667eea;
                font-size: 1.4rem;
            }

            .financial-nav-status {
                display: flex;
                align-items: center;
                gap: 15px;
            }

            .status-item {
                display: flex;
                align-items: center;
                gap: 5px;
                font-size: 0.9rem;
                color: #4a5568;
            }

            .status-item i {
                color: #667eea;
            }

            .financial-nav-links {
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .nav-link {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 10px 15px;
                text-decoration: none;
                color: #4a5568;
                border-radius: 10px;
                transition: all 0.3s ease;
                font-size: 0.9rem;
                font-weight: 500;
            }

            .nav-link:hover {
                background: #f7fafc;
                color: #2d3748;
                transform: translateY(-2px);
            }

            .nav-link.active {
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
                box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
            }

            .nav-link i {
                font-size: 1rem;
            }

            .financial-nav-actions {
                display: flex;
                align-items: center;
                gap: 10px;
            }

            .nav-action-btn {
                width: 40px;
                height: 40px;
                border: none;
                border-radius: 10px;
                background: #f7fafc;
                color: #4a5568;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .nav-action-btn:hover {
                background: #667eea;
                color: white;
                transform: translateY(-2px);
                box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
            }

            .nav-action-btn i {
                font-size: 1rem;
            }

            /* Responsive design */
            @media (max-width: 768px) {
                .financial-nav-container {
                    flex-direction: column;
                    align-items: stretch;
                }

                .financial-nav-header {
                    justify-content: center;
                    flex-wrap: wrap;
                }

                .financial-nav-links {
                    justify-content: center;
                    flex-wrap: wrap;
                }

                .financial-nav-actions {
                    justify-content: center;
                }

                .financial-nav-status {
                    flex-wrap: wrap;
                    justify-content: center;
                }
            }

            /* Adjust body padding to account for fixed navigation */
            body {
                padding-top: 80px;
            }
        `;

        document.head.appendChild(styles);
    }

    setupEventListeners() {
        // Listen for financial data updates
        window.addEventListener('durrah_financial_update', (event) => {
            this.updateNavigationData(event.detail);
        });

        // Listen for storage changes
        window.addEventListener('storage', (event) => {
            if (event.key === 'durrah_shared_financial_data') {
                this.updateNavigationData(event.newValue);
            }
        });
    }

    updateNavigationData(data) {
        try {
            if (typeof data === 'string') {
                data = JSON.parse(data);
            }

            this.navigationData = data;
            this.updateNavigationDisplay();
        } catch (error) {
            console.error('❌ Error updating navigation data:', error);
        }
    }

    updateNavigationDisplay() {
        // Update status displays
        const totalRevenue = document.getElementById('navTotalRevenue');
        const subscriptionStatus = document.getElementById('navSubscriptionStatus');
        const pendingPayments = document.getElementById('navPendingPayments');

        if (totalRevenue && this.navigationData.revenue) {
            totalRevenue.textContent = this.formatCurrency(this.navigationData.revenue.total);
        }

        if (subscriptionStatus && this.navigationData.subscription) {
            subscriptionStatus.textContent = this.navigationData.subscription.mode;
        }

        if (pendingPayments && this.navigationData.patients) {
            pendingPayments.textContent = this.navigationData.patients.pendingPayments;
        }
    }

    formatCurrency(amount) {
        if (window.currencyManager) {
            return window.currencyManager.formatCurrency(amount);
        }
        return `$${amount.toFixed(2)}`;
    }

    // Public methods
    refresh() {
        this.loadNavigationData();
        this.updateNavigationDisplay();
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `financial-notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${this.getNotificationIcon(type)}"></i>
            <span>${message}</span>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    // Navigation helper methods
    navigateTo(page) {
        if (this.currentPage === page) {
            return; // Already on this page
        }

        // Save current page state
        if (window.financialIntegrationManager) {
            window.financialIntegrationManager.savePageState();
        }

        // Navigate to page
        window.location.href = `${page}.html`;
    }

    getCurrentPageInfo() {
        return {
            page: this.currentPage,
            navigationData: this.navigationData,
            timestamp: new Date().toISOString()
        };
    }
}

// Global instance
window.financialNavigation = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.financialNavigation = new FinancialNavigation();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FinancialNavigation;
} 