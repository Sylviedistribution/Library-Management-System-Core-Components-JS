import { Utils } from '../../utils/Utils.js';

// Represents a book transaction/loan of a BookCopy to a Member
export class Loan {
  constructor(memberId, copyId, dueDate) {
    this.loanId = Utils.generateId('LOAN');
    this.memberId = memberId;
    this.copyId = copyId;
    this.issueDate = new Date();
    this.dueDate = dueDate;
    this.returnDate = null;
  }

  isReturned() {
    return this.returnDate !== null;
  }

  isOverdue() {
    if (this.isReturned()) return false;
    return new Date() > this.dueDate;
  }

  calculateFine(dailyRate = 5) {
    if (!this.isOverdue()) return 0;
    const overdueDays = Math.floor((new Date() - this.dueDate) / (1000 * 60 * 60 * 24));
    return overdueDays * dailyRate;
  }

  getDaysRemaining() {
    if (this.isReturned()) return 0;
    const remaining = Math.ceil((this.dueDate - new Date()) / (1000 * 60 * 60 * 24));
    return Math.max(0, remaining);
  }
}
