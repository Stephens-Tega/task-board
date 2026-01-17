import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects } from "@/db/schema";

export async function GET() {
  const data = await db.select().from(projects);
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();

  const project = await db
    .insert(projects)
    .values({
      name: body.name,
    })
    .returning();

  return NextResponse.json(project[0]);
}
