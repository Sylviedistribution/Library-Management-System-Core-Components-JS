import { LibraryFacade } from './core/LibraryFacade.js';

console.log('=== Smart Library Management System ===\n');

const facade = new LibraryFacade();

// Add books
console.log('📚 Adding books to library...');
const book1 = facade.addBook('Clean Code', 'Robert Martin', '9780132350884', 'Programming', 'Prentice Hall', 2);
const book2 = facade.addBook('Design Patterns', 'Gang of Four', '9780201633610', 'Programming', 'Addison-Wesley', 1);
console.log(`✓ Added: "${book1.title}" and "${book2.title}"\n`);

// Register members
console.log('👥 Registering library members...');
const member1 = facade.registerUser('Alice Johnson', 'alice@example.com', 'STANDARD', '555-1001');
const member2 = facade.registerUser('Bob Smith', 'bob@example.com', 'PREMIUM', '555-1002');
console.log(`✓ Registered: ${member1.name} and ${member2.name}\n`);

// Display available books
console.log('📖 Available books:');
facade.getAvailableBooks().forEach(book => {
  console.log(`  - ${book.title} by ${book.author} (${book.availableCopies} copies)`);
});
console.log();

// Borrow books
console.log('📤 Borrowing books...');
const loan1 = facade.borrowBook(member1.userId, book1.bookId);
console.log(`✓ ${member1.name} borrowed "${book1.title}" - Due: ${loan1.dueDate.toDateString()}`);

const loan2 = facade.borrowBook(member2.userId, book2.bookId);
console.log(`✓ ${member2.name} borrowed "${book2.title}" - Due: ${loan2.dueDate.toDateString()}\n`);

// Show user's borrowed books
console.log(`📑 ${member1.name}'s borrowed books:`);
const borrowed = facade.getUserBorrowedBooks(member1.userId);
borrowed.forEach(loan => {
  console.log(`  - Copy ID: ${loan.copyId}, Due: ${loan.dueDate.toDateString()}`);
});
console.log();

// Check library stats
console.log('📊 Library Statistics:');
const stats = facade.getLibraryStats();
Object.entries(stats).forEach(([key, value]) => {
  console.log(`  ${key}: ${value}`);
});
console.log();

// Return book
console.log('📥 Returning books...');
const returned = facade.returnBook(loan1.loanId);
console.log(`✓ Returned copy ${returned.copyId} (Fine if overdue: $${returned.calculateFine()})\n`);

// Final stats
console.log('📊 Final Statistics:');
const finalStats = facade.getLibraryStats();
Object.entries(finalStats).forEach(([key, value]) => {
  console.log(`  ${key}: ${value}`);
});

console.log('\n✨ Demo completed successfully!');
