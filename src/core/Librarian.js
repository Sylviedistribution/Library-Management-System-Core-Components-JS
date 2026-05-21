import { Catalog } from './repositories/Catalog.js';
import { MemberRepository } from './repositories/MemberRepository.js';
import { BookCopyRepository } from './repositories/BookCopyRepository.js';
import { LoanRepository } from './repositories/LoanRepository.js';

// Singleton pattern - only one Librarian manages the entire library
export class Librarian {
  static instance = null;

  constructor(staffId = 'LIBRARIAN_001', name = 'Head Librarian') {
    if (Librarian.instance !== null) {
      return Librarian.instance;
    }

    this.staffId = staffId;
    this.name = name;
    this.catalog = new Catalog();
    this.memberRepository = new MemberRepository();
    this.bookCopyRepository = new BookCopyRepository();
    this.loanRepository = new LoanRepository();
    this.observers = [];

    Librarian.instance = this;
  }

  static getInstance() {
    if (Librarian.instance === null) {
      Librarian.instance = new Librarian();
    }
    return Librarian.instance;
  }

  addObserver(observer) {
    this.observers.push(observer);
  }

  notifyObservers(event) {
    this.observers.forEach(observer => observer.update(event));
  }
}
