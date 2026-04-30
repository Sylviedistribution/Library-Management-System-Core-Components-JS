const LibrarySystem = require('../src/core/LibrarySystem');
const { USER_TYPES } = require('../src/core/constants');

describe('BorrowService', () => {
  test('borrows and returns a book successfully', () => {
    const system = new LibrarySystem();

    const user = system.registerUser(USER_TYPES.STUDENT, {
      name: 'Sam',
      email: 'sam@example.com'
    });

    const book = system.addBook({
      title: 'Domain-Driven Design',
      author: 'Eric Evans',
      isbn: '9780321125217',
      totalCopies: 1
    });

    const transaction = system.borrowBook(user.id, book.id);
    expect(transaction.status).toBe('BORROWED');

    const returned = system.returnBook(transaction.id);
    expect(returned.status).toBe('RETURNED');
  });
});
