// Loan entity representing a book transaction
export class Loan {
  constructor(id, userId, bookId, borrowDate, dueDate) {
    this.id = id;
    this.userId = userId;
    this.bookId = bookId;
    this.borrowDate = borrowDate;
    this.dueDate = dueDate;
    this.returnDate = null;
    this.fine = 0;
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

  returnBook(returnDate = new Date()) {
    this.returnDate = returnDate;
    this.fine = this.calculateFine();
  }

  getDaysRemaining() {
    if (this.isReturned()) return 0;
    const remaining = Math.ceil((this.dueDate - new Date()) / (1000 * 60 * 60 * 24));
    return Math.max(0, remaining);
  }
}
