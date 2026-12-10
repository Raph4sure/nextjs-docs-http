"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

const TABS = ["overview", "activity", "stats"] as const;
type TabName = (typeof TABS)[number];

function TabButtonsInner() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const current = searchParams.get("tab");
    const activeTab: TabName = TABS.includes(current as TabName)
        ? (current as TabName)
        : "overview";

    function setTab(nextTab: TabName) {
        const params = new URLSearchParams(searchParams.toString());
        params.set("tab", nextTab);
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }

    return (
        <div className="flex gap-2">
            {TABS.map((tab) => (
                <button key={tab} type="button" onClick={() => setTab(tab)}>
                    {tab} {activeTab === tab ? "(current)" : ""}
                </button>
            ))}
        </div>
    );
}

export function TabButtons() {
    return (
        <Suspense fallback={<div>Loading tabs...</div>}>
            <TabButtonsInner />
        </Suspense>
    );
}



// This is Page.tsx

// import { TabButtons } from "./tab-buttons";

export async function TasksPage({
    searchParams,
}: {
    searchParams: Promise<{ tab?: string }>;
}) {
    const { tab } = await searchParams;
    const activeTab = tab === "activity" || tab === "stats" ? tab : "overview";

    return (
        <div>
            <TabButtons />

            {activeTab === "overview" && <p>Showing Overview box</p>}
            {activeTab === "activity" && <p>Showing Activity box</p>}
            {activeTab === "stats" && <p>Showing Stats box</p>}
        </div>
    );
}