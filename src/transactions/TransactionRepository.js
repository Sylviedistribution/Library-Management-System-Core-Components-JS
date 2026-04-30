class TransactionRepository {
  constructor() {
    this.transactions = new Map();
  }

  add(transaction) {
    this.transactions.set(transaction.id, transaction);
    return transaction;
  }

  getById(transactionId) {
    return this.transactions.get(transactionId) || null;
  }

  getAll() {
    return Array.from(this.transactions.values());
  }

  getActiveByUserId(userId) {
    return this.getAll().filter(
      (transaction) => transaction.userId === userId && transaction.status === 'BORROWED'
    );
  }
}

module.exports = TransactionRepository;
