import { User } from '../entities/User.js';

export class MemberRepository {
  constructor() {
    this.members = new Map();
  }

  create(name, email, membershipType = 'STANDARD', phone = '') {
    const member = new User(name, email, membershipType);
    member.phone = phone;
    this.members.set(member.userId, member);
    return member;
  }

  findById(userId) {
    return this.members.get(userId) || null;
  }

  findByEmail(email) {
    return Array.from(this.members.values()).find(m => m.email === email) || null;
  }

  getAll() {
    return Array.from(this.members.values());
  }

  exists(userId) {
    return this.members.has(userId);
  }

  delete(userId) {
    return this.members.delete(userId);
  }

  update(userId, updates) {
    const member = this.members.get(userId);
    if (member) {
      Object.assign(member, updates);
      return member;
    }
    return null;
  }
}
