"use client"

import { useEffect, useState } from "react"
import { db } from "@/db/dexie-db"

export default function ActivityLog() {

    const [logs, setLogs] = useState<any[]>([])

    const loadLogs = async () => {

        const all = await db.logs.toArray()

        const latest = all
            .sort((a, b) => b.createdAt - a.createdAt)
            .slice(0, 10)

        setLogs(latest)
    }

    useEffect(() => {
        loadLogs()
        const interval = setInterval(loadLogs, 2000)
        return () => clearInterval(interval)
    }, [])

    const clearLogs = async () => {
        await db.logs.clear()
        loadLogs()
    }

    return (

        <div className="mt-6">

            <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-semibold">Activity Log (latest 10 logs) </h2>

                <button
                    className="text-sm text-red-500"
                    onClick={clearLogs}
                >
                    Clear
                </button>
            </div>

            <div className="border rounded p-3 h-40 overflow-y-auto bg-gray-50 text-sm">

                {logs.length === 0 && (
                    <p className="text-gray-400">No logs</p>
                )}

                {logs.map((log) => (
                    <div key={log.id} className="mb-1">
                        • {log.message}
                    </div>
                ))}

            </div>

        </div>
    )
}