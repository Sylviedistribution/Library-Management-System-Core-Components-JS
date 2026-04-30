class NotificationService {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((item) => item !== observer);
  }

  notify(event, payload) {
    this.observers.forEach((observer) => observer.update(event, payload));
  }
}

module.exports = NotificationService;
