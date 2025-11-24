import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

type Settings = {
  hero: { title: string; subtitle: string; ctas: { label: string; href: string }[]; avatar?: string };
  about: { bio: string; resumeUrl?: string };
  skills: { title: string; items: { icon: string; name: string }[] }[];
  services: { icon: string; title: string; desc: string }[];
  testimonials?: { quote: string; name: string; role?: string }[];
  contact?: { location?: string; links?: { label: string; href: string }[] };
};

export async function GET() {
  const db = await getDb();
  const doc = await db.collection<Settings>("settings").findOne({ _id: "default" as any });
  return NextResponse.json(doc || {});
}

export async function PUT(request: Request) {
  const db = await getDb();
  const body = (await request.json()) as Partial<Settings>;
  const res = await db
    .collection<Settings>("settings")
    .findOneAndUpdate({ _id: "default" as any }, { $set: body }, { upsert: true, returnDocument: "after" });
  return NextResponse.json(res.value || body);
}


