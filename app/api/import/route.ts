import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { readWorkbookRows, writeWorkbookRows } from "@/lib/excel";

const endpoints = [
  { key: "users", file: "users.xlsx", headers: ["UserID", "Name", "Username", "Password", "Role"] },
  { key: "transactions", file: "transactions.xlsx", headers: ["ID", "Type", "Date", "Category", "Amount", "Account", "Description", "CreatedBy"] },
  { key: "budgets", file: "budgets.xlsx", headers: ["Month", "Category", "Budget"] },
  { key: "savings", file: "savings.xlsx", headers: ["Goal", "Target", "Current", "Status", "DueDate"] },
  { key: "investments", file: "investments.xlsx", headers: ["Type", "Name", "Purchase", "Current", "Profit"] },
  { key: "loans", file: "loans.xlsx", headers: ["Bank", "Principal", "Outstanding", "EMI", "Type"] },
  { key: "accounts", file: "accounts.xlsx", headers: ["Account", "Balance", "Type"] },
  { key: "categories", file: "categories.xlsx", headers: ["Category", "Type"] },
];

export async function POST(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  if (!payload || typeof payload !== "object") {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  for (const endpoint of endpoints) {
    const rows = Array.isArray(payload[endpoint.key]) ? payload[endpoint.key] : [];
    await writeWorkbookRows(endpoint.file, rows, endpoint.headers);
  }

  return NextResponse.json({ success: true });
}
