"use client";

import { useTheme } from "@/theme/theme-provider";

export default function Navbar() {
    const { changeTenant,tenant } = useTheme();

    return (
        <div className="w-full h-14 border-b flex items-center justify-between px-6">
            <div className="font-bold">My App</div>

            <div className="flex gap-4 items-center" style={{ display: "flex", gap: "20px" }}>
                <button style={{ color: "blue" }}>🔔</button>
                <button style={{ color: "blue" }}>Submit</button>

                <button>🤖 AI</button>

                <select
                    value={tenant ?? ""}
                    onChange={(e) => changeTenant(e.target.value)}
                    className="border p-1"
                >
                    <option value="">Default Theme</option>
                    <option value="tenantA">Client A</option>
                    <option value="tenantB">Client  B</option>
                </select>

                <div>👤</div>
            </div>
        </div>
    );
}