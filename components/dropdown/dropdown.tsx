import "./dropdown.css";
import data from "../../data.json";
import { MONTH_NAMES } from "../../constants/constants";

interface DropdownOption {
    value: string;
    label: string;
}

interface DropdownProps {
    type: "month" | "year";
    value?: string;
    onChange?: (value: string) => void;
}

function getMonthOptions(): DropdownOption[] {
    const monthsSet = new Set<number>();
    
    data.expenses.forEach((expense) => {
        const date = new Date(expense.date);
        monthsSet.add(date.getMonth());
    });

    const uniqueMonths = Array.from(monthsSet).sort((a, b) => a - b);

    return uniqueMonths.map((monthIndex) => ({
        value: String(monthIndex + 1),
        label: MONTH_NAMES[monthIndex]
    }));
}

function getYearOptions(): DropdownOption[] {
    const yearsSet = new Set<number>();
    
    data.expenses.forEach((expense) => {
        const date = new Date(expense.date);
        yearsSet.add(date.getFullYear());
    });

    const uniqueYears = Array.from(yearsSet).sort((a, b) => a - b);

    return uniqueYears.map((year) => ({
        value: String(year),
        label: String(year)
    }));
}

export default function Dropdown({ type, value, onChange }: DropdownProps) {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        if (onChange) {
            onChange(e.target.value);
        }
    };

    const options: DropdownOption[] = type === "month" ? getMonthOptions() : getYearOptions();
    const placeholder: string = type === "month" ? "Month" : "Year";

    return (
        <div className="dropdown-container">
            <select 
                className="dropdown-select" 
                value={value || ""} 
                onChange={handleChange}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}
