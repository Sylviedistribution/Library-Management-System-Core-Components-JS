// User entity with member-specific properties
export class User {
  constructor(id, name, email, membershipType = 'BASIC') {
    this.id = id;
    this.name = name;
    this.email = email;
    this.membershipType = membershipType;
    this.borrowedBooks = [];
    this.createdAt = new Date();
  }

  addBorrowedBook(loan) {
    this.borrowedBooks.push(loan);
  }

  removeBorrowedBook(loanId) {
    this.borrowedBooks = this.borrowedBooks.filter(loan => loan.id !== loanId);
  }

  getBorrowedBooks() {
    return [...this.borrowedBooks];
  }

  getCurrentBorrowCount() {
    return this.borrowedBooks.filter(loan => !loan.isReturned()).length;
  }

  canBorrow() {
    const maxBooks = this.getMembershipLimit();
    return this.getCurrentBorrowCount() < maxBooks;
  }

  getMembershipLimit() {
    const limits = { BASIC: 3, STANDARD: 5, PREMIUM: 10 };
    return limits[this.membershipType] || limits.BASIC;
  }
}
