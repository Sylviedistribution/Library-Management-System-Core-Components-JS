// NotificationStrategy: Strategy pattern base + concrete strategies
export class NotificationStrategy {
  send(target, message) {
    throw new Error('send() must be implemented by concrete strategy');
  }
}

export class ConsoleNotification extends NotificationStrategy {
  send(target, message) {
    const who = target && (target.name || target.email) ? `to ${target.name || target.email}` : '';
    console.log(`[ConsoleNotification] ${who}: ${message}`);
  }
}

export class EmailNotification extends NotificationStrategy {
  send(target, message) {
    // Simulate sending email - in real project inject an email service
    console.log(`[EmailNotification] Sending email to ${target.email || 'unknown'}: ${message}`);
  }
}

export class SMSNotification extends NotificationStrategy {
  send(target, message) {
    console.log(`[SMSNotification] Sending SMS to ${target.phone || 'unknown'}: ${message}`);
  }
}

// NotificationContext holds current strategy and exposes send()
export class NotificationContext {
  constructor(strategy = null) {
    this.strategy = strategy || new ConsoleNotification();
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  send(target, message) {
    if (!this.strategy) return;
    try { this.strategy.send(target, message); } catch (e) { /* swallow */ }
  }
}
