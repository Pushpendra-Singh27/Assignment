"use client";

import { useState, useMemo } from "react";
import Navbar from "../components/navbar/navbar";
import TopBar from "../components/topBar/topBar";
import Table from "../components/table/table";
import data from "../data.json";

interface Expense {
  date: string;
  expenseTitle: string;
  amount: number;
}

export default function Home() {
  const [selectedMonth, setSelectedMonth] = useState<string>("1");
  const [selectedYear, setSelectedYear] = useState<string>("2024");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredExpenses = useMemo(() => {
    return data.expenses.filter((expense: Expense) => {
      const expenseDate = new Date(expense.date);
      const expenseMonth = String(expenseDate.getMonth() + 1);
      const expenseYear = String(expenseDate.getFullYear());

      const matchesMonth = !selectedMonth || expenseMonth === selectedMonth;
      const matchesYear = !selectedYear || expenseYear === selectedYear;
      const matchesSearch = !searchQuery || 
        expense.expenseTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(expense.amount).includes(searchQuery);

      return matchesMonth && matchesYear && matchesSearch;
    });
  }, [selectedMonth, selectedYear, searchQuery]);

  return (
    <>
      <Navbar/>
      <TopBar
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        searchQuery={searchQuery}
        onMonthChange={setSelectedMonth}
        onYearChange={setSelectedYear}
        onSearchChange={setSearchQuery}
      />
      <Table expenses={filteredExpenses} />
    </>
  );
}