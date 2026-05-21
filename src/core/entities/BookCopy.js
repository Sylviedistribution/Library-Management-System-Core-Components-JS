import { Utils } from '../../utils/Utils.js';

export class BookCopy {
  constructor(bookId, status = 'AVAILABLE', location = 'SHELF_A') {
    this.copyId = Utils.generateId('COPY');
    this.bookId = bookId;
    this.status = status;
    this.location = location;
    this.createdAt = new Date();
  }

  markIssued() {
    this.status = 'ISSUED';
  }

  markReturned() {
    this.status = 'AVAILABLE';
  }

  markLost() {
    this.status = 'LOST';
  }

  isAvailable() {
    return this.status === 'AVAILABLE';
  }

  getStatus() {
    return this.status;
  }
}
