import { Book } from '../entities/Book.js';
import { User } from '../entities/User.js';
import { Loan } from '../entities/Loan.js';

// Factory Pattern - for creating objects
export class BookFactory {
  static create(id, title, author, isbn, quantity = 1) {
    return new Book(id, title, author, isbn, quantity, quantity);
  }

  static createFromJson(data) {
    return new Book(
      data.id,
      data.title,
      data.author,
      data.isbn,
      data.quantity,
      data.availableQuantity
    );
  }
}

export class UserFactory {
  static create(id, name, email, membershipType = 'BASIC') {
    return new User(id, name, email, membershipType);
  }

  static createFromJson(data) {
    return new User(data.id, data.name, data.email, data.membershipType);
  }
}

export class LoanFactory {
  static create(userId, bookId, borrowDate = new Date(), daysToKeep = 14) {
    const dueDate = new Date(borrowDate);
    dueDate.setDate(dueDate.getDate() + daysToKeep);
    return new Loan(null, userId, bookId, borrowDate, dueDate);
  }

  static createFromJson(data) {
    const loan = new Loan(
      data.id,
      data.userId,
      data.bookId,
      new Date(data.borrowDate),
      new Date(data.dueDate)
    );
    if (data.returnDate) {
      loan.returnDate = new Date(data.returnDate);
    }
    loan.fine = data.fine || 0;
    return loan;
  }
}
