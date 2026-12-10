import { getTasks, validateAndUpdateTask } from "@/lib/tasks-service";
import { NextResponse, NextRequest } from "next/server";
import { validateAndCreateTask } from "@/lib/tasks-service";

export async function GET() {
    try {
        const getAllTask = await getTasks();

        return NextResponse.json(getAllTask, { status: 200 });
    } catch (err) {
        console.error("Error retrieving all task", err);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const createTask = await request.json();

        const result = await validateAndCreateTask(createTask);

        if (!result.ok) {
            return NextResponse.json(
                {
                    message: "Validation failed",
                    errors: result.errors,
                },
                {
                    status: 400,
                }
            );
        }

        return NextResponse.json(
            { ok: true, task: result.task },
            { status: 201 }
        );
    } catch (err) {
        console.error("Error createing task", err);
        return NextResponse.json(
            {
                message: "Internal server error",
            },
            {
                status: 500,
            }
        );
    }
}


