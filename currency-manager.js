// Global Currency Management System
class CurrencyManager {
    constructor() {
        this.currencies = {
            EGP: { 
                name: 'جنيه مصري', 
                symbol: 'ج.م', 
                symbolEn: 'EGP',
                code: 'EGP' 
            },
            SAR: { 
                name: 'ريال سعودي', 
                symbol: 'ر.س', 
                symbolEn: 'S.R',
                code: 'SAR' 
            },
            USD: { 
                name: 'دولار أمريكي', 
                symbol: '$', 
                symbolEn: '$',
                code: 'USD' 
            },
            EUR: { 
                name: 'يورو', 
                symbol: '€', 
                symbolEn: '€',
                code: 'EUR' 
            },
            AED: { 
                name: 'درهم إماراتي', 
                symbol: 'د.إ', 
                symbolEn: 'AED',
                code: 'AED' 
            },
            KWD: { 
                name: 'دينار كويتي', 
                symbol: 'د.ك', 
                symbolEn: 'KWD',
                code: 'KWD' 
            },
            QAR: { 
                name: 'ريال قطري', 
                symbol: 'ر.ق', 
                symbolEn: 'QAR',
                code: 'QAR' 
            },
            BHD: { 
                name: 'دينار بحريني', 
                symbol: 'د.ب', 
                symbolEn: 'BHD',
                code: 'BHD' 
            },
            OMR: { 
                name: 'ريال عماني', 
                symbol: 'ر.ع', 
                symbolEn: 'OMR',
                code: 'OMR' 
            },
            JOD: { 
                name: 'دينار أردني', 
                symbol: 'د.أ', 
                symbolEn: 'JOD',
                code: 'JOD' 
            }
        };
        
        this.currentCurrency = 'EGP'; // Default currency
        this.loadCurrencySettings();
    }

    // Load currency settings from localStorage
    loadCurrencySettings() {
        try {
            const savedCurrency = localStorage.getItem('clinicCurrency');
            if (savedCurrency && this.currencies[savedCurrency]) {
                this.currentCurrency = savedCurrency;
            }
        } catch (error) {
            console.log('💰 Currency load error:', error);
        }
    }

    // Save currency settings to localStorage
    saveCurrencySettings(currencyCode) {
        try {
            if (this.currencies[currencyCode]) {
                this.currentCurrency = currencyCode;
                localStorage.setItem('clinicCurrency', currencyCode);
                
                // Dispatch custom event to notify other components
                window.dispatchEvent(new CustomEvent('currencyChanged', {
                    detail: { currency: currencyCode }
                }));
                
                console.log('💰 Currency saved:', currencyCode);
                return true;
            }
            return false;
        } catch (error) {
            console.log('💰 Currency save error:', error);
            return false;
        }
    }

    // Get current currency info
    getCurrentCurrency() {
        return this.currencies[this.currentCurrency];
    }

    // Get currency symbol
    getCurrencySymbol() {
        const currency = this.getCurrentCurrency();
        const currentLanguage = window.languageManager ? window.languageManager.getCurrentLanguage() : 'ar';
        
        if (currentLanguage === 'en') {
            return currency.symbolEn || currency.symbol;
        } else {
            return currency.symbol;
        }
    }

    // Get currency name
    getCurrencyName() {
        return this.getCurrentCurrency().name;
    }

    // Get currency code
    getCurrencyCode() {
        return this.getCurrentCurrency().code;
    }

    // Format amount with current currency
    formatAmount(amount) {
        try {
            const currency = this.getCurrentCurrency();
            const formattedAmount = parseFloat(amount || 0).toFixed(2);
            
            // Get current language from language manager
            const currentLanguage = window.languageManager ? window.languageManager.getCurrentLanguage() : 'ar';
            
            // Get the appropriate symbol for the current language
            const symbol = currentLanguage === 'en' ? (currency.symbolEn || currency.symbol) : currency.symbol;
            
            // For Arabic language, put symbol after the number
            if (currentLanguage === 'ar') {
                return `${formattedAmount} ${symbol}`;
            } else {
                // For English language, put symbol before the number
                return `${symbol}${formattedAmount}`;
            }
        } catch (error) {
            console.log('💰 Format amount error:', error);
            const currentLanguage = window.languageManager ? window.languageManager.getCurrentLanguage() : 'ar';
            const fallbackSymbol = currentLanguage === 'en' ? 'EGP' : 'ج.م';
            return `${amount || 0} ${fallbackSymbol}`;
        }
    }

    // Format amount with locale-specific formatting
    formatAmountWithLocale(amount) {
        try {
            const currency = this.getCurrentCurrency();
            const numAmount = parseFloat(amount || 0);
            
            // Get current language from language manager
            const currentLanguage = window.languageManager ? window.languageManager.getCurrentLanguage() : 'ar';
            const locale = currentLanguage === 'en' ? 'en-US' : 'ar-SA';
            
            // Get the appropriate symbol for the current language
            const symbol = currentLanguage === 'en' ? (currency.symbolEn || currency.symbol) : currency.symbol;
            
            // Format number according to current language
            const formatted = numAmount.toLocaleString(locale, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
            
            // For Arabic language, put symbol after the number
            if (currentLanguage === 'ar') {
                return `${formatted} ${symbol}`;
            } else {
                // For English language, put symbol before the number
                return `${symbol}${formatted}`;
            }
        } catch (error) {
            console.log('💰 Format amount with locale error:', error);
            return this.formatAmount(amount);
        }
    }

    // Get all available currencies
    getAllCurrencies() {
        return this.currencies;
    }

    // Update currency settings in the UI
    updateCurrencyUI() {
        try {
            const currencySelect = document.getElementById('clinicCurrency');
            const currencySymbol = document.getElementById('currencySymbol');
            
            if (currencySelect) {
                currencySelect.value = this.currentCurrency;
            }
            
            if (currencySymbol) {
                currencySymbol.value = this.getCurrencySymbol();
            }
        } catch (error) {
            console.log('💰 Update currency UI error:', error);
        }
    }

    // Initialize currency manager
    init() {
        this.loadCurrencySettings();
        this.updateCurrencyUI();
        
        // Listen for currency changes
        const currencySelect = document.getElementById('clinicCurrency');
        if (currencySelect) {
            currencySelect.addEventListener('change', (e) => {
                const newCurrency = e.target.value;
                if (this.saveCurrencySettings(newCurrency)) {
                    this.updateCurrencyUI();
                    this.refreshAllCurrencyDisplays();
                }
            });
        }
        
        console.log('💰 Currency manager initialized with:', this.getCurrentCurrency());
    }

    // Refresh all currency displays on the page
    refreshAllCurrencyDisplays() {
        try {
            // Find all elements that might contain currency
            const currencyElements = document.querySelectorAll('[data-currency], .currency-amount, .amount-display');
            
            currencyElements.forEach(element => {
                const amount = element.getAttribute('data-amount') || element.textContent.match(/[\d.,]+/);
                if (amount) {
                    const numAmount = parseFloat(amount.toString().replace(/[^\d.-]/g, ''));
                    if (!isNaN(numAmount)) {
                        element.textContent = this.formatAmountWithLocale(numAmount);
                    }
                }
            });
            
            // Also refresh any elements with specific currency classes
            const revenueElements = document.querySelectorAll('#totalRevenue, #monthlyRevenue, #pendingPayments');
            revenueElements.forEach(element => {
                const amount = element.textContent.match(/[\d.,]+/);
                if (amount) {
                    const numAmount = parseFloat(amount.toString().replace(/[^\d.-]/g, ''));
                    if (!isNaN(numAmount)) {
                        element.textContent = this.formatAmountWithLocale(numAmount);
                    }
                }
            });
            
        } catch (error) {
            console.log('💰 Refresh currency displays error:', error);
        }
    }

    // Refresh currency displays when language changes
    refreshCurrencyForLanguage() {
        try {
            // Refresh all currency displays with current language
            this.refreshAllCurrencyDisplays();
            
            // Also refresh specific elements that might not have the currency classes
            const amountElements = document.querySelectorAll('[id*="total"], [id*="revenue"], [id*="paid"], [id*="remaining"], [id*="cost"]');
            amountElements.forEach(element => {
                const text = element.textContent;
                const amountMatch = text.match(/[\d.,]+/);
                if (amountMatch) {
                    const numAmount = parseFloat(amountMatch[0].replace(/[^\d.-]/g, ''));
                    if (!isNaN(numAmount)) {
                        // Replace the amount part with properly formatted currency
                        const newText = text.replace(/[\d.,]+/, this.formatAmountWithLocale(numAmount).replace(/[^\d.,]/g, ''));
                        element.textContent = newText;
                    }
                }
            });
            
            console.log('💰 Currency refreshed for language change');
        } catch (error) {
            console.log('💰 Refresh currency for language error:', error);
        }
    }
}

// Create global instance
window.currencyManager = new CurrencyManager();

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (window.currencyManager) {
        window.currencyManager.init();
    }
});

// Listen for currency changes across the app
window.addEventListener('currencyChanged', function(event) {
    console.log('💰 Currency changed to:', event.detail.currency);
    if (window.currencyManager) {
        window.currencyManager.refreshAllCurrencyDisplays();
    }
});

// Listen for language changes to refresh currency displays
window.addEventListener('languageChanged', function(event) {
    console.log('💰 Language changed, refreshing currency displays');
    if (window.currencyManager) {
        window.currencyManager.refreshCurrencyForLanguage();
    }
});

// Utility function for easy currency formatting
function formatCurrency(amount) {
    if (window.currencyManager) {
        return window.currencyManager.formatAmountWithLocale(amount);
    }
    return `${amount || 0} ج.م`;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CurrencyManager;
} 