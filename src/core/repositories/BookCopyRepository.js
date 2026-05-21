import { BookCopy } from '../entities/BookCopy.js';

export class BookCopyRepository {
  constructor() {
    this.copies = new Map();
  }

  createCopy(bookId, location = 'SHELF_A') {
    const copy = new BookCopy(bookId, 'AVAILABLE', location);
    this.copies.set(copy.copyId, copy);
    return copy;
  }

  getCopy(copyId) {
    return this.copies.get(copyId) || null;
  }

  getAvailableCopies(bookId) {
    return Array.from(this.copies.values()).filter(
      copy => copy.bookId === bookId && copy.isAvailable()
    );
  }

  getAllCopiesForBook(bookId) {
    return Array.from(this.copies.values()).filter(copy => copy.bookId === bookId);
  }

  updateCopyStatus(copyId, status) {
    const copy = this.copies.get(copyId);
    if (copy) {
      copy.status = status;
      return true;
    }
    return false;
  }

  removeCopy(copyId) {
    return this.copies.delete(copyId);
  }

  getStats() {
    return {
      totalCopies: this.copies.size,
      availableCopies: Array.from(this.copies.values()).filter(c => c.isAvailable()).length,
      issuedCopies: Array.from(this.copies.values()).filter(c => c.status === 'ISSUED').length,
      lostCopies: Array.from(this.copies.values()).filter(c => c.status === 'LOST').length
    };
  }
}
