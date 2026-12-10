export default function Loading() {
    return (
        <div className=" rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse p-6 space-y-4">
            <h2 className="text-3xl h-7 w-40 bg-neutral-300 dark:bg-neutral-700 rounded "></h2>
            <div className="flex flex-col">
                <section className="h-5 w-2/3 space-y-3">
                    <div></div>
                </section>
                <section className="h-5 w-1/3 space-y-3">
                    {[1, 2, 3].map((item) => (
                        <div key={item}>
                            <span className="block h-4 w-1/2 mb-2  bg-neutral-300 dark:bg-neutral-700" />
                            <span className="block h-4 w-1/2 mb-2 bg-neutral-300 dark:bg-neutral-700" />
                            <span className="block h-4 w-1/2 mb-2 bg-neutral-300 dark:bg-neutral-700" />
                        </div>
                    ))}
                </section>
            </div>
        </div>
    );
}
