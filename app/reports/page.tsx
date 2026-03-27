"use client"
import { useEffect, useState } from "react"
import { syncEvents } from "@/sync/sync-manager"
import { useNetwork } from "@/hooks/use-network"
import QualityForm from "@/components/offline/quality-form"
import NetworkStatus from "@/components/offline/network-status"
import EventTable from "@/components/offline/event-table"
import ActivityLog from "@/components/offline/actvity-log"
export default function Home() {
  const { online, setSyncing } = useNetwork()
  const [editData, setEditData] = useState(null)

  useEffect(() => {

    if (online) {
      syncEvents(setSyncing)
    }

  }, [online])

  return (

    <main className="max-w-2xl mx-auto p-6 space-y-6">

      <NetworkStatus />

      <QualityForm editData={editData} setEditData={setEditData} />

      <EventTable onEdit={setEditData} />

      <ActivityLog />

    </main>

  )

}