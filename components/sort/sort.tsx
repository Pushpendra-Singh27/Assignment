import "./sort.css";

type SortOrder = "asc" | "desc" | null;

interface SortProps {
    column: "date" | "amount";
    currentSort: { column: string; order: SortOrder };
    onSort: (column: "date" | "amount") => void;
}

export default function Sort({ column, currentSort, onSort }: SortProps) {
    const isActive = currentSort.column === column;
    const order = isActive ? currentSort.order : null;

    return (
        <button 
            className="sort-button" 
            onClick={() => onSort(column)}
            aria-label={`Sort by ${column}`}
        >
            <span className="sort-arrows">
                <span className={`arrow arrow-up ${isActive && order === "asc" ? "active" : ""}`}>
                    ▲
                </span>
                <span className={`arrow arrow-down ${isActive && order === "desc" ? "active" : ""}`}>
                    ▼
                </span>
            </span>
        </button>
    );
}