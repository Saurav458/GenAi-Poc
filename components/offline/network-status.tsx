"use client";

import { useNetwork } from "@/hooks/use-network";

export default function NetworkStatus() {
    const { online, serverAvailable, syncing, checking } = useNetwork();
    console.log("serviceavaibale", serverAvailable, online)
    // 🔄 Syncing (highest priority)
    if (syncing) {
        return (
            <div className="bg-yellow-500 text-white text-center p-2 text-sm">
                Syncing data...
            </div>
        );
    }
    // if (checking) {
    //     return <div>Checking connection...</div>;
    // }
    // 🔴 No internet
    if (!online) {
        return (
            <div className="bg-red-500 text-white text-center p-2 text-sm">
                You are offline. Data will sync when connection returns.
            </div>
        );
    }

    // 🟡 Internet OK but backend down
    if (online && !serverAvailable) {
        return (
            <div className="bg-orange-500 text-white text-center p-2 text-sm">
                Server unavailable. Working in offline mode.
            </div>
        );
    }

    // 🟢 Everything OK
    return (
        <div className="bg-green-600 text-white text-center p-2 text-sm">
            sauravjain123
        </div>
    );
}