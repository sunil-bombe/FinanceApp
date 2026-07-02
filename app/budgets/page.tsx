"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function BudgetsPage() {
  const [token, setToken] = useState<string | null>(null);
  const [budgets, setBudgets] = useState<any[]>([]);
  const [form, setForm] = useState({ month: "2026-07", category: "Food", budget: "15000" });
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
    loadBudgets();
  }, [token]);

  async function loadBudgets() {
    try {
      const res = await fetch("/api/budgets", { headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        setBudgets(await res.json());
      } else {
        setMessage("Failed to load budgets");
      }
    } catch (error) {
      setMessage("Error loading budgets");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.month || !form.category || !form.budget) {
      setMessage("All fields are required");
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch("/api/budgets", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setMessage("Budget saved successfully");
        setForm({ month: "2026-07", category: "", budget: "" });
        await loadBudgets();
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Failed to save budget");
      }
    } catch (error) {
      setMessage("Error saving budget");
    } finally {
      setIsLoading(false);
    }
  }

  const totalBudget = budgets.reduce((sum, item) => sum + Number(item.Budget || 0), 0);
  const totalSpent = budgets.reduce((sum, item) => sum + Number(item.Spent || 0), 0);
  const totalRemaining = totalBudget - totalSpent;

  return (
    <AppShell title="Budgets" subtitle="Set monthly spending limits and track actual usage">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <CardHeader>
            <CardTitle>Create budget</CardTitle>
            <CardDescription>Plan monthly category limits for the family.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input type="month" className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} required />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Category" required />
              <input type="number" className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} placeholder="Budget amount" required />
              <Button className="w-full" disabled={isLoading}>{isLoading ? "Saving..." : "Save budget"}</Button>
              {message && <p className={`text-sm ${message.includes("successfully") ? "text-emerald-600" : "text-rose-600"}`}>{message}</p>}
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Budget cap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">₹{totalBudget.toLocaleString()}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Spent</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-rose-600">₹{totalSpent.toLocaleString()}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Remaining</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-emerald-600">₹{totalRemaining.toLocaleString()}</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Budget usage</CardTitle>
              <CardDescription>Monthly category caps with live remaining balance.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {budgets.length === 0 ? (
                <p className="text-sm text-zinc-500">No budgets created yet.</p>
              ) : budgets.map((item) => (
                <div key={`${item.Month}-${item.Category}`} className="rounded-lg border border-zinc-200 p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{item.Category}</p>
                      <p className="text-sm text-zinc-500">{item.Month}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-zinc-900">₹{Number(item.Budget).toLocaleString()}</p>
                      <p className="text-sm text-zinc-500">Remaining ₹{Number(item.Remaining).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-zinc-100">
                    <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${item.Progress}%` }} />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm text-zinc-500">
                    <span>Spent ₹{Number(item.Spent).toLocaleString()}</span>
                    <span>{item.Progress}% used</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

