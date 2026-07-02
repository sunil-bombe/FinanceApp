"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function IncomePage() {
  const [token, setToken] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [form, setForm] = useState({ date: "2026-07-02", category: "Salary", amount: "50000", account: "Bank", description: "Monthly salary" });
  const [message, setMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("finance-manager-auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      setToken(parsed.token);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    loadTransactions();
  }, [token]);

  async function loadTransactions() {
    try {
      const res = await fetch("/api/transactions", { headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        const data = await res.json();
        setTransactions(data.filter((item: any) => item.Type === "Income"));
      }
    } catch (error) {
      setMessage("Error loading transactions");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.date || !form.category || !form.amount) {
      setMessage("Please fill all required fields");
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...form, type: "Income" }),
      });
      if (res.ok) {
        setMessage("Income recorded successfully");
        setForm({ date: "2026-07-02", category: "Salary", amount: "", account: "Bank", description: "" });
        await loadTransactions();
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Failed to save income");
      }
    } catch (error) {
      setMessage("Error saving income");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AppShell title="Income" subtitle="Log recurring and one-off family income">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Add income</CardTitle>
            <CardDescription>Capture salary, freelance revenue, and other inflows.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input type="date" className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Category" required />
              <input type="number" className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="Amount" required />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.account} onChange={(e) => setForm({ ...form, account: e.target.value })} placeholder="Account" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" />
              <Button className="w-full" disabled={isLoading}>{isLoading ? "Saving..." : "Save income"}</Button>
              {message && <p className={`text-sm ${message.includes("successfully") ? "text-emerald-600" : "text-rose-600"}`}>{message}</p>}
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Income history</CardTitle>
            <CardDescription>Latest inflows entered for the family budget.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {transactions.length === 0 ? <p className="text-sm text-zinc-500">No income entries yet.</p> : transactions.map((item) => (
              <div key={item.ID} className="flex items-center justify-between rounded-lg border border-zinc-200 p-3">
                <div>
                  <p className="font-medium">{item.Description}</p>
                  <p className="text-sm text-zinc-500">{item.Category} • {item.Date}</p>
                </div>
                <div className="text-right font-semibold text-emerald-600">₹{Number(item.Amount).toLocaleString()}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
