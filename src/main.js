const LibrarySystem = require('./core/LibrarySystem');
const { USER_TYPES } = require('./core/constants');

const system = new LibrarySystem();

system.notificationService.subscribe({
  update(event, payload) {
    console.log(`[${event}]`, payload);
  }
});

const student = system.registerUser(USER_TYPES.STUDENT, {
  name: 'Alice',
  email: 'alice@example.com'
});

const book = system.addBook({
  title: 'Clean Code',
  author: 'Robert C. Martin',
  isbn: '9780132350884',
  totalCopies: 2
});

const transaction = system.borrowBook(student.id, book.id);
console.log('Borrowed transaction:', transaction.id);

const returned = system.returnBook(transaction.id);
console.log('Return status:', returned.status);
