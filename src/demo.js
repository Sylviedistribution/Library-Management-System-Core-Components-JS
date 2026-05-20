import { Application } from './core/Application.js';
import {
  EmailNotification,
  SMSNotification,
  InAppNotification
} from './core/notifications/NotificationStrategy.js';
import {
  OverdueObserver,
  BookReturnObserver,
  BorrowConfirmationObserver
} from './core/observers/EventObserver.js';
import { IdGenerator } from './utils/Utils.js';

// Initialize the application
const app = new Application();
const library = app.start();

console.log('=== Smart Library Management System Demo ===\n');

// Add books
console.log('Adding books...');
const book1 = library.addBook(
  'Clean Code',
  'Robert C. Martin',
  '9780132350884',
  3
);
const book2 = library.addBook(
  'The Pragmatic Programmer',
  'David Thomas',
  '9780135957059',
  2
);
const book3 = library.addBook(
  'Design Patterns',
  'Gang of Four',
  '9780201633610',
  1
);
console.log(`Added ${library.getAllBooks().length} books\n`);

// Register users
console.log('Registering users...');
const user1 = library.registerUser('Alice Johnson', 'alice@example.com', 'STANDARD');
const user2 = library.registerUser('Bob Smith', 'bob@example.com', 'BASIC');
const user3 = library.registerUser('Charlie Brown', 'charlie@example.com', 'PREMIUM');
console.log(`Registered ${library.getAllUsers().length} users\n`);

// Setup notification system with observers
console.log('Setting up notification system...');
library.setNotificationStrategy(new EmailNotification());

const overdueObserver = new OverdueObserver(library.notificationContext);
const returnObserver = new BookReturnObserver(library.notificationContext);
const borrowObserver = new BorrowConfirmationObserver(library.notificationContext);

library.addObserver(overdueObserver);
library.addObserver(returnObserver);
library.addObserver(borrowObserver);
console.log('Observers registered\n');

// Borrow books
console.log('=== Borrowing Books ===');
try {
  const loan1 = library.borrowBook(user1.id, book1.id);
  console.log(`✓ ${user1.name} borrowed "${book1.title}"\n`);

  const loan2 = library.borrowBook(user2.id, book2.id);
  console.log(`✓ ${user2.name} borrowed "${book2.title}"\n`);

  const loan3 = library.borrowBook(user3.id, book3.id);
  console.log(`✓ ${user3.name} borrowed "${book3.title}"\n`);
} catch (error) {
  console.error(`✗ Error: ${error.message}\n`);
}

// Display borrowed books
console.log('=== User Borrowed Books ===');
console.log(`${user1.name}:`, library.getUserBorrowedBooks(user1.id));
console.log(`${user2.name}:`, library.getUserBorrowedBooks(user2.id));
console.log();

// Search functionality
console.log('=== Search Functionality ===');
const searchResults = library.searchBooks('clean');
console.log(`Search results for "clean":`, searchResults.map(b => b.title));
console.log();

// Available books
console.log('=== Available Books ===');
const available = library.getAvailableBooks();
console.log(`Available books: ${available.length}`);
available.forEach(book => {
  console.log(`- ${book.title} (${book.availableQuantity}/${book.quantity})`);
});
console.log();

// Return a book
console.log('=== Returning Books ===');
const loans = library.getUserBorrowedBooks(user1.id);
if (loans.length > 0) {
  const loanId = loans[0].loanId;
  library.returnBook(loanId);
  console.log(`✓ ${user1.name} returned the book\n`);
}

// Library statistics
console.log('=== Library Statistics ===');
const stats = library.getLibraryStats();
console.log(`Total Books: ${stats.totalBooks}`);
console.log(`Total Users: ${stats.totalUsers}`);
console.log(`Active Loans: ${stats.activeLoans}`);
console.log(`Overdue Loans: ${stats.overdueLoans}`);
console.log(`Total Fines Owed: $${stats.totalFinesOwed}\n`);

// Display notification history
console.log('=== Notification History ===');
const notifications = library.getNotificationHistory();
console.log(`Total Notifications Sent: ${notifications.length}`);
notifications.forEach((notification, index) => {
  console.log(`${index + 1}. [${notification.type}] ${notification.message}`);
});

console.log('\n=== Demo Complete ===');
