const { BORROW_POLICY, USER_TYPES } = require('../core/constants');
const DateUtils = require('../utils/DateUtils');
const BorrowTransaction = require('../core/BorrowTransaction');
const UserNotFoundError = require('../core/errors/UserNotFoundError');
const BookNotFoundError = require('../core/errors/BookNotFoundError');
const BookUnavailableError = require('../core/errors/BookUnavailableError');

class BorrowService {
  constructor(userRepository, bookRepository, transactionRepository, notificationService) {
    this.userRepository = userRepository;
    this.bookRepository = bookRepository;
    this.transactionRepository = transactionRepository;
    this.notificationService = notificationService;
  }

  borrowBook(userId, bookId, borrowDate = new Date()) {
    const user = this.userRepository.getById(userId);
    if (!user) {
      throw new UserNotFoundError(userId);
    }

    const book = this.bookRepository.getById(bookId);
    if (!book) {
      throw new BookNotFoundError(bookId);
    }

    const activeTransactions = this.transactionRepository.getActiveByUserId(userId);
    if (activeTransactions.length >= user.maxBorrowLimit) {
      throw new Error(`Borrow limit reached for user ${userId}`);
    }

    if (!book.borrowCopy()) {
      throw new BookUnavailableError(bookId);
    }

    const maxDays = user.type === USER_TYPES.TEACHER
      ? BORROW_POLICY.TEACHER.maxDays
      : BORROW_POLICY.STUDENT.maxDays;

    const dueDate = DateUtils.addDays(borrowDate, maxDays);
    const transaction = new BorrowTransaction({
      userId,
      bookId,
      borrowedAt: borrowDate,
      dueDate
    });

    this.transactionRepository.add(transaction);
    this.notificationService.notify('BOOK_BORROWED', { transactionId: transaction.id, userId, bookId, dueDate });

    return transaction;
  }

  returnBook(transactionId, returnDate = new Date()) {
    const transaction = this.transactionRepository.getById(transactionId);
    if (!transaction) {
      throw new Error(`Transaction not found: ${transactionId}`);
    }

    if (transaction.status === 'RETURNED') {
      return transaction;
    }

    const book = this.bookRepository.getById(transaction.bookId);
    if (!book) {
      throw new BookNotFoundError(transaction.bookId);
    }

    transaction.markReturned(returnDate);
    book.returnCopy();

    this.notificationService.notify('BOOK_RETURNED', {
      transactionId: transaction.id,
      userId: transaction.userId,
      bookId: transaction.bookId,
      returnedAt: returnDate
    });

    return transaction;
  }
}

module.exports = BorrowService;
