// Notification Strategy Pattern - interface-like
export class NotificationStrategy {
  send(user, message) {
    throw new Error('send() must be implemented');
  }
}

// Email notification strategy
export class EmailNotification extends NotificationStrategy {
  send(user, message) {
    console.log(`[EMAIL] Sending to ${user.email}: ${message}`);
    return {
      type: 'EMAIL',
      recipient: user.email,
      message,
      timestamp: new Date(),
      status: 'sent'
    };
  }
}

// SMS notification strategy
export class SMSNotification extends NotificationStrategy {
  send(user, message) {
    console.log(`[SMS] Sending to ${user.name}: ${message}`);
    return {
      type: 'SMS',
      recipient: user.name,
      message,
      timestamp: new Date(),
      status: 'sent'
    };
  }
}

// In-app notification strategy
export class InAppNotification extends NotificationStrategy {
  send(user, message) {
    console.log(`[IN-APP] Notification for ${user.name}: ${message}`);
    return {
      type: 'IN_APP',
      recipient: user.id,
      message,
      timestamp: new Date(),
      status: 'sent'
    };
  }
}

// Notification context - uses strategy
export class NotificationContext {
  constructor(strategy) {
    this.strategy = strategy;
    this.history = [];
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  notify(user, message) {
    if (!this.strategy) {
      throw new Error('No notification strategy set');
    }
    const result = this.strategy.send(user, message);
    this.history.push(result);
    return result;
  }

  getHistory() {
    return [...this.history];
  }
}
