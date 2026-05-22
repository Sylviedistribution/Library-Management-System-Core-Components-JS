import { Librarian } from './Librarian.js';
import { NotificationContext, ConsoleNotification } from './notifications/NotificationStrategy.js';
import { EventNotifier } from './observers/EventObserver.js';

// Facade pattern - simplified API over Librarian
export class LibraryFacade {
  constructor({ librarian = null, notificationContext = null } = {}) {
    this.librarian = librarian || new Librarian();
    this.notificationContext = notificationContext || new NotificationContext(new ConsoleNotification());
    // add a default event notifier that forwards events to the notification context
    this.eventNotifier = new EventNotifier(this.notificationContext);
    this.librarian.addObserver(this.eventNotifier);
  }

  // ============== BOOKS ==============

  addBook(title, author, isbn, category = 'GENERAL', publisher = 'Unknown', quantity = 1) {
    const book = this.librarian.catalog.addBook(title, author, isbn, category, publisher);
    for (let i = 0; i < quantity; i++) {
      this.librarian.bookCopyRepository.createCopy(book.bookId);
    }
    this.librarian.notifyObservers({ type: 'BOOK_ADDED', book });
    return book;
  }

  removeBook(bookId) {
    const removed = this.librarian.catalog.removeBook(bookId);
    if (removed) {
      this.librarian.notifyObservers({ type: 'BOOK_REMOVED', bookId });
    }
    return removed;
  }

  getBook(bookId) {
    return this.librarian.catalog.getBook(bookId);
  }

  getAllBooks() {
    return this.librarian.catalog.getAllBooks();
  }

  getAvailableBooks() {
    const available = [];
    this.getAllBooks().forEach(book => {
      const copies = this.librarian.bookCopyRepository.getAvailableCopies(book.bookId);
      if (copies.length > 0) {
        available.push({ ...book.getDetails(), availableCopies: copies.length });
      }
    });
    return available;
  }

  searchBooks(query) {
    return this.librarian.catalog.searchByTitle(query)
      .concat(this.librarian.catalog.searchByAuthor(query));
  }

  // ============== MEMBERS ==============

  registerUser(name, email, membershipType = 'STANDARD', phone = '') {
    const member = this.librarian.memberRepository.create(name, email, membershipType, phone);
    this.librarian.notifyObservers({ type: 'MEMBER_REGISTERED', member });
    return member;
  }

  getUser(userId) {
    return this.librarian.memberRepository.findById(userId);
  }

  getAllUsers() {
    return this.librarian.memberRepository.getAll();
  }

  // ============== LOANS ==============

  borrowBook(memberId, bookId) {
    const member = this.librarian.memberRepository.findById(memberId);
    if (!member) throw new Error('Member not found');

    const copies = this.librarian.bookCopyRepository.getAvailableCopies(bookId);
    if (copies.length === 0) throw new Error('No available copies');

    const copy = copies[0];
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    const loan = this.librarian.loanRepository.create(memberId, copy.copyId, dueDate);
    copy.markIssued();
    this.librarian.notifyObservers({ type: 'BOOK_BORROWED', loan, member });
    return loan;
  }

  returnBook(loanId) {
    const loan = this.librarian.loanRepository.findById(loanId);
    if (!loan) throw new Error('Loan not found');

    const copy = this.librarian.bookCopyRepository.getCopy(loan.copyId);
    if (copy) copy.markReturned();

    loan.returnDate = new Date();
    this.librarian.loanRepository.update(loanId, { returnDate: loan.returnDate });
    this.librarian.notifyObservers({ type: 'BOOK_RETURNED', loan });
    return loan;
  }

  getUserBorrowedBooks(memberId) {
    const loans = this.librarian.loanRepository.findByMemberId(memberId)
      .filter(l => !l.returnDate);
    return loans.map(loan => ({
      loanId: loan.loanId,
      copyId: loan.copyId,
      issueDate: loan.issueDate,
      dueDate: loan.dueDate,
      isOverdue: new Date() > loan.dueDate
    }));
  }

  checkOverdueLoans() {
    return this.librarian.loanRepository.getOverdueLoans();
  }

  // ============== OBSERVERS ==============

  addObserver(observer) {
    this.librarian.addObserver(observer);
  }

  setNotificationStrategy(strategy) {
    this.notificationContext.setStrategy(strategy);
  }

  // ============== STATS ==============

  getLibraryStats() {
    const copyStats = this.librarian.bookCopyRepository.getStats();
    const members = this.librarian.memberRepository.getAll();
    const activeLoans = this.librarian.loanRepository.getAll()
      .filter(l => !l.returnDate).length;

    return {
      totalBooks: this.getAllBooks().length,
      totalCopies: copyStats.totalCopies,
      availableCopies: copyStats.availableCopies,
      issuedCopies: copyStats.issuedCopies,
      lostCopies: copyStats.lostCopies,
      totalMembers: members.length,
      activeLoans,
      overdueLoans: this.checkOverdueLoans().length
    };
  }
}
