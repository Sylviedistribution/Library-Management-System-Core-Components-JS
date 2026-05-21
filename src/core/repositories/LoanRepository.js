import { Loan } from '../entities/Loan.js';

export class LoanRepository {
  constructor() {
    this.loans = new Map();
  }

  create(memberId, copyId, dueDate) {
    const loan = new Loan(memberId, copyId, dueDate);
    this.loans.set(loan.loanId, loan);
    return loan;
  }

  findById(loanId) {
    return this.loans.get(loanId) || null;
  }

  findByMemberId(memberId) {
    return Array.from(this.loans.values()).filter(loan => loan.memberId === memberId);
  }

  findByCopyId(copyId) {
    return Array.from(this.loans.values()).find(
      loan => loan.copyId === copyId && !loan.returnDate
    ) || null;
  }

  getOverdueLoans() {
    const now = new Date();
    return Array.from(this.loans.values()).filter(
      loan => !loan.returnDate && new Date(loan.dueDate) < now
    );
  }

  getAll() {
    return Array.from(this.loans.values());
  }

  update(loanId, updates) {
    const loan = this.loans.get(loanId);
    if (loan) {
      Object.assign(loan, updates);
      return loan;
    }
    return null;
  }

  delete(loanId) {
    return this.loans.delete(loanId);
  }
}
