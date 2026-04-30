const User = require('./User');
const { USER_TYPES, BORROW_POLICY } = require('../core/constants');

class Student extends User {
  constructor(data) {
    super({
      ...data,
      type: USER_TYPES.STUDENT,
      maxBorrowLimit: BORROW_POLICY.STUDENT.maxBooks
    });
  }
}

module.exports = Student;
