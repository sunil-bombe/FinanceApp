"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function InvestmentsPage() {
  const [token, setToken] = useState<string | null>(null);
  const [investments, setInvestments] = useState<any[]>([]);
  const [form, setForm] = useState({ type: "FD", name: "HDFC FD", purchase: "100000", current: "108500", profit: "8500" });

  useEffect(() => {
    const stored = localStorage.getItem("finance-manager-auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      setToken(parsed.token);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    loadInvestments();
  }, [token]);

  async function loadInvestments() {
    const res = await fetch("/api/investments", { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) {
      setInvestments(await res.json());
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    const res = await fetch("/api/investments", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ ...form, name: "", purchase: "", current: "", profit: "" });
      loadInvestments();
    }
  }

  return (
    <AppShell title="Investments" subtitle="Manage fixed deposits, funds, and family investment holdings.">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Add investment</CardTitle>
            <CardDescription>Track income instruments, mutual funds, and gold holdings.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} placeholder="Investment type" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.purchase} onChange={(e) => setForm({ ...form, purchase: e.target.value })} placeholder="Purchased amount" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.current} onChange={(e) => setForm({ ...form, current: e.target.value })} placeholder="Current value" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.profit} onChange={(e) => setForm({ ...form, profit: e.target.value })} placeholder="Profit" />
              <Button className="w-full">Save investment</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Investment portfolio</CardTitle>
            <CardDescription>Current holdings and returns.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {investments.length === 0 ? (
              <p className="text-sm text-zinc-500">No investments recorded yet.</p>
            ) : (
              investments.map((item) => (
                <div key={`${item.Type}-${item.Name}`} className="rounded-lg border border-zinc-200 p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{item.Name}</p>
                    <p className="text-sm text-zinc-500">{item.Type}</p>
                  </div>
                  <p className="mt-2 text-sm text-zinc-600">Purchased: ₹{Number(item.Purchase).toLocaleString()}</p>
                  <p className="text-sm text-zinc-600">Current: ₹{Number(item.Current).toLocaleString()}</p>
                  <p className="text-sm font-semibold text-emerald-600">Profit: ₹{Number(item.Profit).toLocaleString()}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
