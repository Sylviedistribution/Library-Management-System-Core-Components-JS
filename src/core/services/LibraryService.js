import { BookFactory, UserFactory, LoanFactory } from '../factories/Factory.js';

// LibraryService - core business logic with dependency injection
export class LibraryService {
  constructor(bookRepository, userRepository, loanRepository, eventNotifier) {
    this.bookRepository = bookRepository;
    this.userRepository = userRepository;
    this.loanRepository = loanRepository;
    this.eventNotifier = eventNotifier;
  }

  // Book operations
  addBook(title, author, isbn, quantity = 1) {
    const existingBook = this.bookRepository.findByIsbn(isbn);
    if (existingBook) {
      throw new Error(`Book with ISBN ${isbn} already exists`);
    }
    const book = BookFactory.create(null, title, author, isbn, quantity);
    return this.bookRepository.save(book);
  }

  removeBook(bookId) {
    const activeLoans = this.loanRepository.findByBookId(bookId)
      .filter(loan => !loan.isReturned());
    if (activeLoans.length > 0) {
      throw new Error('Cannot remove book with active loans');
    }
    return this.bookRepository.delete(bookId);
  }

  getBook(bookId) {
    return this.bookRepository.findById(bookId);
  }

  getAllBooks() {
    return this.bookRepository.findAll();
  }

  // User operations
  addUser(name, email, membershipType = 'BASIC') {
    const existingUser = this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error(`User with email ${email} already exists`);
    }
    const user = UserFactory.create(null, name, email, membershipType);
    return this.userRepository.save(user);
  }

  getUser(userId) {
    return this.userRepository.findById(userId);
  }

  getAllUsers() {
    return this.userRepository.findAll();
  }

  // Loan operations
  borrowBook(userId, bookId) {
    const user = this.getUser(userId);
    const book = this.getBook(bookId);

    if (!user) throw new Error(`User ${userId} not found`);
    if (!book) throw new Error(`Book ${bookId} not found`);
    if (!user.canBorrow()) {
      throw new Error(`User has reached borrowing limit (${user.getMembershipLimit()})`);
    }
    if (!book.isAvailable()) {
      throw new Error(`Book "${book.title}" is not available`);
    }

    const loan = LoanFactory.create(userId, bookId);
    book.decreaseAvailability();
    user.addBorrowedBook(loan);
    const savedLoan = this.loanRepository.save(loan);

    this.eventNotifier.notifyObservers({
      type: 'BOOK_BORROWED',
      data: { user, bookTitle: book.title, dueDate: loan.dueDate }
    });

    return savedLoan;
  }

  returnBook(loanId) {
    const loan = this.loanRepository.findById(loanId);
    if (!loan) throw new Error(`Loan ${loanId} not found`);
    if (loan.isReturned()) throw new Error('Book already returned');

    const user = this.getUser(loan.userId);
    const book = this.getBook(loan.bookId);

    loan.returnBook();
    book.increaseAvailability();
    user.removeBorrowedBook(loanId);

    this.eventNotifier.notifyObservers({
      type: 'BOOK_RETURNED',
      data: { user, bookTitle: book.title }
    });

    return loan;
  }

  checkOverdueLoans() {
    const overdueLoans = this.loanRepository.findOverdueLoans();
    overdueLoans.forEach(loan => {
      const user = this.getUser(loan.userId);
      const book = this.getBook(loan.bookId);
      this.eventNotifier.notifyObservers({
        type: 'LOAN_OVERDUE',
        data: { user, loan, bookTitle: book.title }
      });
    });
    return overdueLoans;
  }

  getUserLoans(userId) {
    return this.loanRepository.findByUserId(userId);
  }

  getActiveLoans() {
    return this.loanRepository.findActiveLoans();
  }

  getOverdueLoans() {
    return this.loanRepository.findOverdueLoans();
  }
}
