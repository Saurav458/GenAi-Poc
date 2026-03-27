import type { Meta, StoryObj } from "@storybook/react";
import Sidebar from "./sidebar";

// ✅ Fix for Next.js Link in Storybook
import * as NextLink from "next/link";

const meta: Meta<typeof Sidebar> = {
    title: "Layout/Sidebar",
    component: Sidebar,
};

export default meta;

type Story = StoryObj<typeof Sidebar>;

// 🟢 Default Sidebar
export const Default: Story = {
    render: () => (
        <div className="flex">
            <Sidebar />
            <div className="p-6">Main Content Area</div>
        </div>
    ),
};