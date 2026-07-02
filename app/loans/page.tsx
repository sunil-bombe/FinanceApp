"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoansPage() {
  const [token, setToken] = useState<string | null>(null);
  const [loans, setLoans] = useState<any[]>([]);
  const [form, setForm] = useState({ bank: "ICICI", principal: "300000", outstanding: "245000", emi: "12000", type: "Home" });

  useEffect(() => {
    const stored = localStorage.getItem("finance-manager-auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      setToken(parsed.token);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    loadLoans();
  }, [token]);

  async function loadLoans() {
    const res = await fetch("/api/loans", { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) {
      setLoans(await res.json());
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    const res = await fetch("/api/loans", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ ...form, bank: "", principal: "", outstanding: "", emi: "", type: "" });
      loadLoans();
    }
  }

  return (
    <AppShell title="Loans" subtitle="Track outstanding loans, EMIs, and repayment progress.">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Add loan</CardTitle>
            <CardDescription>Record home, personal, vehicle, and education loans.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.bank} onChange={(e) => setForm({ ...form, bank: e.target.value })} placeholder="Bank" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} placeholder="Loan type" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.principal} onChange={(e) => setForm({ ...form, principal: e.target.value })} placeholder="Principal" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.outstanding} onChange={(e) => setForm({ ...form, outstanding: e.target.value })} placeholder="Outstanding balance" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.emi} onChange={(e) => setForm({ ...form, emi: e.target.value })} placeholder="EMI" />
              <Button className="w-full">Save loan</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Loan overview</CardTitle>
            <CardDescription>Outstanding balances and monthly EMIs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {loans.length === 0 ? (
              <p className="text-sm text-zinc-500">No loans recorded yet.</p>
            ) : (
              loans.map((item) => (
                <div key={`${item.Bank}-${item.Type}`} className="rounded-lg border border-zinc-200 p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{item.Bank}</p>
                    <p className="text-sm text-zinc-500">{item.Type}</p>
                  </div>
                  <p className="mt-2 text-sm text-zinc-600">Principal: ₹{Number(item.Principal).toLocaleString()}</p>
                  <p className="text-sm text-zinc-600">Outstanding: ₹{Number(item.Outstanding).toLocaleString()}</p>
                  <p className="text-sm font-semibold text-rose-600">EMI: ₹{Number(item.EMI).toLocaleString()}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
