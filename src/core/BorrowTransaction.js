const IdGenerator = require('../utils/IdGenerator');

class BorrowTransaction {
  constructor({ id, userId, bookId, borrowedAt, dueDate }) {
    this.id = id || IdGenerator.generate('trx');
    this.userId = userId;
    this.bookId = bookId;
    this.borrowedAt = borrowedAt;
    this.dueDate = dueDate;
    this.returnedAt = null;
    this.status = 'BORROWED';
  }

  markReturned(returnDate) {
    this.returnedAt = returnDate;
    this.status = 'RETURNED';
  }

  isOverdue(referenceDate = new Date()) {
    return !this.returnedAt && this.dueDate < referenceDate;
  }
}

module.exports = BorrowTransaction;
