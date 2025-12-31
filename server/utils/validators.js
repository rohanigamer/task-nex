const validator = require('validator');

const validators = {
    isEmail(email) {
        return validator.isEmail(email);
    },

    isStrongPassword(password) {
        // At least 8 characters, one uppercase, one lowercase, one number
        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
    },

    isURL(url) {
        return validator.isURL(url);
    },

    isPhone(phone) {
        // Basic phone validation
        return /^[\d\s\-\+\(\)]+$/.test(phone);
    },

    isDate(date) {
        return validator.isISO8601(date) || validator.isDate(date);
    },

    isPositiveNumber(num) {
        return typeof num === 'number' && num > 0;
    },

    isNonNegativeNumber(num) {
        return typeof num === 'number' && num >= 0;
    },

    sanitizeInput(input) {
        if (typeof input !== 'string') return input;
        return validator.escape(input.trim());
    }
};

module.exports = validators;

