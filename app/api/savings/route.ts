import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { readWorkbookRows, writeWorkbookRows } from "@/lib/excel";

const headers = ["Goal", "Target", "Current", "Status", "DueDate"];

export async function GET(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const rows = await readWorkbookRows("savings.xlsx", headers);
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  const rows = await readWorkbookRows("savings.xlsx", headers);
  const nextRow = {
    Goal: payload.goal,
    Target: Number(payload.target),
    Current: Number(payload.current),
    Status: payload.status,
    DueDate: payload.dueDate,
  };
  await writeWorkbookRows("savings.xlsx", [...rows, nextRow], headers);
  return NextResponse.json(nextRow);
}
