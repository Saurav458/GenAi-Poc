"use client";

import { Menu, Bell, User, Sparkles } from "lucide-react";
import { useTheme } from "@/theme/theme-provider";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
    const { changeTenant, tenant } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);
    if (!mounted) return null;

    return (
        <div className="h-14 border-b bg-white/80 backdrop-blur flex items-center justify-between px-6 sticky top-0 z-50">

            {/* Left */}
            <div className="flex items-center gap-3">
                {/* <button
                    onClick={onToggle}
                    className="p-2 rounded-md hover:bg-muted transition"
                >
                    <Menu size={18} />
                </button> */}

                <span className="font-semibold text-lg tracking-tight">
                    Inspection
                </span>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">

                <button className="p-2 rounded-lg hover:bg-muted transition">
                    <Bell size={18} />
                </button>

                <Link
                    href="/suggestions"
                    className="flex items-center gap-1 text-sm text-primary font-medium hover:underline"
                >
                    <Sparkles size={16} />
                    AI
                </Link>

                <select
                    value={tenant ?? ""}
                    onChange={(e) => changeTenant(e.target.value)}
                    className="border rounded-md px-2 py-1 text-sm bg-background"
                >
                    <option value="">Default</option>
                    <option value="tenantA">Client A</option>
                    <option value="tenantB">Client B</option>
                </select>

                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted cursor-pointer transition">
                    <User size={18} />
                    <span className="text-sm font-medium">Profile</span>
                </div>
            </div>
        </div>
    );
}