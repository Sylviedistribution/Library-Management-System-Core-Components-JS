// Book entity with interface-like structure
export class Book {
  constructor(id, title, author, isbn, quantity = 1, availableQuantity = quantity) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.quantity = quantity;
    this.availableQuantity = availableQuantity;
    this.createdAt = new Date();
  }

  isAvailable() {
    return this.availableQuantity > 0;
  }

  decreaseAvailability() {
    if (!this.isAvailable()) {
      throw new Error(`Book "${this.title}" is not available`);
    }
    this.availableQuantity--;
  }

  increaseAvailability() {
    if (this.availableQuantity >= this.quantity) {
      throw new Error('Cannot exceed total quantity');
    }
    this.availableQuantity++;
  }
}
