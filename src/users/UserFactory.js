const IdGenerator = require('../utils/IdGenerator');
const { USER_TYPES } = require('../core/constants');
const Student = require('./Student');
const Teacher = require('./Teacher');

class UserFactory {
  static createUser(type, data) {
    const payload = {
      id: data.id || IdGenerator.generate('usr'),
      name: data.name,
      email: data.email
    };

    switch (type) {
      case USER_TYPES.STUDENT:
        return new Student(payload);
      case USER_TYPES.TEACHER:
        return new Teacher(payload);
      default:
        throw new Error(`Unsupported user type: ${type}`);
    }
  }
}

module.exports = UserFactory;
