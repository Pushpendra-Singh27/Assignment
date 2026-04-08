import "./tableRow.css";

interface Expense {
    date: string;
    expenseTitle: string;
    amount: number;
}

interface TableRowProps {
    expenses: Expense[];
}

export default function TableRow({ expenses }: TableRowProps) {
    return (
        <div className="table-container">
            {expenses.map((expense, index) => (
                <div key={index} className="table-row">
                    <div className="table-cell">{index + 1}</div>
                    <div className="table-cell">{expense.date}</div>
                    <div className="table-cell">{expense.expenseTitle}</div>
                    <div className="table-cell">₹{expense.amount.toLocaleString()}</div>
                </div>
            ))}
        </div>
    );
}