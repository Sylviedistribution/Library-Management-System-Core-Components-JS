class User {
  constructor({ id, name, email, type, maxBorrowLimit }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.type = type;
    this.maxBorrowLimit = maxBorrowLimit;
  }
}

module.exports = User;
