// Main entry point - re-exports public classes that exist in this project
export { LibraryFacade } from './core/LibraryFacade.js';

// Entities
export { Book } from './core/entities/Book.js';
export { User } from './core/entities/User.js';
export { Loan } from './core/entities/Loan.js';

// Repositories
export { Catalog } from './core/repositories/Catalog.js';
export { BookCopyRepository } from './core/repositories/BookCopyRepository.js';
export { MemberRepository } from './core/repositories/MemberRepository.js';
export { LoanRepository } from './core/repositories/LoanRepository.js';

// Factories
export { BookFactory, UserFactory, LoanFactory } from './core/factories/Factory.js';

// Notifications & Observers
export { NotificationContext, ConsoleNotification, EmailNotification, SMSNotification } from './core/notifications/NotificationStrategy.js';
export { Observer, EventNotifier } from './core/observers/EventObserver.js';

// Utilities
export { Utils } from './utils/Utils.js';
