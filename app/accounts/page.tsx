"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AccountsPage() {
  const [token, setToken] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [form, setForm] = useState({ account: "Bank", balance: "185000", type: "Bank" });

  useEffect(() => {
    const stored = localStorage.getItem("finance-manager-auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      setToken(parsed.token);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    loadAccounts();
  }, [token]);

  async function loadAccounts() {
    const res = await fetch("/api/accounts", { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) {
      setAccounts(await res.json());
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    const res = await fetch("/api/accounts", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ ...form, account: "", balance: "", type: "" });
      loadAccounts();
    }
  }

  return (
    <AppShell title="Accounts" subtitle="Manage wallets, bank accounts, and payment sources.">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Add account</CardTitle>
            <CardDescription>Define cash, bank, UPI, and wallet balances.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.account} onChange={(e) => setForm({ ...form, account: e.target.value })} placeholder="Account name" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} placeholder="Type" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.balance} onChange={(e) => setForm({ ...form, balance: e.target.value })} placeholder="Balance" />
              <Button className="w-full">Save account</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account balances</CardTitle>
            <CardDescription>Current funds across payment sources.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {accounts.length === 0 ? (
              <p className="text-sm text-zinc-500">No accounts added yet.</p>
            ) : (
              accounts.map((item) => (
                <div key={`${item.Account}-${item.Type}`} className="rounded-lg border border-zinc-200 p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{item.Account}</p>
                    <p className="text-sm text-zinc-500">{item.Type}</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold">₹{Number(item.Balance).toLocaleString()}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
