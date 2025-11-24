import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body || {};
    if (!name || !email || !message) {
      return NextResponse.json({ message: "Missing fields" }, { status: 400 });
    }
    // Simulate processing (e.g., send email, save to DB)
    console.log("Contact message received:", { name, email, message });
    return NextResponse.json({ message: "Thanks! I will get back to you soon." });
  } catch (e) {
    return NextResponse.json({ message: "Invalid request" }, { status: 400 });
  }
}


