import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { signToken } from "@/lib/auth";
import { readWorkbookRows } from "@/lib/excel";

const headers = ["UserID", "Name", "Username", "Password", "Role"];

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    const users = await readWorkbookRows("users.xlsx", headers);
    const found = users.find((user) => user.Username === username);

    if (!found || !bcrypt.compareSync(password, String(found.Password))) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    return NextResponse.json({
      token: signToken({ userId: found.UserID, username: found.Username, role: found.Role }),
      user: {
        id: found.UserID,
        name: found.Name,
        username: found.Username,
        role: found.Role,
      },
    });
  } catch (error) {
    console.error("Login error", error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
