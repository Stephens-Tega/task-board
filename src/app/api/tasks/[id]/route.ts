import { NextResponse } from "next/server";
import { db } from "@/db";
import { tasks } from "@/db/schema";
import { eq } from "drizzle-orm";

function serialize<T>(value: T): T {
  return JSON.parse(
    JSON.stringify(value, (_, v) =>
      typeof v === "bigint" ? v.toString() : v
    )
  );
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json();

  const updated = await db
    .update(tasks)
    .set({ status: body.status })
    .where(eq(tasks.id, id))
    .returning();

  return NextResponse.json(serialize(updated[0]));
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  await db.delete(tasks).where(eq(tasks.id, id));

  return NextResponse.json({ success: true });
}
