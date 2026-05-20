# Smart Library Management System - Architecture

## Overview
A modular, ES6-module based Library Management System demonstrating core OOP and design patterns in Node.js.

## Architecture & Design Patterns

### 1. **Facade Pattern** (`LibraryFacade.js`)
- **Purpose**: Provides a simplified interface to the complex library system
- **Benefits**: Hides complexity of repositories, services, and observers
- **Usage**: Single entry point for all library operations
- **Example**: `library.borrowBook()` instead of managing repositories and events separately

### 2. **Factory Pattern** (`factories/Factory.js`)
- **Purpose**: Creates objects with consistent initialization
- **Classes**: `BookFactory`, `UserFactory`, `LoanFactory`
- **Benefits**: Centralizes object creation logic, easier to modify initialization
- **Usage**: `BookFactory.create()`, `UserFactory.createFromJson()`

### 3. **Strategy Pattern** (`notifications/NotificationStrategy.js`)
- **Purpose**: Encapsulates different notification algorithms
- **Strategies**: 
  - `EmailNotification` - sends email
  - `SMSNotification` - sends SMS
  - `InAppNotification` - in-app alerts
- **Benefits**: Easy to add new notification types without modifying core code
- **Context**: `NotificationContext` manages and switches strategies

### 4. **Observer Pattern** (`observers/EventObserver.js`)
- **Purpose**: Notifies multiple observers about library events
- **Observers**:
  - `OverdueObserver` - handles overdue notifications
  - `BookReturnObserver` - confirms returns
  - `BorrowConfirmationObserver` - confirms borrows
- **Benefits**: Decouples event producers from event handlers
- **Subject**: `EventNotifier` manages observers and triggers notifications

### 5. **Repository Pattern** (`repositories/Repository.js`)
- **Purpose**: Abstracts data access logic
- **Repositories**: 
  - `BookRepository` - manages books
  - `UserRepository` - manages users
  - `LoanRepository` - manages loans
- **Benefits**: Data source independence, easier testing with mocks
- **Methods**: save(), findById(), findAll(), delete(), exists()

### 6. **Dependency Injection** (`services/LibraryService.js`)
- **Purpose**: Injects dependencies into services
- **Benefits**: Loose coupling, easier testing, flexibility in implementations
- **Example**: `new LibraryService(bookRepo, userRepo, loanRepo, eventNotifier)`

## Project Structure

```
src/
├── core/
│   ├── Application.js          # Entry point, initializes system
│   ├── LibraryFacade.js        # Facade pattern - simplified API
│   ├── entities/
│   │   ├── Book.js             # Book entity
│   │   ├── User.js             # User entity
│   │   └── Loan.js             # Loan transaction entity
│   ├── repositories/
│   │   └── Repository.js       # Repository pattern classes
│   ├── services/
│   │   └── LibraryService.js   # Core business logic
│   ├── factories/
│   │   └── Factory.js          # Factory pattern classes
│   ├── notifications/
│   │   └── NotificationStrategy.js  # Strategy pattern
│   └── observers/
│       └── EventObserver.js    # Observer pattern
├── utils/
│   └── Utils.js                # Utility classes (validation, dates, IDs)
├── demo.js                     # Demo application
└── index.js                    # Module exports
```

## Key Components

### Core Entities

**Book**
- Properties: id, title, author, isbn, quantity, availableQuantity
- Methods: isAvailable(), decreaseAvailability(), increaseAvailability()

**User**
- Properties: id, name, email, membershipType, borrowedBooks
- Methods: canBorrow(), getCurrentBorrowCount(), getMembershipLimit()
- Membership types: BASIC (3 books), STANDARD (5 books), PREMIUM (10 books)

**Loan**
- Properties: id, userId, bookId, borrowDate, dueDate, returnDate, fine
- Methods: isReturned(), isOverdue(), calculateFine(), returnBook()

### Services

**LibraryService** - Core business logic
- Book operations: addBook(), removeBook(), getBook()
- User operations: addUser(), getUser()
- Loan operations: borrowBook(), returnBook(), checkOverdueLoans()
- All operations trigger appropriate observer notifications

## Design Principles Applied

### 1. **Single Responsibility**
- Each class has one reason to change
- `Book` manages book state
- `BookRepository` manages data access
- `LibraryService` manages business logic

### 2. **Open/Closed Principle**
- Open for extension (add new notification strategies, observers)
- Closed for modification (don't change existing strategies)
- New `NotificationStrategy` subclasses can be added without changing `NotificationContext`

### 3. **Liskov Substitution**
- `BookRepository`, `UserRepository`, `LoanRepository` extend base `Repository`
- All repositories can be used interchangeably
- `EmailNotification`, `SMSNotification` extend `NotificationStrategy`

### 4. **Interface Segregation**
- Abstract base classes define minimal required interface
- `NotificationStrategy` - only requires `send()` method
- `Observer` - only requires `update()` method

### 5. **Dependency Inversion**
- `LibraryService` depends on abstractions (repositories, eventNotifier)
- High-level modules don't depend on low-level modules
- Both depend on abstractions

## ES Modules Benefits

- **Explicit Dependencies**: All imports/exports are clear
- **Tree-Shaking**: Only used code is bundled
- **Circular Dependency Prevention**: Module system prevents circular imports
- **Better IDE Support**: Full type inference and autocomplete
- **Standard JavaScript**: Native ES6 module support in Node.js v12+

## Usage Example

```javascript
import { Application } from './src/core/Application.js';
import { EmailNotification } from './src/core/notifications/NotificationStrategy.js';
import { OverdueObserver } from './src/core/observers/EventObserver.js';

// Initialize application
const app = new Application();
const library = app.start();

// Add a book
const book = library.addBook('Clean Code', 'Robert Martin', '9780132350884', 3);

// Register a user
const user = library.registerUser('John Doe', 'john@example.com', 'STANDARD');

// Setup notifications
library.setNotificationStrategy(new EmailNotification());
library.addObserver(new OverdueObserver(library.notificationContext));

// Borrow a book
const loan = library.borrowBook(user.id, book.id);

// Return the book
library.returnBook(loan.id);

// Get library statistics
const stats = library.getLibraryStats();
console.log(stats);
```

## Testing Considerations

The architecture supports easy testing through:

1. **Dependency Injection**: Mock repositories can be injected
2. **Repository Pattern**: Easy to mock data access
3. **Observer Pattern**: Easy to spy on notifications
4. **Strategy Pattern**: Easy to test different notification strategies

Example:
```javascript
// Mock repository
const mockBookRepo = new BookRepository();
const mockUserRepo = new UserRepository();
const mockLoanRepo = new LoanRepository();

// Create service with mocks
const service = new LibraryService(
  mockBookRepo,
  mockUserRepo,
  mockLoanRepo,
  new EventNotifier()
);

// Test operations
const book = service.addBook('Test', 'Author', '123', 1);
expect(mockBookRepo.count()).toBe(1);
```

## Extensibility Examples

### Adding a New Notification Strategy
```javascript
export class WhatsAppNotification extends NotificationStrategy {
  send(user, message) {
    // WhatsApp implementation
  }
}

library.setNotificationStrategy(new WhatsAppNotification());
```

### Adding a New Observer
```javascript
export class AuditLogObserver extends Observer {
  update(event) {
    // Log all events to audit system
  }
}

library.addObserver(new AuditLogObserver());
```

### Adding a New Repository Method
```javascript
export class BookRepository extends Repository {
  findByAuthor(author) {
    return this.findAll().filter(book => book.author === author);
  }
}
```

## Running the System

```bash
# Install dependencies
npm install

# Run demo
npm start

# Run tests (when test files are added)
npm test
```

## Summary

This design demonstrates:
- ✅ ES Modules for modularity
- ✅ Factory Pattern for object creation
- ✅ Strategy Pattern for flexible algorithms
- ✅ Observer Pattern for event handling
- ✅ Repository Pattern for data access
- ✅ Facade Pattern for simplified API
- ✅ Dependency Injection for testability
- ✅ Clear separation of concerns
- ✅ SOLID principles adherence
