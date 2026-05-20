# Module Documentation

## Core Modules Overview

This document provides detailed information about each module in the Library Management System.

---

## 1. Application (`src/core/Application.js`)

**Purpose**: Main entry point for the application

**Key Classes**:
- `Application` - Initializes the system and provides access to the library

**Usage**:
```javascript
import { Application } from './src/core/Application.js';

const app = new Application();
const library = app.start();
```

**Responsibilities**:
- Initialize EventEmitter for event handling
- Create LibraryFacade instance
- Provide access to library and event system

---

## 2. Entities

### Book (`src/core/entities/Book.js`)
**Represents a physical book in the library**

**Key Properties**:
- `id` - Unique identifier
- `title` - Book title
- `author` - Author name
- `isbn` - ISBN number
- `quantity` - Total copies
- `availableQuantity` - Available copies

**Key Methods**:
```javascript
book.isAvailable()              // Check if book available
book.decreaseAvailability()     // Reduce available count
book.increaseAvailability()     // Increase available count
```

---

### User (`src/core/entities/User.js`)
**Represents a library member**

**Key Properties**:
- `id` - Unique identifier
- `name` - Member name
- `email` - Email address
- `membershipType` - BASIC, STANDARD, or PREMIUM
- `borrowedBooks` - Array of active loans

**Key Methods**:
```javascript
user.canBorrow()                // Check if can borrow more
user.getCurrentBorrowCount()    // Get active loan count
user.getMembershipLimit()       // Get max borrowable books (BASIC=3, STANDARD=5, PREMIUM=10)
user.addBorrowedBook(loan)      // Add loan to user
user.removeBorrowedBook(loanId) // Remove returned loan
```

---

### Loan (`src/core/entities/Loan.js`)
**Represents a book transaction**

**Key Properties**:
- `id` - Unique identifier
- `userId` - User ID
- `bookId` - Book ID
- `borrowDate` - Date borrowed
- `dueDate` - Date due
- `returnDate` - Date returned (null if not returned)
- `fine` - Late fees owed

**Key Methods**:
```javascript
loan.isReturned()           // Check if book returned
loan.isOverdue()            // Check if overdue
loan.calculateFine()        // Calculate fees
loan.getDaysRemaining()     // Days until due
loan.returnBook(date)       // Mark as returned
```

---

## 3. Repositories

### Repository Base Class (`src/core/repositories/Repository.js`)

**Abstract base class for all repositories**

**Key Methods**:
```javascript
save(item)           // Save or update item
findById(id)         // Get item by ID
findAll()            // Get all items
delete(id)           // Delete item
exists(id)           // Check if exists
count()              // Get count
```

### BookRepository
**Specialized for book data access**

```javascript
findByIsbn(isbn)     // Find book by ISBN
findAvailable()      // Get available books
```

### UserRepository
**Specialized for user data access**

```javascript
findByEmail(email)   // Find user by email
```

### LoanRepository
**Specialized for loan data access**

```javascript
findByUserId(userId)     // Find user's loans
findByBookId(bookId)     // Find book's loans
findActiveLoans()        // Get non-returned loans
findOverdueLoans()       // Get overdue loans
```

---

## 4. Factories

### Factory Pattern (`src/core/factories/Factory.js`)

**Purpose**: Encapsulates object creation logic

### BookFactory
```javascript
BookFactory.create(id, title, author, isbn, quantity)
BookFactory.createFromJson(data)
```

### UserFactory
```javascript
UserFactory.create(id, name, email, membershipType)
UserFactory.createFromJson(data)
```

### LoanFactory
```javascript
LoanFactory.create(userId, bookId, borrowDate, daysToKeep)
LoanFactory.createFromJson(data)
```

---

## 5. Notification Strategies

### Strategy Pattern (`src/core/notifications/NotificationStrategy.js`)

**Purpose**: Different ways to notify users

### Base Class
```javascript
class NotificationStrategy {
  send(user, message)  // Must implement
}
```

### Concrete Strategies

**EmailNotification**
```javascript
const strategy = new EmailNotification();
strategy.send(user, "Your book is due tomorrow");
// Output: [EMAIL] Sending to user@email.com: Your book is due tomorrow
```

**SMSNotification**
```javascript
const strategy = new SMSNotification();
strategy.send(user, "Your book is due tomorrow");
// Output: [SMS] Sending to John Doe: Your book is due tomorrow
```

**InAppNotification**
```javascript
const strategy = new InAppNotification();
strategy.send(user, "Your book is due tomorrow");
// Output: [IN-APP] Notification for user123: Your book is due tomorrow
```

### NotificationContext
```javascript
const context = new NotificationContext(new EmailNotification());
context.notify(user, "Message");
context.setStrategy(new SMSNotification());  // Switch strategies
context.getHistory();                         // Get all notifications
```

---

## 6. Observers

### Observer Pattern (`src/core/observers/EventObserver.js`)

**Purpose**: React to library events

### Base Class
```javascript
class Observer {
  update(event)  // Must implement
}
```

### Concrete Observers

**OverdueObserver**
- Triggers when: `event.type === 'LOAN_OVERDUE'`
- Action: Notifies user about overdue book and fine

**BookReturnObserver**
- Triggers when: `event.type === 'BOOK_RETURNED'`
- Action: Confirms successful return

**BorrowConfirmationObserver**
- Triggers when: `event.type === 'BOOK_BORROWED'`
- Action: Confirms borrow and shows due date

### EventNotifier (Subject)
```javascript
notifier.addObserver(observer)      // Register observer
notifier.removeObserver(observer)   // Unregister observer
notifier.notifyObservers(event)     // Trigger notifications
```

**Event Structure**:
```javascript
{
  type: 'BOOK_BORROWED',
  data: {
    user: userObject,
    bookTitle: "Clean Code",
    dueDate: dateObject
  }
}
```

---

## 7. Services

### LibraryService (`src/core/services/LibraryService.js`)

**Core business logic with dependency injection**

**Constructor**:
```javascript
new LibraryService(bookRepository, userRepository, loanRepository, eventNotifier)
```

**Book Operations**:
```javascript
service.addBook(title, author, isbn, quantity)
service.removeBook(bookId)
service.getBook(bookId)
service.getAllBooks()
```

**User Operations**:
```javascript
service.addUser(name, email, membershipType)
service.getUser(userId)
service.getAllUsers()
```

**Loan Operations**:
```javascript
service.borrowBook(userId, bookId)    // Borrow with validation
service.returnBook(loanId)             // Return and calculate fees
service.getUserLoans(userId)           // Get user's loans
service.getActiveLoans()               // Get all active loans
service.getOverdueLoans()              // Get all overdue loans
service.checkOverdueLoans()            // Trigger overdue notifications
```

**Features**:
- Validation before operations
- Automatic event triggering
- Membership limit enforcement
- Automatic fine calculation

---

## 8. Facade

### LibraryFacade (`src/core/LibraryFacade.js`)

**Simplified public API combining all subsystems**

**Book Operations**:
```javascript
library.addBook(title, author, isbn, quantity)
library.removeBook(bookId)
library.getBook(bookId)
library.getAllBooks()
library.searchBooks(query)           // Search by title/author/ISBN
library.getAvailableBooks()
```

**User Operations**:
```javascript
library.registerUser(name, email, membershipType)
library.getUser(userId)
library.getAllUsers()
```

**Loan Operations**:
```javascript
library.borrowBook(userId, bookId)
library.returnBook(loanId)
library.getUserBorrowedBooks(userId) // Formatted loan data
library.checkOverdueLoans()
library.getOverdueLoans()             // Formatted overdue data
```

**Notification Management**:
```javascript
library.setNotificationStrategy(strategy)
library.addObserver(observer)
library.removeObserver(observer)
library.getNotificationHistory()
```

**Statistics**:
```javascript
library.getLibraryStats()
// Returns: {
//   totalBooks: 10,
//   totalUsers: 50,
//   activeLoans: 25,
//   overdueLoans: 2,
//   totalFinesOwed: 50.00
// }
```

---

## 9. Utilities

### Utils (`src/utils/Utils.js`)

**Helper classes for common operations**

### IdGenerator
```javascript
IdGenerator.generateId(prefix)      // Generate unique ID
IdGenerator.generateBookId()        // Generate book ID
IdGenerator.generateUserId()        // Generate user ID
IdGenerator.generateLoanId()        // Generate loan ID
```

### DateUtil
```javascript
DateUtil.addDays(date, days)                // Add days to date
DateUtil.getDaysDifference(date1, date2)   // Calculate difference
DateUtil.isToday(date)                      // Check if today
DateUtil.isSameDay(date1, date2)           // Check if same day
```

### ValidationUtil
```javascript
ValidationUtil.isValidEmail(email)          // Validate email
ValidationUtil.isValidISBN(isbn)            // Validate ISBN
ValidationUtil.isNonEmptyString(value)      // Check non-empty string
ValidationUtil.isPositiveInteger(value)     // Check positive integer
ValidationUtil.validateBookData(...)        // Validate book properties
ValidationUtil.validateUserData(...)        // Validate user properties
```

---

## 10. Index / Exports

### Index (`src/index.js`)

**Central export point for all public classes**

```javascript
// Import everything from one file
import {
  Application,
  Book,
  User,
  Loan,
  BookFactory,
  LibraryService,
  EmailNotification,
  OverdueObserver,
  IdGenerator,
  // ... etc
} from './src/index.js';
```

---

## Integration Examples

### Example 1: Adding and Borrowing a Book
```javascript
// Initialize
const app = new Application();
const library = app.start();

// Add book
const book = library.addBook('Clean Code', 'Robert Martin', '9780132350884', 5);

// Register user
const user = library.registerUser('John', 'john@example.com', 'STANDARD');

// Borrow book (triggers notification and events)
const loan = library.borrowBook(user.id, book.id);
```

### Example 2: Custom Notification Strategy
```javascript
import { NotificationStrategy } from './src/index.js';

class SlackNotification extends NotificationStrategy {
  send(user, message) {
    console.log(`[SLACK] Posting to #${user.name}: ${message}`);
    return { type: 'SLACK', recipient: user.name, message, status: 'sent' };
  }
}

library.setNotificationStrategy(new SlackNotification());
```

### Example 3: Custom Observer
```javascript
import { Observer } from './src/index.js';

class AuditObserver extends Observer {
  update(event) {
    console.log(`[AUDIT] ${event.type} at ${new Date()}`);
  }
}

library.addObserver(new AuditObserver());
```

---

## Design Pattern Quick Reference

| Pattern | File | Use Case |
|---------|------|----------|
| Facade | LibraryFacade.js | Simplify complex subsystems |
| Factory | Factory.js | Create objects with logic |
| Strategy | NotificationStrategy.js | Switchable algorithms |
| Observer | EventObserver.js | Event notification |
| Repository | Repository.js | Data access abstraction |
| Dependency Injection | LibraryService | Loose coupling |

---

## Testing Example

```javascript
import { LibraryService } from './src/index.js';
import { BookRepository, UserRepository, LoanRepository } from './src/index.js';
import { EventNotifier } from './src/index.js';

// Create test repositories (can be mocked)
const bookRepo = new BookRepository();
const userRepo = new UserRepository();
const loanRepo = new LoanRepository();
const notifier = new EventNotifier();

// Create service with test dependencies
const service = new LibraryService(bookRepo, userRepo, loanRepo, notifier);

// Test operations
const book = service.addBook('Test', 'Author', '1234567890', 1);
expect(bookRepo.count()).toBe(1);
```

