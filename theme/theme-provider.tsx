"use client";

import { createContext, useContext, useEffect, useState } from "react";

import tenantA from "./tenants/tenantA.json";
import tenantB from "./tenants/tenantB.json";

const themes: any = {
    tenantA,
    tenantB
};

const ThemeContext = createContext<any>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {

    const [tenant, setTenant] = useState<string | null>(null);
    useEffect(() => {
        const savedTenant = localStorage.getItem("selectedTenant");

        if (savedTenant) {
            setTenant(savedTenant);
        }
    }, []);

    useEffect(() => {
        const root = document.documentElement;

        if (!tenant) {

            root.style.setProperty("--sidebar-bg", "white");
            root.style.setProperty("--sidebar-text", "black");
            root.style.setProperty("--border-radius", "10px");
            root.style.setProperty("--border", "1px solid black");

            localStorage.removeItem("selectedTenant");
            return;
        }
        const theme = themes[tenant];
        root.style.setProperty("--sidebar-bg", theme.colors.sidebarBg);
        root.style.setProperty("--sidebar-text", theme.colors.sidebarText);
        // root.style.setProperty("--border-radius", null);

        localStorage.setItem("selectedTenant", tenant);

    }, [tenant]);

    console.log("45tenenay", tenant)
    const changeTenant = (name: string) => {
        if (!name) {
            setTenant(null)
            return
        }


        setTenant(name);
    };

    return (
        <ThemeContext.Provider value={{ tenant, changeTenant }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}