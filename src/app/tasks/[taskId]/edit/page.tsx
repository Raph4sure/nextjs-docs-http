import { getTaskById } from "@/lib/tasks-service";
import { FetchTaskByIdProps } from "@/types/service";
import { notFound } from "next/navigation";
import UpdateTask from "./update";
import { Suspense } from "react";

export async function Update({ params }: FetchTaskByIdProps) {
    const { taskId } = await params;

    const task = await getTaskById(taskId);

    if (!task) {
        notFound();
    }

    return <UpdateTask initialTask={task} taskId={taskId} key={task.id}/>;
}


export default function Page({
    params,
}: {
    params: Promise<{ taskId: string }>;
}) {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <Update params={params} />
        </Suspense>
    );
}
