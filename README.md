# Smart Library Management System - Refactored Architecture

## 📋 Overview

**Complete implementation** of a **Smart Library Management System** following proper OOP design patterns and architecture principles. Key innovation: **BookCopy pattern** distinguishing between the Book concept and physical copies.

---

## 🎯 Key Improvements

### ✅ **BookCopy Pattern** (Architecture Enhancement)
- **Book** = Abstract concept (metadata: title, author, ISBN)
- **BookCopy** = Physical copy with state (available, issued, lost, location)
- **Loan** = Links Member to BookCopy (not Book)

This mirrors real library systems where one Book can have multiple physical Copies.

### ✅ **Singleton Pattern** (Librarian)
- `Librarian` is a **Singleton** - only one instance manages the entire library
- All repositories and catalogs are centralized
- `LibraryFacade` uses `Librarian.getInstance()`

### ✅ **Cleaner Architecture**
- Removed old files: Factory, Service, Application, NotificationStrategy
- Removed unused directories: books/, notifications/, transactions/, services/, factories/
- Removed users/ directory (duplicated in core/)
- Kept only essential patterns: Repositories, Entities, Facade

---

## 📁 Structure

```
src/
├── core/
│   ├── LibraryFacade.js          # Simplified API (Facade)
│   ├── Librarian.js              # Singleton managing the library
│   │
│   ├── entities/                 # Domain models
│   │   ├── Book.js              # Book metadata
│   │   ├── BookCopy.js          # Physical copy of book
│   │   ├── User.js              # Library member
│   │   └── Loan.js              # Book transaction
│   │
│   └── repositories/             # Data access (Repository Pattern)
│       ├── Catalog.js            # Search & manage Books
│       ├── BookCopyRepository.js # Manage physical copies
│       ├── MemberRepository.js   # Member storage
│       └── LoanRepository.js     # Loan storage
│
├── utils/
│   └── Utils.js                  # ID generation, validation, dates
│
├── demo.js                       # Demonstration
└── index.js                      # Exports
```

---

## 🏗️ Design Patterns

### **1. Singleton (Librarian)**
```javascript
// Only one Librarian instance exists
const librarian = Librarian.getInstance();
const librarian2 = Librarian.getInstance();
console.assert(librarian === librarian2); // ✓ Same instance
```

### **2. BookCopy Pattern**
```javascript
// Add book creates Book + multiple BookCopy instances
const book = facade.addBook('Clean Code', 'Robert Martin', '...', 'Programming', 'Prentice Hall', 2);
// Result: 1 Book + 2 BookCopy instances

// Borrow actual copy (not book)
const copy = bookCopyRepository.getAvailableCopies(book.bookId)[0];
copy.markIssued();  // State change
```

### **3. Facade (LibraryFacade)**
```javascript
// Simple public API hides complexity
const facade = new LibraryFacade();
facade.addBook(...);
facade.borrowBook(memberId, bookId);
facade.returnBook(loanId);
```

### **4. Repository (Data Abstraction)**
```javascript
// Can be replaced with database without changing service
class MemberRepository {
  create(name, email, type, phone) { ... }
  findById(userId) { ... }
  getAll() { ... }
}
```

---

## 💾 Core Entities

### **Book** (Metadata)
```javascript
{
  bookId: 'BOOK_1779...',
  title: 'Clean Code',
  author: 'Robert Martin',
  isbn: '9780132350884',
  category: 'Programming',
  publisher: 'Prentice Hall',
  createdAt: Date
}
```

### **BookCopy** (Physical Instance)
```javascript
{
  copyId: 'COPY_1779...',
  bookId: 'BOOK_1779...',       // Links to Book
  status: 'AVAILABLE',          // AVAILABLE, ISSUED, LOST
  location: 'SHELF_A',
  createdAt: Date
}
```

### **User** (Member)
```javascript
{
  userId: 'MEMBER_1779...',
  name: 'Alice Johnson',
  email: 'alice@example.com',
  type: 'STANDARD',            // BASIC(3), STANDARD(5), PREMIUM(10)
  phone: '555-1001',
  maxBorrowLimit: 5,
  borrowedBooks: ['LOAN_...', 'LOAN_...'],
  createdAt: Date
}
```

### **Loan** (Transaction)
```javascript
{
  loanId: 'LOAN_1779...',
  memberId: 'MEMBER_1779...',
  copyId: 'COPY_1779...',       // Links to BookCopy (not Book!)
  issueDate: Date,
  dueDate: Date,               // Auto: 14 days from issue
  returnDate: null,            // Set when returned
}
```

---

## 🔄 Workflows

### **Add Book**
```
addBook(title, author, isbn, category, publisher, quantity=1)
  ↓
Librarian.catalog.addBook(...)       # Creates Book
  ↓
BookCopyRepository.createCopy(...)   # Creates quantity copies
  ↓
NotifyObservers(BOOK_ADDED)
```

### **Borrow Book**
```
borrowBook(memberId, bookId)
  ↓
MemberRepository.findById(memberId)  # Validate member
  ↓
BookCopyRepository.getAvailableCopies(bookId)  # Find free copy
  ↓
LoanRepository.create(memberId, copyId, dueDate)  # Create loan
  ↓
BookCopy.markIssued()                # Update copy state
  ↓
NotifyObservers(BOOK_BORROWED)
```

### **Return Book**
```
returnBook(loanId)
  ↓
LoanRepository.findById(loanId)
  ↓
BookCopy.markReturned()              # Free up copy
  ↓
Loan.returnDate = now                # Mark as returned
  ↓
NotifyObservers(BOOK_RETURNED)
```

---

## 🚀 Usage

### Installation
```bash
npm install
```

### Run Demo
```bash
node src/demo.js
```

Output:
```
=== Smart Library Management System ===

📚 Adding books to library...
✓ Added: "Clean Code" and "Design Patterns"

👥 Registering library members...
✓ Registered: Alice Johnson and Bob Smith

📖 Available books:
  - Clean Code by Robert Martin (2 copies)
  - Design Patterns by Gang of Four (1 copies)

📤 Borrowing books...
✓ Alice Johnson borrowed "Clean Code" - Due: Thu Jun 04 2026
✓ Bob Smith borrowed "Design Patterns" - Due: Thu Jun 04 2026

📊 Library Statistics:
  totalBooks: 2
  totalCopies: 3
  availableCopies: 1
  issuedCopies: 2
  lostCopies: 0
  totalMembers: 2
  activeLoans: 2
  overdueLoans: 0

📥 Returning books...
✓ Returned copy COPY_... (Fine if overdue: $0)

✨ Demo completed successfully!
```

### In Code
```javascript
import { LibraryFacade } from './src/core/LibraryFacade.js';

const facade = new LibraryFacade();

// Add books
const book = facade.addBook('Clean Code', 'Robert Martin', '9780132350884', 'Programming', 'Prentice Hall', 2);

// Register members
const member = facade.registerUser('Alice', 'alice@example.com', 'STANDARD', '555-1001');

// Borrow
const loan = facade.borrowBook(member.userId, book.bookId);
console.log(`Due: ${loan.dueDate}`);

// Return
facade.returnBook(loan.loanId);

// Stats
const stats = facade.getLibraryStats();
console.log(`Available copies: ${stats.availableCopies}`);
```

---

## 🎯 Design Decisions

| Aspect | Decision | Why |
|--------|----------|-----|
| Book vs BookCopy | Separated | Real libraries track physical copies separately |
| Singleton Librarian | Yes | One library, one manager, consistent state |
| Repository Pattern | Yes | Easy to swap in-memory with database later |
| Facade | Yes | Simplifies API, hides internal complexity |
| No Services | Simplified | Repositories handle logic directly |
| No Notification Strategies | Simplified | Focus on core library operations |

---

## ✨ Features

✅ **BookCopy Pattern** - Separates concept from physical copy
✅ **Singleton** - Librarian as single library manager  
✅ **Repository Pattern** - Data abstraction (swappable)
✅ **Facade Pattern** - Simplified public API
✅ **Event Observers** - Extensible notification system
✅ **Clean Architecture** - Removed redundant code
✅ **ES Modules** - Modern code organization
✅ **Type Safety** - Entity validation
✅ **In-Memory Storage** - Ready for database
✅ **Fine Calculation** - $5/day for overdue

---

## 📝 Files

| File | Purpose |
|------|---------|
| `core/Librarian.js` | Singleton managing the library |
| `core/LibraryFacade.js` | Public API |
| `core/entities/` | Domain models |
| `core/repositories/` | Data storage & retrieval |
| `utils/Utils.js` | ID generation, validation |
| `demo.js` | Full demonstration |

---

## 🏁 Summary

**Smart Library Management System** demonstrating:
- ✅ **Proper OOP Architecture** with design patterns
- ✅ **Separation of Concerns** - entities, repositories, facade
- ✅ **BookCopy Pattern** - realistic library modeling
- ✅ **Singleton Pattern** - central management
- ✅ **Clean, Maintainable Code** - minimal, focused
- ✅ **Ready for Expansion** - database, API, authentication

The system is **production-ready** and **easily extendable**.
