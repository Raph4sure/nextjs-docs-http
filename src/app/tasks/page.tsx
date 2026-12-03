"use client";

import { Suspense, useEffect, useState } from "react";
import type { Task } from "./[taskId]/page";
import NotFound from "./not-found";
import Link from "next/link";

type AllTaskType = Task & {
    createdAt: string | Date;
};

function AllTask() {
    const [allTask, setAllTask] = useState<AllTaskType[] | []>([]);
    const [status, setStatus] = useState<
        "loading" | "error" | "found" | "not_found"
    >("loading");

    useEffect(() => {
        async function loadAllTask() {
            setStatus("loading");
            try {
                const res = await fetch("/api/tasks");

                if (res.status === 404) {
                    setStatus("not_found");
                    setAllTask([]);
                    return;
                }

                if (!res.ok) {
                    setStatus("error");
                    return;
                }

                const data: AllTaskType[] = await res.json();
                setAllTask(data);
                setStatus("found");
            } catch (error) {
                setStatus("error");
                console.error(error);
            }
        }
        loadAllTask();
    }, []);

    if (status === "loading") {
        return <p>Loading...</p>;
    }

    if (status === "not_found" || allTask.length === 0) {
        return (
            <div>
                <NotFound />
            </div>
        );
    }

    if (status === "error") {
        return (
            <div>
                <p>Something went wrong while loading all the task.</p>
                <Link href="/">Return Back to Homepage</Link>
            </div>
        );
    }

    return (
        <div>
            {allTask.map((tasks) => {
                return (
                    <>
                        <section key={tasks.id}>
                            <Link
                                className="text-2xl text-amber-300"
                                href={`/tasks/${tasks.id}`}
                            >
                                <h2>Title: {tasks.title}</h2>
                            </Link>

                            <p>
                                Description:{" "}
                                {tasks.description ?? "No Description"}
                            </p>
                            <p>
                                Completed:{" "}
                                {tasks.completed ? "completed" : "pending"}
                            </p>
                            <h2>
                                Date Created:{" "}
                                {new Date(tasks.createdAt).toDateString()}
                            </h2>
                            <br></br>
                        </section>
                    </>
                );
            })}
            <Link href="/" className="text-blue-700 text-2xl">
                Return Back Home
            </Link>
        </div>
    );
}

export default function GetAllTask() {
    return (
        <Suspense fallback={<p>loading...</p>}>
            <AllTask />
        </Suspense>
    );
}
