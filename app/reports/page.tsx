"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReportsPage() {
  const [token, setToken] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("finance-manager-auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      setToken(parsed.token);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    async function load() {
      const res = await fetch("/api/transactions", { headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        setTransactions(await res.json());
      }
    }
    load();
  }, [token]);

  const income = transactions.filter((item) => item.Type === "Income").reduce((sum, item) => sum + Number(item.Amount || 0), 0);
  const expense = transactions.filter((item) => item.Type === "Expense").reduce((sum, item) => sum + Number(item.Amount || 0), 0);

  return (
    <AppShell title="Reports" subtitle="Review monthly family finances and trends">
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Income</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{income.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{expense.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Net</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(income - expense).toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Transaction summary</CardTitle>
          <CardDescription>Recent financial activity across the household.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {transactions.map((item) => (
            <div key={item.ID} className="flex items-center justify-between rounded-lg border border-zinc-200 p-3">
              <div>
                <p className="font-medium">{item.Description}</p>
                <p className="text-sm text-zinc-500">{item.Category} • {item.Date}</p>
              </div>
              <div className={`font-semibold ${item.Type === "Income" ? "text-emerald-600" : "text-rose-600"}`}>
                {item.Type === "Income" ? "+" : "-"}₹{Number(item.Amount).toLocaleString()}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
