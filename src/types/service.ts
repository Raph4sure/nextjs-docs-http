export type FetchTaskByIdProps = {
    params: Promise<{ taskId: string }>;
};


export type dataType = {
    task: { id: string | number };
    message?: string;
    error?: string;
    errors?: Record<string, string[]>;
};
