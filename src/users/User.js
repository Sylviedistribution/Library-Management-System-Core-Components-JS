class User {
  constructor({ id, name, email, type, maxBorrowLimit }) {

    if (new.target === User) {
      throw new Error("User is an abstract class and cannot be instantiated directly.");
    }

    this.id = id;
    this.name = name;
    this.email = email;
    this.type = type;
    this.maxBorrowLimit = maxBorrowLimit;
  }
}

module.exports = User;
