"use client";

import "./topBar.css";
import Dropdown from "../dropdown/dropdown";
import Search from "../search/search";

interface TopBarProps {
    selectedMonth: string;
    selectedYear: string;
    searchQuery: string;
    onMonthChange: (value: string) => void;
    onYearChange: (value: string) => void;
    onSearchChange: (value: string) => void;
}

export default function TopBar({
    selectedMonth,
    selectedYear,
    searchQuery,
    onMonthChange,
    onYearChange,
    onSearchChange
}: TopBarProps) {
    return (
        <div className="top-bar">
            <div className="top-bar-filters">
                <Dropdown
                    type="month"
                    value={selectedMonth}
                    onChange={onMonthChange}
                />
                <Dropdown
                    type="year"
                    value={selectedYear}
                    onChange={onYearChange}
                />
            </div>
            <div className="top-bar-search">
                <Search
                    value={searchQuery}
                    onChange={onSearchChange}
                />
            </div>
        </div>
    );
}