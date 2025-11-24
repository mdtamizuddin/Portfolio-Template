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

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  await dbConnect();
  const { slug } = await params;
  const project = await Project.findOne({ slug }).lean();
  if (!project) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(project);
}

export async function PUT(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  await dbConnect();
  const { slug } = await params;
  const body = (await request.json()) as any;
  const doc = await Project.findOneAndUpdate({ slug }, body, { new: true });
  if (!doc) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(doc);
}

export async function DELETE(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  await dbConnect();
  const { slug } = await params;
  await Project.deleteOne({ slug });
  return NextResponse.json({ ok: true });
}


