"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type dataType = {
    task: { id: string | number };
    message?: string;
    error?: string;
    errors?: Record<string, string[]>;
};

export default function CreateTask() {
    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [completed, setCompleted] = useState<boolean>(false);
    const [errMessage, setErrMessage] = useState<string>("");
    const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>(
        {}
    );
    const [submitting, setSubmitting] = useState<boolean>(false);

    const router = useRouter();

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        try {
            setSubmitting(true);
            setErrMessage("");
            setFieldErrors({});
            const res = await fetch("/api/tasks", {
                method: "POST",
                headers: {
                    "content-Type": "application/json",
                },
                body: JSON.stringify({ title, description, completed }),
            });

            const data: dataType = await res.json();

            if (!res.ok) {
                setErrMessage(
                    data.message || data.error || "Failed to create task"
                );
                setFieldErrors(data.errors || {});
                return;
            }

            if (res.ok) {
                router.push(`/tasks/${data.task.id}`);
                router.refresh();
            }
        } catch (err) {
            console.error("Error creating task", err);
            setErrMessage("Something went wrong while creating task");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                name="title"
                placeholder="Enter title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            {fieldErrors.title?.map((error, index) => (
                <p key={index}>{error}</p>
            ))}
            <input
                name="description"
                placeholder="Enter description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            {fieldErrors.description?.map((error, index) => (
                <p key={index}>{error}</p>
            ))}

            <select
                value={String(completed)}
                onChange={(e) => {
                    setCompleted(e.target.value === "true");
                    // console.log("selected:", e.target.value);
                }}
            >
                <option value="false">Pending</option>
                <option value="true">Completed</option>
            </select>

            {fieldErrors.completed?.map((error, index) => (
                <p key={index}>{error}</p>
            ))}

            <button disabled={submitting} type="submit">
                {submitting ? "Creating Task..." : "Create Task"}
            </button>
            {errMessage && <p>{errMessage}</p>}
        </form>
    );
}
