// src/lib/tasks-service.ts
import { db } from "@/db";
import { taskTable } from "@/db/schema";
import {
    insertTaskSchema,
    updateTaskSchema,
    type InsertTaskInputType,
    UpdateTaskInputType,
} from "@/lib/validation/tasks";
import { desc, eq } from "drizzle-orm";
import z from "zod";

export async function validateAndCreateTask(rawInput: unknown) {
    const parsed = insertTaskSchema.safeParse(rawInput);

    if (!parsed.success) {
        return {
            ok: false as const,
            errors: z.flattenError(parsed.error).fieldErrors,
        };
    }

    const data: InsertTaskInputType = parsed.data;

    const [created] = await db
        .insert(taskTable)
        .values({
            title: data.title,
            description: data.description || null,
            completed: data.completed
        })
        .returning();

    return {
        ok: true as const,
        task: created,
    };
}

export async function validateAndUpdateTask(rawInput: unknown) {
    const parsed = updateTaskSchema.safeParse(rawInput);

    if (!parsed.success) {
        return {
            ok: false as const,
            errors: z.flattenError(parsed.error).fieldErrors,
        };
    }

    const data: UpdateTaskInputType = parsed.data;
    const updates: Partial<typeof taskTable.$inferInsert> = {
        ...(data.title !== undefined && { title: data.title }),
        ...(data.description !== undefined && {
            description: data.description || null,
        }),
        ...(data.completed !== undefined && { completed: data.completed }),
    };
    // if (data.title !== undefined) {
    //     updates.title = data.title;
    // }
    // if (data.description !== undefined) {
    //     updates.description = data.description || null;
    // }
    // if (data.completed !== undefined) {
    //     updates.completed = data.completed;
    // }
    const [updating] = await db
        .update(taskTable)
        .set(updates)
        .where(eq(taskTable.id, data.id))
        .returning();

    if (!updating) {
        return {
            ok: false as const,
            errors: { id: ["Task not found"] },
        };
    }

    // await new Promise((r) => setTimeout(r, 5000));

    return {
        ok: true as const,
        task: updating,
    };
}

// validating url query or user rawInput

const taskFilterSchema = z.enum(["all", "completed", "pending"]).default("all");

export async function getTasks(rawFilter?: unknown) {
    const parsedFilter = taskFilterSchema.safeParse(rawFilter ?? "all");
    const filter = parsedFilter.success ? parsedFilter.data : "all";

    if (filter === "completed") {
        return db
            .select()
            .from(taskTable)
            .where(eq(taskTable.completed, true))
            .orderBy(desc(taskTable.createdAt));
    }

    if (filter === "pending") {
        return db
            .select()
            .from(taskTable)
            .where(eq(taskTable.completed, false))
            .orderBy(desc(taskTable.createdAt));
    }
    // await new Promise((r) => setTimeout(r, 5000))

    return db.select().from(taskTable).orderBy(desc(taskTable.createdAt));
}

const taskIdSchema = z.coerce.number().int().positive("Invalid task ID");

export async function getTaskById(rawId: unknown) {
    const parsedId = taskIdSchema.safeParse(rawId);

    if (!parsedId.success) {
        return null;
    }

    const [task] = await db
        .select()
        .from(taskTable)
        .where(eq(taskTable.id, parsedId.data))
        .limit(1);

    // await new Promise((r) => setTimeout(r, 5000));
    
    return task ?? null;
}

const deleteIdSchema = z.coerce.number().int().positive("Invalid task ID");

export async function deleteTaskById(rawId: unknown) {
    const parsedId = deleteIdSchema.safeParse(rawId);

    if (!parsedId.success) {
        return null;
    }

    const [deleteTask] = await db
        .delete(taskTable)
        .where(eq(taskTable.id, parsedId.data))
        .returning();

    return deleteTask ?? null;
}
