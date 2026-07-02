import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { readWorkbookRows, writeWorkbookRows } from "@/lib/excel";

const headers = ["ID", "Type", "Date", "Category", "Amount", "Account", "Description", "CreatedBy"];

export async function GET(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const rows = await readWorkbookRows("transactions.xlsx", headers);
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  const rows = await readWorkbookRows("transactions.xlsx", headers);
  const nextRow = {
    ID: `T${rows.length + 1}`,
    Type: payload.type,
    Date: payload.date,
    Category: payload.category,
    Amount: Number(payload.amount),
    Account: payload.account,
    Description: payload.description,
    CreatedBy: user.username,
  };

  await writeWorkbookRows("transactions.xlsx", [...rows, nextRow], headers);
  return NextResponse.json(nextRow);
}
