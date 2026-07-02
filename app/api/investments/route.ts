import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { readWorkbookRows, writeWorkbookRows } from "@/lib/excel";

const headers = ["Type", "Name", "Purchase", "Current", "Profit"];

export async function GET(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await readWorkbookRows("investments.xlsx", headers);
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  const rows = await readWorkbookRows("investments.xlsx", headers);
  const nextRow = {
    Type: payload.type,
    Name: payload.name,
    Purchase: Number(payload.purchase),
    Current: Number(payload.current),
    Profit: Number(payload.profit),
  };

  await writeWorkbookRows("investments.xlsx", [...rows, nextRow], headers);
  return NextResponse.json(nextRow);
}
