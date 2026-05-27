// ============================================
// MoneyTracker - main.js
// ============================================

// ---------- Utility Functions ----------
const utils = {
    formatCurrency(amount) {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    },
    formatDate(dateString) {
        return new Intl.DateTimeFormat('vi-VN').format(new Date(dateString));
    },
    validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },
    debounce(func, wait) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func(...args), wait);
        };
    }
};

// ---------- Notification System ----------
class NotificationSystem {
    static show(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-3`;
        notification.style.zIndex = '9999';
        notification.style.minWidth = '280px';
        notification.innerHTML = `
            <i class="fas fa-${this.getIcon(type)}"></i> ${message}
            <button type="button" class="btn-close float-end" onclick="this.parentElement.remove()"></button>
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove && notification.remove(), 4000);
    }
    static getIcon(type) {
        return { success: 'check-circle', danger: 'exclamation-circle', warning: 'exclamation-triangle', info: 'info-circle' }[type] || 'info-circle';
    }
}

// ---------- Storage Manager ----------
class StorageManager {
    static save(key, data) {
        try { localStorage.setItem(key, JSON.stringify(data)); return true; }
        catch(e) { console.error('Storage error:', e); return false; }
    }
    static load(key) {
        try { const d = localStorage.getItem(key); return d ? JSON.parse(d) : null; }
        catch(e) { console.error('Storage error:', e); return null; }
    }
    static remove(key) { localStorage.removeItem(key); }
    static clear()  { localStorage.clear(); }
}

// ---------- Form Validator ----------
class FormValidator {
    constructor(formElement) { this.form = formElement; this.errors = {}; }
    validate(rules) {
        this.errors = {};
        Object.keys(rules).forEach(fieldName => {
            const field = this.form.querySelector(`#${fieldName}`);
            if (!field) return;
            rules[fieldName].forEach(rule => {
                if (this.errors[fieldName]) return;
                if (rule.type === 'required' && !field.value.trim())
                    this.errors[fieldName] = rule.message;
                if (rule.type === 'email' && field.value && !utils.validateEmail(field.value))
                    this.errors[fieldName] = rule.message;
                if (rule.type === 'minLength' && field.value.length < rule.value)
                    this.errors[fieldName] = rule.message;
                if (rule.type === 'match') {
                    const mf = this.form.querySelector(`#${rule.field}`);
                    if (mf && field.value !== mf.value) this.errors[fieldName] = rule.message;
                }
            });
        });
        return Object.keys(this.errors).length === 0;
    }
    showErrors() {
        Object.keys(this.errors).forEach(fn => {
            const field = this.form.querySelector(`#${fn}`);
            const err   = this.form.querySelector(`#${fn}Error`);
            if (field) field.classList.add('is-invalid');
            if (err)  { err.textContent = this.errors[fn]; err.classList.add('show'); }
        });
    }
    clearErrors() {
        this.form.querySelectorAll('.is-invalid').forEach(f => f.classList.remove('is-invalid'));
        this.form.querySelectorAll('.error-message').forEach(e => e.classList.remove('show'));
    }
}

// ---------- Theme Manager (manual toggle, default LIGHT) ----------
class ThemeManager {
    static KEY = 'mt_theme';

    static init() {
        // Default is 'light'; only switch to dark if user explicitly chose it
        const saved = localStorage.getItem(this.KEY) || 'light';
        this._apply(saved);
        this._updateButtons(saved);
    }

    static toggle() {
        const current = localStorage.getItem(this.KEY) || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        localStorage.setItem(this.KEY, next);
        this._apply(next);
        this._updateButtons(next);
    }

    static _apply(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }

    static _updateButtons(theme) {
        document.querySelectorAll('.dark-mode-toggle').forEach(btn => {
            const icon = btn.querySelector('i');
            const span = btn.querySelector('span');
            if (theme === 'dark') {
                if (icon) { icon.className = 'fas fa-sun'; }
                if (span) span.textContent = ' Sáng';
            } else {
                if (icon) { icon.className = 'fas fa-moon'; }
                if (span) span.textContent = ' Tối';
            }
        });
    }
}

// ---------- Analytics ----------
class Analytics {
    static track(event, data = {}) { console.log('Analytics:', event, data); }
    static pageView(pageName) { this.track('page_view', { page: pageName }); }
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', function() {
    ThemeManager.init();
    Analytics.pageView(document.title);

    // Wire all dark mode toggle buttons
    document.querySelectorAll('.dark-mode-toggle').forEach(btn => {
        btn.addEventListener('click', () => ThemeManager.toggle());
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });
    });

    // Lazy images
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        document.querySelectorAll('img.lazy').forEach(img => obs.observe(img));
    }
});

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { utils, NotificationSystem, StorageManager, FormValidator, ThemeManager, Analytics };
}
