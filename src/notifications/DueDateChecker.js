class DueDateChecker {
  constructor(notificationService) {
    this.notificationService = notificationService;
  }

  checkOverdues(transactions, referenceDate = new Date()) {
    const overdueTransactions = transactions.filter((trx) => trx.isOverdue(referenceDate));

    overdueTransactions.forEach((transaction) => {
      this.notificationService.notify('BOOK_OVERDUE', {
        transactionId: transaction.id,
        userId: transaction.userId,
        bookId: transaction.bookId,
        dueDate: transaction.dueDate
      });
    });

    return overdueTransactions;
  }
}

module.exports = DueDateChecker;
