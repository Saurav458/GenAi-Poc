"use client"

import { useEffect, useState } from "react"
import { db } from "@/db/dexie-db"
import { addLog } from "@/lib/activity-log"
import { syncEvents } from "@/sync/sync-manager"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export default function QualityForm({ editData, setEditData }: any) {

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [severity, setSeverity] = useState("Low")
    const [status, setStatus] = useState("Open")

    const [draftId, setDraftId] = useState<number | null>(null)
    const [editId, setEditId] = useState<number | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    // 🔹 Load draft on refresh
    useEffect(() => {
        const loadDraft = async () => {

            const all = await db.events.toArray()

            const draft = all
                .filter(e => e.isDraft === true)
                .sort((a, b) => b.createdAt - a.createdAt)[0]

            if (draft) {
                setTitle(draft.title || "")
                setDescription(draft.description || "")
                setSeverity(draft.severity || "Low")
                setStatus(draft.status || "Open")
                setDraftId(draft.id!)
            }
        }

        loadDraft()
    }, [])

    // 🔹 Handle edit from table
    useEffect(() => {

        if (editData) {

            setTitle(editData.title)
            setDescription(editData.description)
            setSeverity(editData.severity)
            setStatus(editData.status)

            setEditId(editData.id)
        }

    }, [editData])

    // 🔹 Auto draft save (update single draft)
    useEffect(() => {

        if (isSubmitting || editId) return

        const timer = setTimeout(async () => {

            if (!title && !description) return

            if (draftId) {
                await db.events.update(draftId, {
                    title,
                    description,
                    severity,
                    status
                })
            } else {
                const id = await db.events.add({
                    title,
                    description,
                    severity,
                    status,
                    isDraft: true,
                    synced: false,
                    createdAt: Date.now()
                })
                setDraftId(id)
            }

            await addLog("Draft saved")

        }, 800)

        return () => clearTimeout(timer)

    }, [title, description, severity, status])

    // 🔹 Submit / Update
    const submitEvent = async () => {

        if (!title || !description) {
            alert("Title and Description are required")
            return
        }

        if (isSubmitting) return

        setIsSubmitting(true)

        try {

            // 🔹 Edit existing record
            if (editId) {

                await db.events.update(editId, {
                    title,
                    description,
                    severity,
                    status,
                    synced: false
                })

                await addLog("Event updated")

                setEditId(null)
                setEditData(null)

            } else {

                // 🔹 Remove draft before submit
                if (draftId) {
                    await db.events.delete(draftId)
                    setDraftId(null)
                }

                await db.events.add({
                    title,
                    description,
                    severity,
                    status,
                    isDraft: false,
                    synced: false,
                    createdAt: Date.now()
                })

                await addLog("Event submitted")
            }

            if (navigator.onLine) {
                await syncEvents()
            }

            // reset form
            setTitle("")
            setDescription("")

        } catch (error) {

            console.error(error)

        } finally {

            setTimeout(() => setIsSubmitting(false), 1000)

        }
    }

    return (

        <div className="border rounded-lg p-4 space-y-4 bg-white shadow-sm">

            <h2 className="text-lg font-semibold">
                {editId ? "Edit Event" : "Quality Event"}
            </h2>

            <Input
                placeholder="Title *"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <Textarea
                placeholder="Description *"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <div className="flex gap-3">

                <select
                    className="border rounded p-2"
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <select
                    className="border rounded p-2"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option>Open</option>
                    <option>Closed</option>
                </select>

            </div>

            <Button onClick={submitEvent} disabled={isSubmitting}>
                {isSubmitting
                    ? "Processing..."
                    : editId
                        ? "Update"
                        : "Submit"}
            </Button>

        </div>
    )
}