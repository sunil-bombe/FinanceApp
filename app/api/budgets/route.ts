import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { readWorkbookRows, writeWorkbookRows } from "@/lib/excel";

const headers = ["Month", "Category", "Budget"];
const transactionHeaders = ["ID", "Type", "Date", "Category", "Amount", "Account", "Description", "CreatedBy"];

function normalizeMonth(value: string) {
  return String(value || "").slice(0, 7);
}

export async function GET(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await readWorkbookRows("budgets.xlsx", headers);
  const transactions = await readWorkbookRows("transactions.xlsx", transactionHeaders);

  const summaries = rows.map((row) => {
    const budgetAmount = Number(row.Budget || 0);
    const spent = transactions
      .filter((transaction) => {
        const transactionType = String(transaction.Type || "").toLowerCase();
        return (
          transactionType === "expense" &&
          String(transaction.Category || "") === String(row.Category || "") &&
          normalizeMonth(String(transaction.Date || "")) === normalizeMonth(String(row.Month || ""))
        );
      })
      .reduce((sum, transaction) => sum + Number(transaction.Amount || 0), 0);

    const remaining = budgetAmount - spent;
    const progress = budgetAmount > 0 ? Math.min(100, Math.round((spent / budgetAmount) * 100)) : 0;

    return {
      Month: row.Month,
      Category: row.Category,
      Budget: budgetAmount,
      Spent: spent,
      Remaining: remaining,
      Progress: progress,
    };
  });

  return NextResponse.json(summaries);
}

export async function POST(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  if (!payload.month || !payload.category || payload.budget === undefined) {
    return NextResponse.json({ error: "Month, category, and budget are required" }, { status: 400 });
  }

  const rows = await readWorkbookRows("budgets.xlsx", headers);
  const nextRow = {
    Month: payload.month,
    Category: payload.category,
    Budget: Number(payload.budget),
  };
  await writeWorkbookRows("budgets.xlsx", [...rows, nextRow], headers);
  return NextResponse.json(nextRow);
}
