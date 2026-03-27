import type { Meta, StoryObj } from "@storybook/react";
import Navbar from "./navbar";
import { ThemeProvider } from "@/theme/theme-provider";
import { useState } from "react";

// 🔹 Mock wrapper for Storybook
const MockThemeWrapper = (Story: any) => {
    const [tenant, setTenant] = useState("");

    const mockValue = {
        tenant,
        changeTenant: (val: string) => {
            console.log("Tenant changed:", val);
            setTenant(val);
        },
    };

    return (
        <ThemeProvider >
            <div className="bg-gray-100 min-h-screen p-4">
                <Story />
            </div>
        </ThemeProvider>
    );
};

const meta: Meta<typeof Navbar> = {
    title: "Layout/Navbar",
    component: Navbar,
    decorators: [MockThemeWrapper], // ✅ inject context
};

export default meta;

type Story = StoryObj<typeof Navbar>;

// 🟢 Default Navbar
export const Default: Story = {};

// 🟡 With Tenant A selected
export const TenantASelected: Story = {
    decorators: [
        (Story) => {
            const mockValue = {
                tenant: "tenantA",
                changeTenant: (val: string) => {
                    console.log("Tenant changed:", val);
                },
            };

            return (
                <ThemeProvider >
                    <Story />
                </ThemeProvider>
            );
        },
    ],
};

// 🔵 With Tenant B selected
export const TenantBSelected: Story = {
    decorators: [
        (Story) => {
            const mockValue = {
                tenant: "tenantB",
                changeTenant: (val: string) => {
                    console.log("Tenant changed:", val);
                },
            };

            return (
                <ThemeProvider >
                    <Story />
                </ThemeProvider>
            );
        },
    ],
};