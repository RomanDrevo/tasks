import type { TaskStatus } from "../types/task";

type TaskFiltersProps = {
    query: string;
    setQuery: (v: string) => void;
    status: TaskStatus | "all";
    setStatus: (v: TaskStatus | "all") => void;
    sortByDateDesc: boolean;
    setSortByDateDesc: (v: boolean) => void;
};

export const TaskFilters = ({
                                query,
                                setQuery,
                                status,
                                setStatus,
                                sortByDateDesc,
                                setSortByDateDesc,
                            }: TaskFiltersProps) => {
    return (
        <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            <input
                placeholder="Search title..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus | "all")}
            >
                <option value="all">All</option>
                <option value="pending">Pending</option>
                <option value="done">Done</option>
            </select>
            <label>
                <input
                    type="checkbox"
                    checked={sortByDateDesc}
                    onChange={(e) => setSortByDateDesc(e.target.checked)}
                />
                Newest first
            </label>
        </div>
    );
};
