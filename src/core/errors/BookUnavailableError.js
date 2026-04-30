class BookUnavailableError extends Error {
  constructor(bookId) {
    super(`Book unavailable: ${bookId}`);
    this.name = 'BookUnavailableError';
  }
}

module.exports = BookUnavailableError;
