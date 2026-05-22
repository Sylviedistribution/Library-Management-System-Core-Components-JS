// Observer base
export class Observer {
  update(event) { throw new Error('update() must be implemented'); }
}

// EventNotifier forwards events to a NotificationContext using simple templates
export class EventNotifier extends Observer {
  constructor(notificationContext) {
    super();
    this.notificationContext = notificationContext;
  }

  update(event) {
    if (!event || !event.type) return;
    switch (event.type) {
      case 'BOOK_ADDED':
        this.notificationContext.send({ name: 'Librarian' }, `Book added: ${event.book.title}`);
        break;
      case 'MEMBER_REGISTERED':
        this.notificationContext.send(event.member, `Bienvenue ${event.member.name} !`);
        break;
      case 'BOOK_BORROWED':
        this.notificationContext.send(event.member, `Vous avez emprunté une copie, dû le ${event.loan.dueDate}`);
        break;
      case 'BOOK_RETURNED':
        this.notificationContext.send({ name: 'Librarian' }, `Loan returned: ${event.loan.loanId}`);
        break;
      default:
        this.notificationContext.send({ name: 'Librarian' }, `Event: ${event.type}`);
    }
  }
}
