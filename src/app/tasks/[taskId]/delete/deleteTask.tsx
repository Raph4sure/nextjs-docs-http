"use client";

import { dataType } from "@/types/service";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteTask({ taskId }: { taskId: string }) {
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string | null>("");
    const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>(
        {}
    );

    const router = useRouter();

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        try {
            setSubmitting(true);
            setErrorMessage("");
            setFieldErrors({});
            const res = await fetch(`/api/tasks/${taskId}`, {
                method: "DELETE",
            });
            const data: dataType = await res.json().catch(() => ({}));

            if (!res.ok) {
                setErrorMessage(
                    data.message || data.error || "Failed to delete task"
                );
                setFieldErrors((data.errors as Record<string, string[]>) || {});
                return;
            }

            if (res.ok) {
                router.push("/tasks");
                router.refresh();
            }
        } catch (err) {
            console.error("Error deleting task", err);
            setErrorMessage("Something went wrong while deleting task");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <input type="hidden" name="id" value={taskId} />
                {fieldErrors.taskId?.map((error, index) => (
                    <p key={index}>{error}</p>
                ))}
                <p>Are you sure you want to delete this task</p>
                <button disabled={submitting} type="submit">
                    {submitting ? "Deleting Task" : "Delete Task"}
                </button>
                {errorMessage && <p>{errorMessage}</p>}
            </div>
        </form>
    );
}
