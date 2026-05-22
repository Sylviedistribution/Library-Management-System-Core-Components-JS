import { Book } from '../entities/Book.js';
import { User } from '../entities/User.js';
import { Loan } from '../entities/Loan.js';

export class BookFactory {
  static create({ title, author, isbn, category, publisher }) {
    return new Book(title, author, isbn, category, publisher);
  }
}

export class UserFactory {
  static create({ name, email, type = 'STANDARD', phone = '' }) {
    return new User(name, email, type, phone);
  }
}

export class LoanFactory {
  static create({ memberId, copyId, dueDate }) {
    return new Loan(memberId, copyId, dueDate);
  }
}
