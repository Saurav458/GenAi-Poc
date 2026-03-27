"use client"

import { useEffect } from "react"

export default function RegisterSW() {

    useEffect(() => {
        //      if (
        //   typeof window !== "undefined" &&
        //   "serviceWorker" in navigator &&
        //   process.env.NODE_ENV === "production"
        // )

        if ("serviceWorker" in navigator) {

            navigator.serviceWorker
                .register("/sw.js")
                .then(() => {
                    console.log("Service Worker registered")
                })
                .catch((error) => {
                    console.log("SW registration failed", error)
                })

        }

    }, [])

    return null
}