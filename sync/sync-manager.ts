import { db } from "@/db/dexie-db";
import { addLog } from "@/lib/activity-log";
export async function syncEvents(setSyncing?: (v: boolean) => void) {
    if (setSyncing) setSyncing(true)

    const pending = (await db.events.toArray())
        .filter(event => event.synced === false)
        .sort((a, b) => a.createdAt - b.createdAt)

    for (const event of pending) {

        try {

            await fetch("http://localhost:5000/events", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(event)
            })

            await db.events.update(event.id!, { synced: true })
            await addLog("Event synced successfully")


        } catch (error) {
            await addLog("Sync failed")

            console.log("sync failed", error)
        }

    }
    if (setSyncing) setSyncing(false)

}