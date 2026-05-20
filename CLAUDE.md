# Smart Library Management System

## Project Overview
A modular, ES6-module based Library Management System demonstrating core OOP principles and design patterns in Node.js.

## Technology Stack
- **Language**: JavaScript (ES6 Modules)
- **Runtime**: Node.js v12+
- **Pattern**: Event-driven with Observers
- **Architecture**: Domain-driven with clear separation of concerns

## Key Design Patterns Implemented
1. **Facade Pattern** - LibraryFacade provides simplified API
2. **Factory Pattern** - BookFactory, UserFactory, LoanFactory
3. **Strategy Pattern** - Notification strategies (Email, SMS, InApp)
4. **Observer Pattern** - Event-driven notifications (Overdue, Return, Borrow)
5. **Repository Pattern** - Data access abstraction
6. **Dependency Injection** - LibraryService receives all dependencies

## Project Structure
```
src/
├── core/
│   ├── Application.js          # Entry point
│   ├── LibraryFacade.js        # Main API (Facade pattern)
│   ├── entities/               # Domain models (Book, User, Loan)
│   ├── repositories/           # Data access (Repository pattern)
│   ├── services/               # Business logic (LibraryService with DI)
│   ├── factories/              # Object creation (Factory pattern)
│   ├── notifications/          # Notification strategies
│   └── observers/              # Event observers (Observer pattern)
├── utils/
│   └── Utils.js                # Utilities (validation, dates, IDs)
├── demo.js                     # Demo application
└── index.js                    # Main exports

docs/
├── ARCHITECTURE.md             # Detailed architecture
└── MODULE_DOCUMENTATION.md     # Module-by-module reference

examples/
└── usage-example.js            # Usage examples
```

## Core Entities
- **Book**: Represents physical books with availability tracking
- **User**: Library members with membership tiers (BASIC/STANDARD/PREMIUM)
- **Loan**: Book transaction tracking with fine calculation

## Main API (LibraryFacade)
### Books
- `addBook(title, author, isbn, quantity)` - Add book to library
- `removeBook(bookId)` - Remove book
- `getAvailableBooks()` - Get available books
- `searchBooks(query)` - Search by title/author/ISBN

### Users
- `registerUser(name, email, membershipType)` - Register member
- `getUser(userId)` - Retrieve user

### Loans
- `borrowBook(userId, bookId)` - Borrow book (triggers notification)
- `returnBook(loanId)` - Return book
- `getUserBorrowedBooks(userId)` - Get user's loans

### Management
- `setNotificationStrategy(strategy)` - Switch notification type
- `addObserver(observer)` - Add event listener
- `checkOverdueLoans()` - Check for overdue books
- `getLibraryStats()` - Get statistics

## Running the Project
```bash
npm install      # Install dependencies
npm start        # Run demo
npm test         # Run tests (when available)
```

## Key Features
✅ **Modularity**: Clear separation into domain, service, and utility layers
✅ **Reusability**: Interface-like abstractions for easy extension
✅ **Testability**: Dependency injection enables mocking
✅ **Extensibility**: New strategies, observers, and repositories can be added
✅ **Type Safety**: Factory pattern ensures proper object initialization
✅ **Event-Driven**: Observer pattern decouples components

## Extension Points
- **Add Notification Type**: Create new `NotificationStrategy` subclass
- **Add Event Listener**: Create new `Observer` subclass
- **Custom Queries**: Add methods to repositories
- **Business Rules**: Extend services or entities

## Documentation
- `docs/ARCHITECTURE.md` - Design patterns and architecture overview
- `docs/MODULE_DOCUMENTATION.md` - Detailed module reference
- `examples/usage-example.js` - Usage examples

## Notes
- System uses in-memory repositories (can be replaced with database)
- Fine calculation is $5/day by default
- ISBN validation supports 10 and 13 digit formats
- All notifications are logged to console in demo
