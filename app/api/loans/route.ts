import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { readWorkbookRows, writeWorkbookRows } from "@/lib/excel";

const headers = ["Bank", "Principal", "Outstanding", "EMI", "Type"];

export async function GET(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await readWorkbookRows("loans.xlsx", headers);
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  const rows = await readWorkbookRows("loans.xlsx", headers);
  const nextRow = {
    Bank: payload.bank,
    Principal: Number(payload.principal),
    Outstanding: Number(payload.outstanding),
    EMI: Number(payload.emi),
    Type: payload.type,
  };

  await writeWorkbookRows("loans.xlsx", [...rows, nextRow], headers);
  return NextResponse.json(nextRow);
}
