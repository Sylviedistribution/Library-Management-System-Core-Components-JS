// Abstract Repository - interface-like
export class Repository {
  constructor() {
    this.items = new Map();
    this.nextId = 1;
  }

  save(item) {
    if (!item.id) {
      item.id = this.nextId++;
    }
    this.items.set(item.id, item);
    return item;
  }

  findById(id) {
    return this.items.get(id) || null;
  }

  findAll() {
    return Array.from(this.items.values());
  }

  delete(id) {
    return this.items.delete(id);
  }

  exists(id) {
    return this.items.has(id);
  }

  count() {
    return this.items.size;
  }
}

// Book Repository
export class BookRepository extends Repository {
  findByIsbn(isbn) {
    return this.findAll().find(book => book.isbn === isbn) || null;
  }

  findAvailable() {
    return this.findAll().filter(book => book.isAvailable());
  }
}

// User Repository
export class UserRepository extends Repository {
  findByEmail(email) {
    return this.findAll().find(user => user.email === email) || null;
  }
}

// Loan Repository
export class LoanRepository extends Repository {
  findByUserId(userId) {
    return this.findAll().filter(loan => loan.userId === userId);
  }

  findByBookId(bookId) {
    return this.findAll().filter(loan => loan.bookId === bookId);
  }

  findActiveLoans() {
    return this.findAll().filter(loan => !loan.isReturned());
  }

  findOverdueLoans() {
    return this.findActiveLoans().filter(loan => loan.isOverdue());
  }
}
