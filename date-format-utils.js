// Date Formatting Utilities for Language Support
class DateFormatUtils {
    constructor() {
        this.currentLanguage = 'ar'; // Default to Arabic
        this.loadLanguageSettings();
    }

    // Load language settings from localStorage
    loadLanguageSettings() {
        try {
            const savedLanguage = localStorage.getItem('appLanguage');
            if (savedLanguage && (savedLanguage === 'ar' || savedLanguage === 'en')) {
                this.currentLanguage = savedLanguage;
            }
        } catch (error) {
            console.log('📅 Date format language load error:', error);
        }
    }

    // Get current language
    getCurrentLanguage() {
        return this.currentLanguage;
    }

    // Update current language
    updateLanguage(language) {
        if (language === 'ar' || language === 'en') {
            this.currentLanguage = language;
        }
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
            const calendarOptions = this.currentLanguage === 'ar' ? { calendar: 'gregory' } : {};
            return dateObj.toLocaleDateString(locale, { ...defaultOptions, ...options, ...calendarOptions });
        } catch (error) {
            console.log('📅 Date format error:', error);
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
            console.log('📅 Time format error:', error);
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
            const calendarOptions = this.currentLanguage === 'ar' ? { calendar: 'gregory' } : {};
            return dateObj.toLocaleString(locale, { ...defaultOptions, ...options, ...calendarOptions });
        } catch (error) {
            console.log('📅 DateTime format error:', error);
            return date;
        }
    }

    // Format date for calendar display
    formatCalendarDate(date) {
        return this.formatDate(date, {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    // Format date for bill printing
    formatBillDate(date) {
        return this.formatDate(date, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Get current date formatted
    getCurrentDate() {
        return this.formatDate(new Date());
    }

    // Get current time formatted
    getCurrentTime() {
        return this.formatTime(new Date());
    }

    // Get current date and time formatted
    getCurrentDateTime() {
        return this.formatDateTime(new Date());
    }

    // Format relative time (today, yesterday, etc.)
    formatRelativeTime(date) {
        try {
            const dateObj = new Date(date);
            if (isNaN(dateObj.getTime())) {
                return date;
            }

            const now = new Date();
            const diffTime = Math.abs(now - dateObj);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (this.currentLanguage === 'ar') {
                if (diffDays === 0) {
                    return 'اليوم';
                } else if (diffDays === 1) {
                    return 'أمس';
                } else if (diffDays < 7) {
                    return `منذ ${diffDays} أيام`;
                } else if (diffDays < 30) {
                    const weeks = Math.floor(diffDays / 7);
                    return `منذ ${weeks} أسبوع`;
                } else {
                    const months = Math.floor(diffDays / 30);
                    return `منذ ${months} شهر`;
                }
            } else {
                if (diffDays === 0) {
                    return 'Today';
                } else if (diffDays === 1) {
                    return 'Yesterday';
                } else if (diffDays < 7) {
                    return `${diffDays} days ago`;
                } else if (diffDays < 30) {
                    const weeks = Math.floor(diffDays / 7);
                    return `${weeks} weeks ago`;
                } else {
                    const months = Math.floor(diffDays / 30);
                    return `${months} months ago`;
                }
            }
        } catch (error) {
            console.log('📅 Relative time format error:', error);
            return date;
        }
    }
}

// Create global instance
window.dateFormatUtils = new DateFormatUtils();

// Listen for language changes
window.addEventListener('languageChanged', function(event) {
    if (window.dateFormatUtils) {
        window.dateFormatUtils.updateLanguage(event.detail.language);
    }
});

// Utility functions for easy access
function formatDate(date, options = {}) {
    if (window.dateFormatUtils) {
        return window.dateFormatUtils.formatDate(date, options);
    }
    return date;
}

function formatTime(date, options = {}) {
    if (window.dateFormatUtils) {
        return window.dateFormatUtils.formatTime(date, options);
    }
    return date;
}

function formatDateTime(date, options = {}) {
    if (window.dateFormatUtils) {
        return window.dateFormatUtils.formatDateTime(date, options);
    }
    return date;
}

function formatCalendarDate(date) {
    if (window.dateFormatUtils) {
        return window.dateFormatUtils.formatCalendarDate(date);
    }
    return date;
}

function formatBillDate(date) {
    if (window.dateFormatUtils) {
        return window.dateFormatUtils.formatBillDate(date);
    }
    return date;
}

function getCurrentDate() {
    if (window.dateFormatUtils) {
        return window.dateFormatUtils.getCurrentDate();
    }
    return new Date().toLocaleDateString();
}

function getCurrentTime() {
    if (window.dateFormatUtils) {
        return window.dateFormatUtils.getCurrentTime();
    }
    return new Date().toLocaleTimeString();
}

function getCurrentDateTime() {
    if (window.dateFormatUtils) {
        return window.dateFormatUtils.getCurrentDateTime();
    }
    return new Date().toLocaleString();
}

function formatRelativeTime(date) {
    if (window.dateFormatUtils) {
        return window.dateFormatUtils.formatRelativeTime(date);
    }
    return date;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DateFormatUtils;
} 