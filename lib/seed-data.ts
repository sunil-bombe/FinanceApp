import bcrypt from "bcrypt";
import { readWorkbookRows, writeWorkbookRows } from "./excel";

export async function seedInitialData() {
  const userHeaders = ["UserID", "Name", "Username", "Password", "Role"];
  const transactionHeaders = ["ID", "Type", "Date", "Category", "Amount", "Account", "Description", "CreatedBy"];
  const budgetHeaders = ["Month", "Category", "Budget"];
  const savingsHeaders = ["Goal", "Target", "Current", "Status", "DueDate"];
  const investmentHeaders = ["Type", "Name", "Purchase", "Current", "Profit"];
  const loanHeaders = ["Bank", "Principal", "Outstanding", "EMI", "Type"];
  const accountHeaders = ["Account", "Balance", "Type"];
  const categoryHeaders = ["Category", "Type"];

  const users = await readWorkbookRows("users.xlsx", userHeaders);
  if (!users.length) {
    await writeWorkbookRows(
      "users.xlsx",
      [
        {
          UserID: "U1",
          Name: "Admin User",
          Username: "admin",
          Password: bcrypt.hashSync("admin123", 10),
          Role: "Admin",
        },
      ],
      userHeaders,
    );
  }

  const transactions = await readWorkbookRows("transactions.xlsx", transactionHeaders);
  if (!transactions.length) {
    await writeWorkbookRows(
      "transactions.xlsx",
      [
        {
          ID: "T1",
          Type: "Income",
          Date: "2026-07-01",
          Category: "Salary",
          Amount: 50000,
          Account: "Bank",
          Description: "Monthly salary",
          CreatedBy: "admin",
        },
        {
          ID: "T2",
          Type: "Expense",
          Date: "2026-07-02",
          Category: "Groceries",
          Amount: 8500,
          Account: "Cash",
          Description: "Weekly groceries",
          CreatedBy: "admin",
        },
      ],
      transactionHeaders,
    );
  }

  const budgets = await readWorkbookRows("budgets.xlsx", budgetHeaders);
  if (!budgets.length) {
    await writeWorkbookRows(
      "budgets.xlsx",
      [
        { Month: "2026-07", Category: "Food", Budget: 15000 },
        { Month: "2026-07", Category: "Utilities", Budget: 7000 },
      ],
      budgetHeaders,
    );
  }

  const savings = await readWorkbookRows("savings.xlsx", savingsHeaders);
  if (!savings.length) {
    await writeWorkbookRows(
      "savings.xlsx",
      [
        { Goal: "Vacation", Target: 50000, Current: 24000, Status: "Active", DueDate: "2026-12-31" },
        { Goal: "Emergency Fund", Target: 100000, Current: 65000, Status: "Active", DueDate: "2027-06-30" },
      ],
      savingsHeaders,
    );
  }

  const investments = await readWorkbookRows("investments.xlsx", investmentHeaders);
  if (!investments.length) {
    await writeWorkbookRows(
      "investments.xlsx",
      [
        { Type: "FD", Name: "HDFC FD", Purchase: 100000, Current: 108500, Profit: 8500 },
        { Type: "Mutual Funds", Name: "Axis Growth", Purchase: 50000, Current: 58200, Profit: 8200 },
      ],
      investmentHeaders,
    );
  }

  const loans = await readWorkbookRows("loans.xlsx", loanHeaders);
  if (!loans.length) {
    await writeWorkbookRows(
      "loans.xlsx",
      [{ Bank: "ICICI", Principal: 300000, Outstanding: 245000, EMI: 12000, Type: "Home" }],
      loanHeaders,
    );
  }

  const accounts = await readWorkbookRows("accounts.xlsx", accountHeaders);
  if (!accounts.length) {
    await writeWorkbookRows(
      "accounts.xlsx",
      [
        { Account: "Cash", Balance: 25000, Type: "Cash" },
        { Account: "Bank", Balance: 185000, Type: "Bank" },
        { Account: "UPI", Balance: 8000, Type: "UPI" },
      ],
      accountHeaders,
    );
  }

  const categories = await readWorkbookRows("categories.xlsx", categoryHeaders);
  if (!categories.length) {
    await writeWorkbookRows(
      "categories.xlsx",
      [
        { Category: "Salary", Type: "Income" },
        { Category: "Groceries", Type: "Expense" },
        { Category: "Utilities", Type: "Expense" },
        { Category: "Entertainment", Type: "Expense" },
      ],
      categoryHeaders,
    );
  }
}
