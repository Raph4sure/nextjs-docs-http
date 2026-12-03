import { taskTable } from "@/db/schema";
import { createSelectSchema } from "drizzle-orm/valibot";
import { createInsertSchema } from "drizzle-orm/zod";
import { rfc5322Email } from "node_modules/zod/v4/core/regexes";
import z from "zod/v4";

// A different method of writing validation

// export const createTaskSchema = z.object({
//   title: z.string().trim().min(1, "Title is required").max(255, "Ttile must be 255 character or less"),
//   description: z.string().trim().max(2000, "Description must be 2000 character or less").optional().or(z.literal(""))
// });

// export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export const selectTaskSchema = createSelectSchema(taskTable);

export const insertTaskSchema = createInsertSchema(taskTable, {
    title: (schema: z.ZodString) =>
        schema
            .trim()
            .min(1, "Title is required")
            .max(255, "Ttile must be 255 character or less"),
    description: (schema: z.ZodString) =>
        schema
            .trim()
            .max(2000, "Description must be 2000 character or less")
            .nullable()
            .optional()
            .or(z.literal("")),
}).omit({
    createdAt: true,
});

export const updateTaskSchema = insertTaskSchema.partial().extend({
    id: z.coerce.number().int().positive("Invalid task ID"),
});

export type InsertTaskInputType = z.infer<typeof insertTaskSchema>;
export type UpdateTaskInputType = z.infer<typeof updateTaskSchema>;


