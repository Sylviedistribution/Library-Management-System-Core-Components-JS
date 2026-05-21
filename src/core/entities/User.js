import { Utils } from '../../utils/Utils.js';

// Member entity - represents a library member
export class User {
  constructor(name, email, type = 'STANDARD', phone = '') {
    this.userId = Utils.generateId('MEMBER');
    this.name = name;
    this.email = email;
    this.type = type;
    this.phone = phone;
    this.maxBorrowLimit = this.getMaxBorrowLimit();
    this.borrowedBooks = [];
    this.createdAt = new Date();
  }

  addBorrowedBook(loanId) {
    if (!this.borrowedBooks.includes(loanId)) {
      this.borrowedBooks.push(loanId);
    }
  }

  removeBorrowedBook(loanId) {
    this.borrowedBooks = this.borrowedBooks.filter(id => id !== loanId);
  }

  getCurrentBorrowCount() {
    return this.borrowedBooks.length;
  }

  canBorrow() {
    return this.getCurrentBorrowCount() < this.maxBorrowLimit;
  }

  getMaxBorrowLimit() {
    const limits = { BASIC: 3, STANDARD: 5, PREMIUM: 10 };
    return limits[this.type] || limits.STANDARD;
  }
}
