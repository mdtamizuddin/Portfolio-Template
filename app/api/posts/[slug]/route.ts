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

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  await dbConnect();
  const { slug } = await params;
  const post = await Post.findOne({ slug }).lean();
  if (!post) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}

export async function PUT(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  await dbConnect();
  const { slug } = await params;
  const body = (await request.json()) as any;
  const doc = await Post.findOneAndUpdate({ slug }, body, { new: true });
  if (!doc) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(doc);
}

export async function DELETE(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  await dbConnect();
  const { slug } = await params;
  await Post.deleteOne({ slug });
  return NextResponse.json({ ok: true });
}


