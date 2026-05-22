import { Catalog } from './repositories/Catalog.js';
import { MemberRepository } from './repositories/MemberRepository.js';
import { BookCopyRepository } from './repositories/BookCopyRepository.js';
import { LoanRepository } from './repositories/LoanRepository.js';

// Librarian manages the library state. It is NOT a singleton to keep
// the design friendly to dependency injection and testing.
export class Librarian {
  constructor({ staffId = 'LIBRARIAN_001', name = 'Head Librarian',
    catalog = null, memberRepository = null, bookCopyRepository = null, loanRepository = null } = {}) {
    this.staffId = staffId;
    this.name = name;
    this.catalog = catalog || new Catalog();
    this.memberRepository = memberRepository || new MemberRepository();
    this.bookCopyRepository = bookCopyRepository || new BookCopyRepository();
    this.loan_repository = loanRepository; // preserve potential external name
    this.loanRepository = loanRepository || new LoanRepository();
    this.observers = [];
  }

  addObserver(observer) {
    this.observers.push(observer);
  }

  removeObserver(observer) {
    this.observers = this.observers.filter(o => o !== observer);
  }

  notifyObservers(event) {
    this.observers.forEach(observer => {
      try { observer.update(event); } catch (e) { /* observer failure shouldn't break flow */ }
    });
  }
}
