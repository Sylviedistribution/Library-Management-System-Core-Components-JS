// Observer Pattern - for event-driven notifications
export class Observer {
  update(event) {
    throw new Error('update() must be implemented');
  }
}

// Concrete observer for overdue loans
export class OverdueObserver extends Observer {
  constructor(notificationContext) {
    super();
    this.notificationContext = notificationContext;
  }

  update(event) {
    if (event.type === 'LOAN_OVERDUE') {
      const { user, loan } = event.data;
      const fine = loan.calculateFine();
      const message = `Your loan for "${event.data.bookTitle}" is overdue. Fine: $${fine}`;
      this.notificationContext.notify(user, message);
    }
  }
}

// Concrete observer for book returns
export class BookReturnObserver extends Observer {
  constructor(notificationContext) {
    super();
    this.notificationContext = notificationContext;
  }

  update(event) {
    if (event.type === 'BOOK_RETURNED') {
      const { user, bookTitle } = event.data;
      const message = `Thank you for returning "${bookTitle}"`;
      this.notificationContext.notify(user, message);
    }
  }
}

// Concrete observer for borrow confirmation
export class BorrowConfirmationObserver extends Observer {
  constructor(notificationContext) {
    super();
    this.notificationContext = notificationContext;
  }

  update(event) {
    if (event.type === 'BOOK_BORROWED') {
      const { user, bookTitle, dueDate } = event.data;
      const message = `You borrowed "${bookTitle}". Due date: ${dueDate.toLocaleDateString()}`;
      this.notificationContext.notify(user, message);
    }
  }
}

// Subject - manages observers and notifies them
export class EventNotifier {
  constructor() {
    this.observers = [];
  }

  addObserver(observer) {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
    }
  }

  removeObserver(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  notifyObservers(event) {
    this.observers.forEach(observer => observer.update(event));
  }
}
