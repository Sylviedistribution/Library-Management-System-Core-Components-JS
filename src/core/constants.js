const USER_TYPES = {
  STUDENT: 'STUDENT',
  TEACHER: 'TEACHER'
};

const BORROW_POLICY = {
  STUDENT: {
    maxBooks: 3,
    maxDays: 14
  },
  TEACHER: {
    maxBooks: 5,
    maxDays: 30
  }
};

module.exports = {
  USER_TYPES,
  BORROW_POLICY
};
