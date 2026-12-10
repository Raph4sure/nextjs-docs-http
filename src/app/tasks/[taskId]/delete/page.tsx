import { getTaskById } from "@/lib/tasks-service";
import { FetchTaskByIdProps } from "@/types/service";
import { notFound } from "next/navigation";
import DeleteTask from "./deleteTask";
import { Suspense } from "react";
import Loading from "../../loading";

export async function Delete({ params }: FetchTaskByIdProps) {
    const { taskId } = await params;

    const deleteTaskById = await getTaskById(taskId);

    if (!deleteTaskById) {
        notFound();
    }
    return <DeleteTask taskId={taskId} />;
}

export default function Page({
    params,
}: {
    params: Promise<{ taskId: string }>;
}) {
    return (
        <Suspense fallback={<Loading/>}>
            <Delete params={params} />
        </Suspense>
    );
}
