const Book = require("./Book");

class BookFactory {
  static createBook(data) {
    return new Book({
      id: data.id,
      title: data.title,
      author: data.author,
      isbn: data.isbn,
      totalCopies: data.totalCopies ?? 1,
    });
  }
}

module.exports = BookFactory;