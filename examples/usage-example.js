// Example usage demonstrating all major features
import {
  Application,
  EmailNotification,
  SMSNotification,
  OverdueObserver,
  BookReturnObserver,
  BorrowConfirmationObserver
} from './index.js';

// ============================================
// 1. Initialize Application
// ============================================
console.log('=== Example 1: Initializing Application ===\n');
const app = new Application();
const library = app.start();

// ============================================
// 2. Library Management (Admin Operations)
// ============================================
console.log('=== Example 2: Library Management ===\n');

// Add books to library
const cleanCode = library.addBook(
  'Clean Code: A Handbook of Agile Software Craftsmanship',
  'Robert C. Martin',
  '9780132350884',
  5
);
console.log(`Added: "${cleanCode.title}" (${cleanCode.quantity} copies)\n`);

const designPatterns = library.addBook(
  'Design Patterns: Elements of Reusable Object-Oriented Software',
  'Gang of Four',
  '9780201633610',
  3
);
console.log(`Added: "${designPatterns.title}" (${designPatterns.quantity} copies)\n`);

// ============================================
// 3. User Management (Librarian Operations)
// ============================================
console.log('=== Example 3: User Management ===\n');

const user1 = library.registerUser('Alice Johnson', 'alice@example.com', 'PREMIUM');
const user2 = library.registerUser('Bob Smith', 'bob@example.com', 'STANDARD');
const user3 = library.registerUser('Charlie Brown', 'charlie@example.com', 'BASIC');

console.log(`Registered: ${user1.name} (${user1.membershipType} - max ${user1.getMembershipLimit()} books)`);
console.log(`Registered: ${user2.name} (${user2.membershipType} - max ${user2.getMembershipLimit()} books)`);
console.log(`Registered: ${user3.name} (${user3.membershipType} - max ${user3.getMembershipLimit()} books)\n`);

// ============================================
// 4. Strategy Pattern: Notification Management
// ============================================
console.log('=== Example 4: Strategy Pattern - Notifications ===\n');

// Start with email notifications
library.setNotificationStrategy(new EmailNotification());
console.log('Set notification strategy: EmailNotification\n');

// Can switch to SMS
library.setNotificationStrategy(new SMSNotification());
console.log('Switched notification strategy: SMSNotification\n');

// Switch back to email
library.setNotificationStrategy(new EmailNotification());

// ============================================
// 5. Observer Pattern: Event System
// ============================================
console.log('=== Example 5: Observer Pattern - Event Handling ===\n');

const overdueObserver = new OverdueObserver(library.notificationContext);
const returnObserver = new BookReturnObserver(library.notificationContext);
const borrowObserver = new BorrowConfirmationObserver(library.notificationContext);

library.addObserver(overdueObserver);
library.addObserver(returnObserver);
library.addObserver(borrowObserver);

console.log('Registered 3 observers for: Overdue, Return, Borrow events\n');

// ============================================
// 6. Book Borrowing Operations
// ============================================
console.log('=== Example 6: Book Borrowing ===\n');

try {
  const loan1 = library.borrowBook(user1.id, cleanCode.id);
  console.log(`✓ ${user1.name} borrowed "${cleanCode.title}"`);
  console.log(`  Due date: ${loan1.dueDate.toLocaleDateString()}\n`);

  const loan2 = library.borrowBook(user2.id, designPatterns.id);
  console.log(`✓ ${user2.name} borrowed "${designPatterns.title}"`);
  console.log(`  Due date: ${loan2.dueDate.toLocaleDateString()}\n`);

  const loan3 = library.borrowBook(user1.id, designPatterns.id);
  console.log(`✓ ${user1.name} borrowed "${designPatterns.title}"`);
  console.log(`  Due date: ${loan3.dueDate.toLocaleDateString()}\n`);
} catch (error) {
  console.error(`✗ Error: ${error.message}\n`);
}

// ============================================
// 7. View User's Borrowed Books
// ============================================
console.log('=== Example 7: View Borrowed Books ===\n');

const alice_books = library.getUserBorrowedBooks(user1.id);
console.log(`${user1.name}'s borrowed books:`);
alice_books.forEach(book => {
  console.log(`- "${book.bookTitle}" (Due: ${book.dueDate.toLocaleDateString()}, Days remaining: ${book.daysRemaining})`);
});
console.log();

// ============================================
// 8. Search Functionality
// ============================================
console.log('=== Example 8: Search Books ===\n');

const searchResults = library.searchBooks('design');
console.log(`Search results for "design":`);
searchResults.forEach(book => {
  console.log(`- "${book.title}" by ${book.author} (Available: ${book.availableQuantity}/${book.quantity})`);
});
console.log();

// ============================================
// 9. Available Books
// ============================================
console.log('=== Example 9: Available Books ===\n');

const available = library.getAvailableBooks();
console.log(`Available books in library: ${available.length}`);
available.forEach(book => {
  console.log(`- "${book.title}" (${book.availableQuantity}/${book.quantity})`);
});
console.log();

// ============================================
// 10. Book Return Operations
// ============================================
console.log('=== Example 10: Book Return ===\n');

if (alice_books.length > 0) {
  const loanId = alice_books[0].loanId;
  const returnedLoan = library.returnBook(loanId);
  console.log(`✓ ${user1.name} returned "${alice_books[0].bookTitle}"`);
  console.log(`  Fine: $${returnedLoan.fine}\n`);
}

// ============================================
// 11. Library Statistics
// ============================================
console.log('=== Example 11: Library Statistics ===\n');

const stats = library.getLibraryStats();
console.log('Library Statistics:');
console.log(`- Total Books: ${stats.totalBooks}`);
console.log(`- Total Users: ${stats.totalUsers}`);
console.log(`- Active Loans: ${stats.activeLoans}`);
console.log(`- Overdue Loans: ${stats.overdueLoans}`);
console.log(`- Total Fines Owed: $${stats.totalFinesOwed}\n`);

// ============================================
// 12. Notification History
// ============================================
console.log('=== Example 12: Notification History ===\n');

const notifications = library.getNotificationHistory();
console.log(`Total notifications sent: ${notifications.length}`);
notifications.slice(0, 5).forEach((notif, i) => {
  console.log(`${i + 1}. [${notif.type}] ${notif.message}`);
});
if (notifications.length > 5) {
  console.log(`... and ${notifications.length - 5} more`);
}
console.log();

// ============================================
// 13. Dependency Injection Benefits
// ============================================
console.log('=== Example 13: Dependency Injection ===\n');
console.log('Key benefits demonstrated:');
console.log('✓ LibraryService receives repositories as dependencies');
console.log('✓ Easy to mock repositories for testing');
console.log('✓ Repositories can be swapped (in-memory, database, etc.)');
console.log('✓ EventNotifier is injected separately for event handling');
console.log('✓ NotificationContext can use any strategy\n');

console.log('=== Demo Complete ===\n');
