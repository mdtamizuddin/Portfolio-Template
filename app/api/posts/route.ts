import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongoose";
import { Post } from "@/lib/models";

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  cover: string;
  content: string;
};

export async function GET() {
  await dbConnect();
  const items = await Post.find({}).sort({ date: -1 }).lean();
  return NextResponse.json(items);
}

export async function POST(request: Request) {
  await dbConnect();
  const body = (await request.json()) as any;
  const exists = await Post.findOne({ slug: body.slug }).lean();
  if (exists) return NextResponse.json({ message: "Slug already exists" }, { status: 400 });
  const doc = await Post.create(body);
  return NextResponse.json(doc);
}


