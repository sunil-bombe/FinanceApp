"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function UsersPage() {
  const [token, setToken] = useState<string | null>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "Family Member", username: "member", password: "member123", role: "Member" });

  useEffect(() => {
    const stored = localStorage.getItem("finance-manager-auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      setToken(parsed.token);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    loadUsers();
  }, [token]);

  async function loadUsers() {
    const res = await fetch("/api/users", { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) {
      setUsers(await res.json());
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ ...form, name: "", username: "", password: "", role: "Member" });
      loadUsers();
    }
  }

  return (
    <AppShell title="Users" subtitle="Manage family members and application access roles.">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Add user</CardTitle>
            <CardDescription>Create a new family member or admin account.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
              <input className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Username" />
              <input type="password" className="w-full rounded-lg border border-zinc-300 px-3 py-2" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password" />
              <select className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option>Member</option>
                <option>Admin</option>
              </select>
              <Button className="w-full">Save user</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Family members</CardTitle>
            <CardDescription>Registered users and roles.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {users.length === 0 ? (
              <p className="text-sm text-zinc-500">No user accounts found.</p>
            ) : (
              users.map((user) => (
                <div key={user.UserID} className="rounded-lg border border-zinc-200 p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{user.Name}</p>
                      <p className="text-sm text-zinc-500">{user.Username}</p>
                    </div>
                    <span className="rounded-full bg-zinc-100 px-2 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-700">{user.Role}</span>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
