import type { Meta, StoryObj } from "@storybook/react";
import CheckboxField from "./checkbox-field";

const meta: Meta<typeof CheckboxField> = {
    title: "Form Fields/CheckboxField",
    component: CheckboxField,
};

export default meta;

type Story = StoryObj<typeof CheckboxField>;

// 🔹 Mock field config
const field = {
    name: "agree",
    label: "Accept Terms & Conditions",
};

// 🔹 Mock onChange
const handleChange = (name: string, value: boolean) => {
    console.log("Changed:", name, value);
};

// 🟢 1. Unchecked state
export const Unchecked: Story = {
    args: {
        field,
        value: false,
        onChange: handleChange,
    },
};

// 🟢 2. Checked state
export const Checked: Story = {
    args: {
        field,
        value: true,
        onChange: handleChange,
    },
};

// 🟡 3. Interactive (User can click)
export const Interactive: Story = {
    args: {
        field,
        value: false,
        onChange: handleChange,
    },
};