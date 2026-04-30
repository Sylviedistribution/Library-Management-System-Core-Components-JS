const User = require('./User');
const { USER_TYPES, BORROW_POLICY } = require('../core/constants');

class Teacher extends User {
  constructor(data) {
    super({
      ...data,
      type: USER_TYPES.TEACHER,
      maxBorrowLimit: BORROW_POLICY.TEACHER.maxBooks
    });
  }
}

module.exports = Teacher;
