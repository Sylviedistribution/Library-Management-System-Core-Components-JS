// Main entry point - re-exports all public classes
export { Application } from './core/Application.js';
export { LibraryFacade } from './core/LibraryFacade.js';
export { LibraryService } from './core/services/LibraryService.js';

// Entities
export { Book } from './core/entities/Book.js';
export { User } from './core/entities/User.js';
export { Loan } from './core/entities/Loan.js';

// Repositories
export {
  Repository,
  BookRepository,
  UserRepository,
  LoanRepository
} from './core/repositories/Repository.js';

// Factories
export { BookFactory, UserFactory, LoanFactory } from './core/factories/Factory.js';

// Notification Strategies
export {
  NotificationStrategy,
  EmailNotification,
  SMSNotification,
  InAppNotification,
  NotificationContext
} from './core/notifications/NotificationStrategy.js';

// Observers
export {
  Observer,
  OverdueObserver,
  BookReturnObserver,
  BorrowConfirmationObserver,
  EventNotifier
} from './core/observers/EventObserver.js';

// Utilities
export { IdGenerator, DateUtil, ValidationUtil } from './utils/Utils.js';
