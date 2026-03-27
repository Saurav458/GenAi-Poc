import Dexie from "dexie"
import { QualityEvent } from "@/types/event"
export interface ActivityLog {
    id?: number
    message: string
    createdAt: number
}
class AppDB extends Dexie {

    events!: Dexie.Table<QualityEvent, number>
    logs!: Dexie.Table<ActivityLog, number>

    constructor() {

        super("quality-events-db")

        this.version(1).stores({
            events: "++id, synced, createdAt",
            logs: "++id, createdAt"

        })

    }
}

export const db = new AppDB()