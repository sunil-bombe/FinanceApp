import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { readWorkbookRows, writeWorkbookRows } from "@/lib/excel";

const headers = ["Account", "Balance", "Type"];

export async function GET(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await readWorkbookRows("accounts.xlsx", headers);
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  const rows = await readWorkbookRows("accounts.xlsx", headers);
  const nextRow = {
    Account: payload.account,
    Balance: Number(payload.balance),
    Type: payload.type,
  };

  await writeWorkbookRows("accounts.xlsx", [...rows, nextRow], headers);
  return NextResponse.json(nextRow);
}
