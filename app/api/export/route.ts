import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { readWorkbookRows } from "@/lib/excel";

const endpoints = [
  { name: "users", file: "users.xlsx", headers: ["UserID", "Name", "Username", "Password", "Role"] },
  { name: "transactions", file: "transactions.xlsx", headers: ["ID", "Type", "Date", "Category", "Amount", "Account", "Description", "CreatedBy"] },
  { name: "budgets", file: "budgets.xlsx", headers: ["Month", "Category", "Budget"] },
  { name: "savings", file: "savings.xlsx", headers: ["Goal", "Target", "Current", "Status", "DueDate"] },
  { name: "investments", file: "investments.xlsx", headers: ["Type", "Name", "Purchase", "Current", "Profit"] },
  { name: "loans", file: "loans.xlsx", headers: ["Bank", "Principal", "Outstanding", "EMI", "Type"] },
  { name: "accounts", file: "accounts.xlsx", headers: ["Account", "Balance", "Type"] },
  { name: "categories", file: "categories.xlsx", headers: ["Category", "Type"] },
];

export async function GET(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result: Record<string, unknown>[] = [];
  const exportData: Record<string, unknown> = {};

  for (const endpoint of endpoints) {
    const rows = await readWorkbookRows(endpoint.file, endpoint.headers);
    exportData[endpoint.name] = rows;
  }

  return new NextResponse(JSON.stringify(exportData), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": "attachment; filename=finance-manager-export.json",
    },
  });
}
