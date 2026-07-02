"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [authState, setAuthState] = useState<{ token: string | null; user: any | null }>({ token: null, user: null });
  const [loginForm, setLoginForm] = useState({ username: "admin", password: "admin123" });
  const [dashboard, setDashboard] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    const stored = localStorage.getItem("finance-manager-auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      setAuthState(parsed);
    }
  }, []);

  useEffect(() => {
    if (!authState.token) return;
    fetchDashboard();
    fetchTransactions();
  }, [authState.token]);

  async function fetchDashboard() {
    const res = await fetch("/api/dashboard", {
      headers: { Authorization: `Bearer ${authState.token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setDashboard(data);
      setMessage("");
    }
  }

  async function fetchTransactions() {
    const res = await fetch("/api/transactions", {
      headers: { Authorization: `Bearer ${authState.token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setTransactions(data);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginForm),
    });

    const rawText = await res.text();
    let data: any = {};
    if (rawText) {
      try {
        data = JSON.parse(rawText);
      } catch {
        data = { error: "The server returned an invalid response." };
      }
    }

    if (res.ok) {
      const nextState = { token: data.token, user: data.user };
      localStorage.setItem("finance-manager-auth", JSON.stringify(nextState));
      setAuthState(nextState);
      setMessage("Welcome back!");
    } else {
      setMessage(data.error || "Login failed");
    }
  }

  async function handleSeed() {
    await fetch("/api/seed", { method: "POST" });
    setMessage("Sample data initialized");
    fetchDashboard();
    fetchTransactions();
  }

  function handleLogout() {
    localStorage.removeItem("finance-manager-auth");
    setAuthState({ token: null, user: null });
    setDashboard(null);
    setTransactions([]);
  }

  if (!authState.token) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-800 p-6 text-zinc-100">
        <div className="mx-auto flex max-w-5xl flex-col gap-8">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-2xl">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-emerald-400">Family Finance Manager</p>
            <h1 className="text-4xl font-semibold">Manage family income, spending, budgets, and goals in one place.</h1>
            <p className="mt-4 max-w-2xl text-lg text-zinc-300">This first release uses Excel workbooks for storage and supports a simple authenticated dashboard with transactions and financial summaries.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Card className="border-zinc-800 bg-zinc-900/70 text-zinc-100">
              <CardHeader>
                <CardTitle>Key capabilities</CardTitle>
                <CardDescription className="text-zinc-400">Built from the SRS with an Excel-first architecture.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-zinc-300">
                <div className="rounded-lg border border-zinc-800 p-3">• Secure login using JWT and password hashing</div>
                <div className="rounded-lg border border-zinc-800 p-3">• Dashboard summary with income, spending, and balance</div>
                <div className="rounded-lg border border-zinc-800 p-3">• Excel-backed transaction storage and sample seed data</div>
              </CardContent>
            </Card>
            <form onSubmit={handleLogin} className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-2xl">
              <h2 className="text-2xl font-semibold">Sign in</h2>
              <div className="mt-4 space-y-3">
                <input className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2" value={loginForm.username} onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })} placeholder="Username" />
                <input type="password" className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} placeholder="Password" />
              </div>
              <Button className="mt-4 w-full">Login</Button>
              <Button variant="outline" className="mt-3 w-full border-zinc-700 text-zinc-100" type="button" onClick={handleSeed}>Seed sample data</Button>
              {message ? <p className="mt-3 text-sm text-zinc-400">{message}</p> : null}
            </form>
          </div>
        </div>
      </main>
    );
  }

  return (
    <AppShell title="Finance Dashboard" subtitle="Your family finance snapshot for the current month.">
      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-0 bg-gradient-to-br from-emerald-50 to-emerald-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-emerald-900">Income</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-600">₹{dashboard?.incomeTotal?.toLocaleString() || 0}</div>
            <p className="mt-1 text-xs text-emerald-700">Total earned</p>
          </CardContent>
        </Card>
        <Card className="border-0 bg-gradient-to-br from-rose-50 to-rose-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-rose-900">Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-rose-600">₹{dashboard?.expenseTotal?.toLocaleString() || 0}</div>
            <p className="mt-1 text-xs text-rose-700">Total spent</p>
          </CardContent>
        </Card>
        <Card className="border-0 bg-gradient-to-br from-blue-50 to-blue-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-900">Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${dashboard?.balance >= 0 ? "text-blue-600" : "text-rose-600"}`}>₹{dashboard?.balance?.toLocaleString() || 0}</div>
            <p className="mt-1 text-xs text-blue-700">Net cash flow</p>
          </CardContent>
        </Card>
        <Card className="border-0 bg-gradient-to-br from-violet-50 to-violet-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-violet-900">Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-violet-600">{transactions.length || 0}</div>
            <p className="mt-1 text-xs text-violet-700">Total entries</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">Recent Transactions</CardTitle>
            <CardDescription>Latest family financial activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {transactions.length === 0 ? (
                <p className="text-sm text-zinc-500">No transactions yet</p>
              ) : (
                transactions.slice(0, 8).map((transaction) => (
                  <div key={transaction.ID} className="flex items-center justify-between rounded-lg border border-zinc-200 p-3 hover:bg-zinc-50 transition">
                    <div className="flex items-center gap-3 flex-1">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center ${transaction.Type === "Income" ? "bg-emerald-100" : "bg-rose-100"}`}>
                        <span className={`text-lg ${transaction.Type === "Income" ? "text-emerald-600" : "text-rose-600"}`}>
                          {transaction.Type === "Income" ? "📥" : "📤"}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{transaction.Description}</p>
                        <p className="text-xs text-zinc-500">{transaction.Category} • {transaction.Date}</p>
                      </div>
                    </div>
                    <div className={`text-right font-semibold ${transaction.Type === "Income" ? "text-emerald-600" : "text-rose-600"}`}>
                      {transaction.Type === "Income" ? "+" : "-"}₹{Number(transaction.Amount).toLocaleString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats & Navigation */}
        <div className="space-y-6">
          {/* Module Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Modules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between rounded-lg border border-zinc-200 p-2 hover:bg-zinc-50 cursor-pointer">
                <span className="text-sm font-medium">📊 Budgets</span>
                <span className="text-xs text-zinc-500">Track</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-zinc-200 p-2 hover:bg-zinc-50 cursor-pointer">
                <span className="text-sm font-medium">🎯 Savings</span>
                <span className="text-xs text-zinc-500">Goals</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-zinc-200 p-2 hover:bg-zinc-50 cursor-pointer">
                <span className="text-sm font-medium">💰 Investments</span>
                <span className="text-xs text-zinc-500">Grow</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-zinc-200 p-2 hover:bg-zinc-50 cursor-pointer">
                <span className="text-sm font-medium">🏦 Loans</span>
                <span className="text-xs text-zinc-500">Manage</span>
              </div>
            </CardContent>
          </Card>

          {/* Family Focus */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Family Focus</CardTitle>
              <CardDescription className="text-xs">Key priorities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex gap-2 rounded-lg bg-emerald-50 p-2">
                <span>🏦</span>
                <div>
                  <p className="font-medium text-xs">Emergency Fund</p>
                  <p className="text-xs text-zinc-600">Build safety net</p>
                </div>
              </div>
              <div className="flex gap-2 rounded-lg bg-blue-50 p-2">
                <span>📈</span>
                <div>
                  <p className="font-medium text-xs">Wealth Growth</p>
                  <p className="text-xs text-zinc-600">Invest wisely</p>
                </div>
              </div>
              <div className="flex gap-2 rounded-lg bg-violet-50 p-2">
                <span>📋</span>
                <div>
                  <p className="font-medium text-xs">Track & Analyze</p>
                  <p className="text-xs text-zinc-600">Monitor progress</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
