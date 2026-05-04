class UserRepository {
  constructor() {
    this.users = new Map();
  }

  add(user) {
    this.users.set(user.id, user);
    return user;
  }

  getById(userId) {
    return this.users.get(userId) || null;
  }

  getAll() {
    return Array.from(this.users.values());
  }

  exists(userId) {
    return this.users.has(userId);
  }
}

module.exports = UserRepository;