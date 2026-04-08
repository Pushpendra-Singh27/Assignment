import { useState, useMemo } from "react";
import "./table.css";
import TableHeader from "../../Feature/tableHeader/tableHeader";
import TableRow from "../../Feature/tableRow/tableRow";

type SortOrder = "asc" | "desc" | null;

interface Expense {
    date: string;
    expenseTitle: string;
    amount: number;
}

interface TableProps {
    expenses: Expense[];
}

export default function Table({ expenses }: TableProps) {
    const [sortConfig, setSortConfig] = useState<{ column: string; order: SortOrder }>({
        column: "",
        order: null
    });

    const handleSort = (column: "date" | "amount") => {
        setSortConfig((prev) => {
            if (prev.column === column) {
                if (prev.order === "asc") return { column, order: "desc" };
                if (prev.order === "desc") return { column: "", order: null };
            }
            return { column, order: "asc" };
        });
    };

    const sortedExpenses = useMemo(() => {
        if (!sortConfig.order) return expenses;

        return [...expenses].sort((a, b) => {
            if (sortConfig.column === "date") {
                const dateA = new Date(a.date).getTime();
                const dateB = new Date(b.date).getTime();
                return sortConfig.order === "asc" ? dateA - dateB : dateB - dateA;
            } else if (sortConfig.column === "amount") {
                return sortConfig.order === "asc" ? a.amount - b.amount : b.amount - a.amount;
            }
            return 0;
        });
    }, [expenses, sortConfig]);

    return (
        <div className="table-wrapper">
            <TableHeader currentSort={sortConfig} onSort={handleSort} />
            <TableRow expenses={sortedExpenses} />
        </div>
    );
}
