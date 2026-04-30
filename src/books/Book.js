class Book {
  constructor({ id, title, author, isbn, totalCopies = 1 }) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.totalCopies = totalCopies;
    this.availableCopies = totalCopies;
  }

  isAvailable() {
    return this.availableCopies > 0;
  }

  borrowCopy() {
    if (!this.isAvailable()) {
      return false;
    }
    this.availableCopies -= 1;
    return true;
  }

  returnCopy() {
    if (this.availableCopies < this.totalCopies) {
      this.availableCopies += 1;
    }
  }
}

module.exports = Book;
