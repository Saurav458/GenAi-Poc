"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <div
      className="w-60 h-screen p-4"
      style={{
        backgroundColor: "var(--sidebar-bg)",
        color: "var(--sidebar-text)",
        borderRadius: "var(--border-radius)",
        border: "var(--border)",

      }}
    >
      {/* // implement tailwind css only keep code consistent */}
      {/* <div className="bg-[var(--sidebar-bg)] text-[var(--sidebar-text)]"></div> */}
      <h2 className="font-bold mb-6">Menu</h2>

      <div className="flex flex-col gap-3">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/forms">Forms</Link>
        <Link href="/reports">Reports</Link>
        <Link href="/suggestions">Ai Suggestions</Link>
      </div>
    </div>
  );
}