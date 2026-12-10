"use client";

import Link from "next/link";
import { Suspense, use, useEffect, useState } from "react";
import NotFound from "./not-found";
// import NotFound from "./not-found";

export type Task = {
    id: number;
    title: string;
    description: string | null;
    completed: boolean;
};

function TaskDetailPage({ params }: { params: Promise<{ taskId: string }> }) {
    const { taskId } = use(params);

    const [task, setTask] = useState<Task | null>(null);
    const [status, setStatus] = useState<
        "loading" | "error" | "not_found" | "found"
    >("loading");

    useEffect(() => {
        async function loadTask() {
            setStatus("loading");
            try {
                const res = await fetch(`/api/tasks/${taskId}`);

                if (res.status === 404) {
                    setTask(null);
                    setStatus("not_found");
                    return;
                }
                if (!res.ok) {
                    setStatus("error");
                    return;
                }

                const data: Task = await res.json();
                setTask(data);
                setStatus("found");
            } catch (err) {
                setStatus("error");
                console.error(err);
            }
        }
        loadTask();
    }, [taskId]);

    if (status === "loading") {
        return <p>Loading...</p>;
    }

    if (status === "not_found" || !task) {
        return (
            <div>
                {/*<p>Task not found</p>*/}
                <NotFound />
                {/*<Link href="/tasks">Return Back to Task</Link>*/}
            </div>
        );
    }

    if (status === "error") {
        return (
            <div>
                <p>Something went wrong while loading the task.</p>
                <Link href="/tasks">Return Back to Task</Link>
            </div>
        );
    }

    return (
        <div>
            <h2>Title: {task.title}</h2>
            <h2>Description: {task.description ?? "No Description"}</h2>
            <h2>Completion Status: {task.completed ? "completed" : "pending"}</h2>
            <Link href={`/tasks/${task.id}/edit`}>Edit Task</Link>
            <Link href={`/tasks/${task.id}/delete`}>Delete Task</Link>
            <Link href="/tasks">Return Back to all Task</Link>
        </div>
    );
}

export default function TaskPage({
    params,
}: {
    params: Promise<{ taskId: string }>;
}) {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <TaskDetailPage params={params} />
        </Suspense>
    );
}
