"use client"

import { useEffect, useState } from "react"
import { db } from "@/db/dexie-db"

export default function EventTable({ onEdit }: any) {

    const [events, setEvents] = useState<any[]>([])

    const loadEvents = async () => {

        const all = await db.events.toArray()

        const data = all
            .filter(e => e.isDraft === false)
            .sort((a, b) => b.createdAt - a.createdAt)

        setEvents(data)
    }

    useEffect(() => {
        loadEvents()
        const interval = setInterval(loadEvents, 2000)
        return () => clearInterval(interval)
    }, [])

    const deleteEvent = async (id: number) => {
        await db.events.delete(id)
        loadEvents()
    }

    return (

        <div className="mt-6">

            <h2 className="text-lg font-semibold mb-2">Submittted Events</h2>

            <table className="w-full border text-sm">

                <thead>
                    <tr className="bg-gray-100">
                        <th className="p-2 border">Title</th>
                        <th className="p-2 border">Severity</th>
                        <th className="p-2 border">Status</th>
                        <th className="p-2 border">Synced</th>
                        <th className="p-2 border">Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {events.map(e => (
                        <tr key={e.id}>
                            <td className="border p-2">{e.title}</td>
                            <td className="border p-2">{e.severity}</td>
                            <td className="border p-2">{e.status}</td>
                            <td className="border p-2">
                                {e.synced ? "Yes" : "No"}
                            </td>

                            <td className="border p-2 space-x-2">

                                <button
                                    className="text-blue-600"
                                    onClick={() => onEdit(e)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="text-red-600"
                                    onClick={() => deleteEvent(e.id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>
                    ))}

                </tbody>

            </table>

        </div>

    )
}