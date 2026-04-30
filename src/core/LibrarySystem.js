const IdGenerator = require('../utils/IdGenerator');
const UserFactory = require('../users/UserFactory');
const Book = require('../books/Book');
const BookRepository = require('../books/BookRepository');
const TransactionRepository = require('../transactions/TransactionRepository');
const NotificationService = require('../notifications/NotificationService');
const BorrowService = require('../transactions/BorrowService');

class UserRepository {
  constructor() {
    this.users = new Map();
  }

  add(user) {
    this.users.set(user.id, user);
    return user;
  }

  getById(userId) {
    return this.users.get(userId) || null;
  }

  getAll() {
    return Array.from(this.users.values());
  }
}

class LibrarySystem {
  constructor() {
    this.userRepository = new UserRepository();
    this.bookRepository = new BookRepository();
    this.transactionRepository = new TransactionRepository();
    this.notificationService = new NotificationService();
    this.borrowService = new BorrowService(
      this.userRepository,
      this.bookRepository,
      this.transactionRepository,
      this.notificationService
    );
  }

  registerUser(type, userData) {
    const user = UserFactory.createUser(type, userData);
    this.userRepository.add(user);
    return user;
  }

  addBook(bookData) {
    const book = new Book({
      id: bookData.id || IdGenerator.generate('book'),
      ...bookData
    });
    this.bookRepository.add(book);
    return book;
  }

  borrowBook(userId, bookId, date = new Date()) {
    return this.borrowService.borrowBook(userId, bookId, date);
  }

  returnBook(transactionId, date = new Date()) {
    return this.borrowService.returnBook(transactionId, date);
  }

  listUsers() {
    return this.userRepository.getAll();
  }

  listBooks() {
    return this.bookRepository.getAll();
  }

  listTransactions() {
    return this.transactionRepository.getAll();
  }
}

module.exports = LibrarySystem;
