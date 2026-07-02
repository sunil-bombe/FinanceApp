"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  const [token, setToken] = useState<string | null>(null);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    const stored = localStorage.getItem("finance-manager-auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      setToken(parsed.token);
    }
  }, []);

  async function handleExport() {
    if (!token) return;
    const res = await fetch("/api/export", { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) {
      setMessage("Failed to export data.");
      return;
    }

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "finance-manager-export.json";
    anchor.click();
    URL.revokeObjectURL(url);
    setMessage("Data exported successfully.");
  }

  async function handleImport(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !importFile) {
      setMessage("Please select a JSON file first.");
      return;
    }

    const text = await importFile.text();
    try {
      const payload = JSON.parse(text);
      const res = await fetch("/api/import", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setMessage("Data imported successfully.");
      } else {
        setMessage("Import failed. Check file contents and try again.");
      }
    } catch (error) {
      setMessage("Invalid JSON file.");
    }
  }

  return (
    <AppShell title="Settings" subtitle="Export, import, and configure your family finance manager.">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Data export</CardTitle>
            <CardDescription>Download an archive of all ledger and user data.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={handleExport} className="w-full">Export all data</Button>
            <p className="text-sm text-zinc-500">Exports the current spreadsheets as a JSON archive for backup or offline review.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data import</CardTitle>
            <CardDescription>Restore data from a supported JSON export file.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <input type="file" accept="application/json" onChange={(event) => setImportFile(event.target.files?.[0] ?? null)} className="w-full rounded-lg border border-zinc-300 bg-white p-2" />
            <Button onClick={handleImport} className="w-full">Import data</Button>
            {message ? <p className="text-sm text-zinc-500">{message}</p> : null}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
