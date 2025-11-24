import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongoose";
import { Project } from "@/lib/models";

type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail: string;
  images?: string[];
  technologies?: string[];
  features?: string[];
  github?: string;
  demo?: string;
};

export async function GET() {
  await dbConnect();
  const items = await Project.find({}).sort({ createdAt: -1 }).lean();
  return NextResponse.json(items);
}

export async function POST(request: Request) {
  await dbConnect();
  const body = (await request.json()) as any;
  const exists = await Project.findOne({ slug: body.slug }).lean();
  if (exists) return NextResponse.json({ message: "Slug already exists" }, { status: 400 });
  const doc = await Project.create(body);
  return NextResponse.json(doc);
}


