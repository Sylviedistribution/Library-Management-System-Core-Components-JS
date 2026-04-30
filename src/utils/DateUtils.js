class DateUtils {
  static addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  static now() {
    return new Date();
  }

  static format(date) {
    return new Date(date).toISOString().split('T')[0];
  }
}

module.exports = DateUtils;
