import { getTasks } from "@/lib/tasks-service";
import { NextResponse } from "next/server";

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
