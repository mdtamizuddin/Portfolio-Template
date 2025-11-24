import { NextResponse } from "next/server";
import { createSessionToken } from "@/lib/auth";

export async function POST(request: Request) {
  const { username, password } = await request.json();
  const ADMIN_USER = process.env.ADMIN_USER || "admin";
  const ADMIN_PASS = process.env.ADMIN_PASS || "password";
  if (username !== ADMIN_USER || password !== ADMIN_PASS) {
    return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
  }
  const token = await createSessionToken({ user: { username } });
  const res = NextResponse.json({ message: "ok" });
  res.cookies.set("session", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}


