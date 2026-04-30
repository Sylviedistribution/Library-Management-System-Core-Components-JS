const LibrarySystem = require('../src/core/LibrarySystem');
const { USER_TYPES } = require('../src/core/constants');

describe('LibrarySystem', () => {
  test('registers users and adds books', () => {
    const system = new LibrarySystem();

    system.registerUser(USER_TYPES.STUDENT, {
      name: 'Nora',
      email: 'nora@example.com'
    });

    system.addBook({
      title: 'Refactoring',
      author: 'Martin Fowler',
      isbn: '9780201485677',
      totalCopies: 3
    });

    expect(system.listUsers()).toHaveLength(1);
    expect(system.listBooks()).toHaveLength(1);
  });
});
