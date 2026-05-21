/**
 * UTILITY MODULES
 *
 * Reusable helper classes for common operations:
 * - IdGenerator: Generate unique identifiers
 * - DateUtil: Date manipulation and comparison
 * - ValidationUtil: Input validation (email, ISBN, etc.)
 */

/**
 * ID Generator Utility
 * Generates unique identifiers for entities
 */
export class IdGenerator {
  // Generate unique ID with prefix
  static generateId(prefix = 'ID') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Generate book-specific ID
  static generateBookId() {
    return this.generateId('BK');
  }

  // Generate user-specific ID
  static generateUserId() {
    return this.generateId('US');
  }

  // Generate loan-specific ID
  static generateLoanId() {
    return this.generateId('LN');
  }
}

/**
 * Date Utility
 * Helper methods for date operations
 */
export class DateUtil {
  // Add days to a date
  static addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  // Calculate days between two dates
  static getDaysDifference(date1, date2) {
    const diffTime = Math.abs(date2 - date1);
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  }

  // Check if date is today
  static isToday(date) {
    const today = new Date();
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  }

  // Check if two dates are the same day
  static isSameDay(date1, date2) {
    return date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear();
  }
}

/**
 * Validation Utility
 * Input validation methods for various data types
 */
export class ValidationUtil {
  // Validate email format
  static isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Validate ISBN (10 or 13 digits)
  static isValidISBN(isbn) {
    return /^[0-9]{10}|[0-9]{13}$/.test(isbn.replace(/-/g, ''));
  }

  // Check if value is non-empty string
  static isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  // Check if value is positive integer
  static isPositiveInteger(value) {
    return Number.isInteger(value) && value > 0;
  }

  // Validate book data (multiple fields)
  static validateBookData(title, author, isbn, quantity) {
    if (!this.isNonEmptyString(title)) {
      throw new Error('Book title is required');
    }
    if (!this.isNonEmptyString(author)) {
      throw new Error('Author name is required');
    }
    if (!this.isValidISBN(isbn)) {
      throw new Error('Invalid ISBN format');
    }
    if (!this.isPositiveInteger(quantity)) {
      throw new Error('Quantity must be a positive integer');
    }
  }

  // Validate user data (multiple fields)
  static validateUserData(name, email) {
    if (!this.isNonEmptyString(name)) {
      throw new Error('User name is required');
    }
    if (!this.isValidEmail(email)) {
      throw new Error('Invalid email format');
    }
  }
}

// Utils class for convenient access
export class Utils {
  static generateId(prefix = 'ID') {
    return IdGenerator.generateId(prefix);
  }

  static addDays(date, days) {
    return DateUtil.addDays(date, days);
  }

  static isValidEmail(email) {
    return ValidationUtil.isValidEmail(email);
  }

  static isValidISBN(isbn) {
    return ValidationUtil.isValidISBN(isbn);
  }
}
