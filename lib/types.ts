export type Role = "Admin" | "Member";

export interface UserRecord {
  UserID: string;
  Name: string;
  Username: string;
  Password: string;
  Role: Role;
}

export interface TransactionRecord {
  ID: string;
  Type: "Income" | "Expense";
  Date: string;
  Category: string;
  Amount: number;
  Account: string;
  Description: string;
  CreatedBy: string;
}

export interface BudgetRecord {
  Month: string;
  Category: string;
  Budget: number;
}

export interface SavingsRecord {
  Goal: string;
  Target: number;
  Current: number;
  Status: string;
  DueDate: string;
}

export interface InvestmentRecord {
  Type: string;
  Name: string;
  Purchase: number;
  Current: number;
  Profit: number;
}

export interface LoanRecord {
  Bank: string;
  Principal: number;
  Outstanding: number;
  EMI: number;
  Type: string;
}

export interface AccountRecord {
  Account: string;
  Balance: number;
  Type: string;
}

export interface CategoryRecord {
  Category: string;
  Type: string;
}
