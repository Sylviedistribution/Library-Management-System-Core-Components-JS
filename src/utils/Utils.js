// ID Generator utility
export class IdGenerator {
  static generateId(prefix = 'ID') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  static generateBookId() {
    return this.generateId('BK');
  }

  static generateUserId() {
    return this.generateId('US');
  }

  static generateLoanId() {
    return this.generateId('LN');
  }
}

// Date utility
export class DateUtil {
  static addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  static getDaysDifference(date1, date2) {
    const diffTime = Math.abs(date2 - date1);
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  }

  static isToday(date) {
    const today = new Date();
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  }

  static isSameDay(date1, date2) {
    return date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear();
  }
}

// Validation utility
export class ValidationUtil {
  static isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  static isValidISBN(isbn) {
    return /^[0-9]{10}|[0-9]{13}$/.test(isbn.replace(/-/g, ''));
  }

  static isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  static isPositiveInteger(value) {
    return Number.isInteger(value) && value > 0;
  }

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

  static validateUserData(name, email) {
    if (!this.isNonEmptyString(name)) {
      throw new Error('User name is required');
    }
    if (!this.isValidEmail(email)) {
      throw new Error('Invalid email format');
    }
  }
}
