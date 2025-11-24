import { NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: process.env.AWS_ACCESS_KEY_ID
    ? { accessKeyId: process.env.AWS_ACCESS_KEY_ID!, secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY! }
    : undefined,
});

export async function POST(request: Request) {
  const { key, type } = await request.json();
  const Bucket = process.env.AWS_S3_BUCKET as string;
  if (!Bucket) return NextResponse.json({ message: "Missing AWS_S3_BUCKET" }, { status: 400 });
  const command = new PutObjectCommand({ Bucket, Key: key, ContentType: type });
  const url = await getSignedUrl(s3, command, { expiresIn: 60 });
  const publicUrl = `https://${Bucket}.s3.${process.env.AWS_REGION}.amazonaws.com/${encodeURIComponent(key)}`;
  return NextResponse.json({ url, publicUrl });
}


