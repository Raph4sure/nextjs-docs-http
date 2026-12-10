import { NextResponse, type NextRequest } from "next/server";
import {
    deleteTaskById,
    getTaskById,
    validateAndUpdateTask,
} from "@/lib/tasks-service";
import { refresh, revalidatePath } from "next/cache";

export async function GET(
    _request: NextRequest,
    { params }: { params: Promise<{ taskId: string }> }
) {
    try {
        const { taskId } = await params;

        const task = await getTaskById(taskId);

        if (!task) {
            return NextResponse.json(
                { message: "Task not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(task, { status: 200 });
    } catch (err) {
        console.error("Error fetching task by id", err);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ taskId: string }> }
) {
    try {
        const { taskId } = await params;

        const updateTask = await request.json();

        const result = await validateAndUpdateTask({
            ...updateTask,
            id: updateTask.id ?? taskId,
        });

        if (!result.ok) {
            return NextResponse.json(
                {
                    message: "Updating failed",
                    errors: result.errors,
                },
                {
                    status: 404,
                }
            );
        }

        return NextResponse.json(
            {
                ok: true,
                task: result.task,
            },
            {
                status: 200,
            }
        );
    } catch (error) {
        console.error("Error updating task", error);
        return NextResponse.json(
            {
                message: "Internal server error",
            },
            { status: 500 }
        );
    }
}

export async function DELETE(
    _request: NextResponse,
    {
        params,
    }: {
        params: Promise<{ taskId: string }>;
    }
) {
    try {
        const { taskId } = await params;

        const deleteTask = await deleteTaskById(taskId);

        if (deleteTask === null) {
            return NextResponse.json(
                { message: "An error occurred while deleting task" },
                {
                    status: 404,
                }
            );
        }

        return NextResponse.json(
            {
                ok: true,
                deleteTask: deleteTask,
                message: "Task deleted successfully",
            },
            {
                status: 200,
            }
        );
    } catch (error) {
        console.error("Error deleting task", error);
        return NextResponse.json(
            {
                message: "Internal server error",
            },
            { status: 500 }
        );
    }
}
