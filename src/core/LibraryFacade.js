import { LibraryService } from './services/LibraryService.js';
import { BookRepository, UserRepository, LoanRepository } from './repositories/Repository.js';
import { EventNotifier } from './observers/EventObserver.js';
import { NotificationContext, EmailNotification } from './notifications/NotificationStrategy.js';

// Facade Pattern - simplifies complex subsystem interactions
export class LibraryFacade {
  constructor(eventEmitter) {
    // Initialize repositories
    this.bookRepository = new BookRepository();
    this.userRepository = new UserRepository();
    this.loanRepository = new LoanRepository();

    // Initialize event system
    this.eventNotifier = new EventNotifier();
    this.eventEmitter = eventEmitter;

    // Initialize notification system with dependency injection
    this.notificationContext = new NotificationContext(new EmailNotification());

    // Initialize core service with all dependencies injected
    this.libraryService = new LibraryService(
      this.bookRepository,
      this.userRepository,
      this.loanRepository,
      this.eventNotifier
    );

    // Setup listeners for eventEmitter (for async operations)
    this.setupEventListeners();
  }

  setupEventListeners() {
    this.eventEmitter.on('overdue:check', () => {
      this.libraryService.checkOverdueLoans();
    });
  }

  // Public API - Book operations
  addBook(title, author, isbn, quantity = 1) {
    return this.libraryService.addBook(title, author, isbn, quantity);
  }

  removeBook(bookId) {
    return this.libraryService.removeBook(bookId);
  }

  getBook(bookId) {
    return this.libraryService.getBook(bookId);
  }

  getAllBooks() {
    return this.libraryService.getAllBooks();
  }

  searchBooks(query) {
    return this.libraryService.getAllBooks().filter(book =>
      book.title.toLowerCase().includes(query.toLowerCase()) ||
      book.author.toLowerCase().includes(query.toLowerCase()) ||
      book.isbn.includes(query)
    );
  }

  getAvailableBooks() {
    return this.bookRepository.findAvailable();
  }

  // Public API - User operations
  registerUser(name, email, membershipType = 'BASIC') {
    return this.libraryService.addUser(name, email, membershipType);
  }

  getUser(userId) {
    return this.libraryService.getUser(userId);
  }

  getAllUsers() {
    return this.libraryService.getAllUsers();
  }

  // Public API - Loan operations
  borrowBook(userId, bookId) {
    return this.libraryService.borrowBook(userId, bookId);
  }

  returnBook(loanId) {
    return this.libraryService.returnBook(loanId);
  }

  getUserBorrowedBooks(userId) {
    const user = this.libraryService.getUser(userId);
    if (!user) return [];
    return user.getBorrowedBooks().map(loan => ({
      loanId: loan.id,
      bookId: loan.bookId,
      bookTitle: this.getBook(loan.bookId).title,
      borrowDate: loan.borrowDate,
      dueDate: loan.dueDate,
      daysRemaining: loan.getDaysRemaining(),
      isOverdue: loan.isOverdue(),
      fine: loan.fine
    }));
  }

  checkOverdueLoans() {
    return this.libraryService.checkOverdueLoans();
  }

  getOverdueLoans() {
    return this.libraryService.getOverdueLoans().map(loan => ({
      loanId: loan.id,
      userId: loan.userId,
      userName: this.getUser(loan.userId).name,
      bookTitle: this.getBook(loan.bookId).title,
      dueDate: loan.dueDate,
      overdueDays: Math.floor((new Date() - loan.dueDate) / (1000 * 60 * 60 * 24)),
      fine: loan.calculateFine()
    }));
  }

  // Public API - Notification management
  setNotificationStrategy(strategy) {
    this.notificationContext.setStrategy(strategy);
  }

  addObserver(observer) {
    this.eventNotifier.addObserver(observer);
  }

  removeObserver(observer) {
    this.eventNotifier.removeObserver(observer);
  }

  getNotificationHistory() {
    return this.notificationContext.getHistory();
  }

  // Statistics
  getLibraryStats() {
    return {
      totalBooks: this.libraryService.getAllBooks().length,
      totalUsers: this.libraryService.getAllUsers().length,
      activeLoans: this.libraryService.getActiveLoans().length,
      overdueLoans: this.libraryService.getOverdueLoans().length,
      totalFinesOwed: this.libraryService.getOverdueLoans()
        .reduce((sum, loan) => sum + loan.calculateFine(), 0)
    };
  }
}
