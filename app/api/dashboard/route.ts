import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { readWorkbookRows } from "@/lib/excel";

export async function GET(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const transactionHeaders = ["ID", "Type", "Date", "Category", "Amount", "Account", "Description", "CreatedBy"];
  const transactions = await readWorkbookRows("transactions.xlsx", transactionHeaders);
  const incomes = transactions.filter((item) => item.Type === "Income");
  const expenses = transactions.filter((item) => item.Type === "Expense");

  const incomeTotal = incomes.reduce((sum, item) => sum + Number(item.Amount || 0), 0);
  const expenseTotal = expenses.reduce((sum, item) => sum + Number(item.Amount || 0), 0);
  const balance = incomeTotal - expenseTotal;

  return NextResponse.json({
    incomeTotal,
    expenseTotal,
    balance,
    transactionCount: transactions.length,
    recentTransactions: transactions.slice(-5).reverse(),
  });
}
