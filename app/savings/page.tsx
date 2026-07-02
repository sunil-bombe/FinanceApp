"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SavingsPage() {
  const [token, setToken] = useState<string | null>(null);
  const [savings, setSavings] = useState<any[]>([]);
  const [form, setForm] = useState({ goal: "Vacation", target: "50000", current: "24000", status: "Active", dueDate: "2026-12-31" });

  useEffect(() => {
    const stored = localStorage.getItem("finance-manager-auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      setToken(parsed.token);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    loadSavings();
  }, [token]);

  async function loadSavings() {
    const res = await fetch("/api/savings", { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) {
      setSavings(await res.json());
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/savings", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ ...form, goal: "", target: "", current: "", status: "Active", dueDate: "" });
      loadSavings();
    }
  }

  return (
    <AppShell title="Savings" subtitle="Track family goals and progress toward them">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Add goal</CardTitle>
            <CardDescription>Create a new savings target.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} placeholder="Goal" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} placeholder="Target" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.current} onChange={(e) => setForm({ ...form, current: e.target.value })} placeholder="Current amount" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} placeholder="Status" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} placeholder="Due date" />
              <Button className="w-full">Save goal</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Goal progress</CardTitle>
            <CardDescription>Monitor each family savings milestone.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {savings.map((item) => (
              <div key={item.Goal} className="rounded-lg border border-zinc-200 p-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{item.Goal}</p>
                  <p className="text-sm text-zinc-500">{item.Status}</p>
                </div>
                <p className="mt-2 text-sm text-zinc-600">₹{Number(item.Current).toLocaleString()} / ₹{Number(item.Target).toLocaleString()}</p>
                <div className="mt-2 h-2 rounded-full bg-zinc-100">
                  <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${Math.min(100, (Number(item.Current) / Number(item.Target)) * 100)}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
