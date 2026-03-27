import { db } from "@/db/dexie-db";
export async function addLog(message: string) {

    await db.logs.add({
        message,
        createdAt: Date.now()
    })

}