import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const cookieStore = await cookies();
  cookieStore.set("token", "abc123", {
    httpOnly: true,
    secure: true,
    path: "/",
    maxAge: 60 * 60 * 24,
  });
  console.log("body", body);
  return NextResponse.json({ message: "LOGIN EXAMPLE" });
}
