import type { Meta, StoryObj } from "@storybook/react";
import TextField from "./text-field";

const meta: Meta<typeof TextField> = {
    title: "Form Fields/TextField",
    component: TextField,
};

export default meta;

type Story = StoryObj<typeof TextField>;

// 🔹 Mock field config
const field = {
    name: "name",
    label: "Full Name",
};

// 🔹 Mock onChange handler
const handleChange = (name: string, value: string) => {
    console.log("Changed:", name, value);
};

// 🟢 1. Empty field
export const Empty: Story = {
    args: {
        field,
        value: "",
        onChange: handleChange,
    },
};

// 🟢 2. Prefilled value
export const Prefilled: Story = {
    args: {
        field,
        value: "Saurav Jain",
        onChange: handleChange,
    },
};

// 🟡 3. Interactive typing
export const Interactive: Story = {
    args: {
        field,
        value: "",
        onChange: handleChange,
    },
};