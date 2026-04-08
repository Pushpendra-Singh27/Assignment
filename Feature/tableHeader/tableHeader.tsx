import "./tableHeader.css";
import Sort from "../../components/sort/sort";

type SortOrder = "asc" | "desc" | null;

interface TableHeaderProps {
    currentSort: { column: string; order: SortOrder };
    onSort: (column: "date" | "amount") => void;
}

export default function TableHeader({ currentSort, onSort }: TableHeaderProps) {
    return (
        <div className="table-header">
            <div className="header-cell">Serial Number</div>
            <div className="header-cell">
                Date
                <Sort column="date" currentSort={currentSort} onSort={onSort} />
            </div>
            <div className="header-cell">Expense Title</div>
            <div className="header-cell">
                Amount
                <Sort column="amount" currentSort={currentSort} onSort={onSort} />
            </div>
        </div>
    );
}