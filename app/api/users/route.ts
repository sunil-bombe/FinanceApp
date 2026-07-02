import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { getUserFromRequest } from "@/lib/auth";
import { readWorkbookRows, writeWorkbookRows } from "@/lib/excel";

const headers = ["UserID", "Name", "Username", "Password", "Role"];

export async function GET(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await readWorkbookRows("users.xlsx", headers);
  return NextResponse.json(rows.map((row) => ({
    UserID: row.UserID,
    Name: row.Name,
    Username: row.Username,
    Role: row.Role,
  })));
}

export async function POST(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  const rows = await readWorkbookRows("users.xlsx", headers);
  const nextRow = {
    UserID: `U${rows.length + 1}`,
    Name: payload.name,
    Username: payload.username,
    Password: bcrypt.hashSync(payload.password, 10),
    Role: payload.role,
  };

  await writeWorkbookRows("users.xlsx", [...rows, nextRow], headers);
  return NextResponse.json({ UserID: nextRow.UserID, Name: nextRow.Name, Username: nextRow.Username, Role: nextRow.Role });
}
