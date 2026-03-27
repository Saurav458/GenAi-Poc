"use client";

import { useEffect, useRef, useState } from "react";

export function useNetwork() {
    const [online, setOnline] = useState(false);
    const [serverAvailable, setServerAvailable] = useState(false);
    const [syncing, setSyncing] = useState(false);
    const [checking, setChecking] = useState(true);
    const controllerRef = useRef<AbortController | null>(null);

    // ✅ fetch with timeout
    const fetchWithTimeout = async (url: string, timeout = 3000) => {
        if (controllerRef.current) {
            controllerRef.current.abort(); // cancel previous request
        }

        const controller = new AbortController();
        controllerRef.current = controller;

        const timer = setTimeout(() => controller.abort(), timeout);

        try {
            const res = await fetch(url, {
                method: "GET", // ✅ better for health check
                signal: controller.signal,
                cache: "no-store",
            });

            clearTimeout(timer);
            return res;
        } catch (err) {
            clearTimeout(timer);
            throw err;
        }
    };

    const checkConnection = async () => {
        // ✅ Step 1: Internet check
        if (!navigator.onLine) {
            setOnline(false);
            setServerAvailable(false);
            return;
        }

        setOnline(true);

        try {
            // ✅ Step 2: Backend health check (fast + lightweight)
            const res = await fetchWithTimeout(
                "http://localhost:5000/health" // 👈 create this API
            );
            setServerAvailable(res.ok);
        } catch {
            setServerAvailable(false);
        }
    };

    // const checkConnection = async () => {
    //     setChecking(true);

    //     try {
    //         const res = await fetchWithTimeout(
    //             "http://localhost:5000/health"
    //         );

    //         if (res.ok) {
    //             setOnline(true);
    //             setServerAvailable(true);
    //         } else {
    //             setOnline(false);
    //             setServerAvailable(false);
    //         }
    //     } catch {
    //         setOnline(false);
    //         setServerAvailable(false);
    //     } finally {
    //         setChecking(false);
    //     }
    // };
    useEffect(() => {
        checkConnection(); // initial

        const handleOnline = () => checkConnection();

        const handleOffline = () => {
            if (controllerRef.current) controllerRef.current.abort();
            setOnline(false);
            setServerAvailable(false);
        };

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        // ✅ Poll only when online
        const interval = setInterval(() => {
            if (navigator.onLine) {
                checkConnection();
            }
        }, 5000);

        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
            clearInterval(interval);
            if (controllerRef.current) controllerRef.current.abort();
        };
    }, []);

    return {
        online,
        serverAvailable,
        syncing,
        setSyncing,
        checking
    };
}