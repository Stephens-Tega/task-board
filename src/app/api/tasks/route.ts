import { NextResponse } from "next/server";
import { db } from "@/db";
import { tasks, projects } from "@/db/schema";

export async function GET() {
  const data = await db.select().from(tasks);
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();

  try {
    // Get or create a default project
    let projectId = body.projectId;
    
    if (!projectId) {
      const defaultProject = await db
        .select()
        .from(projects)
        .limit(1);
      
      if (defaultProject.length === 0) {
        const newProject = await db
          .insert(projects)
          .values({ name: "Default Project" })
          .returning();
        projectId = newProject[0].id;
      } else {
        projectId = defaultProject[0].id;
      }
    }

    const task = await db
      .insert(tasks)
      .values({
        title: body.title,
        description: body.description || null,
        projectId,
        status: body.status ?? "todo",
      })
      .returning();

    return NextResponse.json(task[0]);
  } catch (error) {
    console.error("Error creating task:", error);
    return NextResponse.json(
      { error: "Failed to create task" },
      { status: 500 }
    );
  }
}
