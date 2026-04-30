const UserFactory = require('../src/users/UserFactory');
const { USER_TYPES } = require('../src/core/constants');

describe('UserFactory', () => {
  test('creates a student with correct type and borrow limit', () => {
    const user = UserFactory.createUser(USER_TYPES.STUDENT, {
      name: 'John',
      email: 'john@example.com'
    });

    expect(user.type).toBe(USER_TYPES.STUDENT);
    expect(user.maxBorrowLimit).toBe(3);
  });

  test('creates a teacher with correct type and borrow limit', () => {
    const user = UserFactory.createUser(USER_TYPES.TEACHER, {
      name: 'Mary',
      email: 'mary@example.com'
    });

    expect(user.type).toBe(USER_TYPES.TEACHER);
    expect(user.maxBorrowLimit).toBe(5);
  });
});
