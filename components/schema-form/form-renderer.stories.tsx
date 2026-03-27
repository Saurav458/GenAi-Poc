import type { Meta, StoryObj } from "@storybook/react";
import FormRenderer from "./form-renderer";
import { useEffect } from "react";

// ✅ Sample schema (same structure as your app)
const sampleSchema = {
    pages: [
        {
            "title": "Inspection Details",
            "sections": [
                {
                    "title": "Event Details",
                    "fields": [
                        {
                            "name": "title",
                            "label": "Event Title",
                            "type": "text",
                            "required": true
                        },
                        {
                            "name": "description",
                            "label": "Description",
                            "type": "textarea"
                        },
                        {
                            "name": "rootCause",
                            "label": "Root Cause",
                            "type": "textarea",
                            "visibleIf": {
                                "field": "severity",
                                "operator": "equals",
                                "value": "High"
                            }
                        },
                        {
                            "name": "severity",
                            "label": "Severity",
                            "type": "select",
                            "options": [
                                "Low",
                                "Medium",
                                "High"
                            ]
                        },
                        {
                            "name": "eventDate",
                            "label": "Event Date",
                            "type": "date"
                        },
                        {
                            "name": "isCritical",
                            "label": "Critical Event",
                            "type": "checkbox"
                        }
                    ]
                }
            ]
        }
    ],
};

const meta: Meta<typeof FormRenderer> = {
    title: "Forms/FormRenderer",
    component: FormRenderer,
};

export default meta;

type Story = StoryObj<typeof FormRenderer>;


//  Default Form

export const Default: Story = {
    args: {
        schema: sampleSchema,
    },
};

//  Validation Error Demo

// This forces submit click automatically (demo purpose)
const ValidationWrapper = (args: any) => {
    useEffect(() => {
        const btn = document.querySelector("button");
        btn?.click(); // simulate submit
    }, []);

    return <FormRenderer {...args} />;
};

export const WithValidationErrors: Story = {
    render: (args) => <ValidationWrapper {...args} />,
    args: {
        schema: sampleSchema,
    },
};

//  Conditional Field Demo

export const ConditionalField: Story = {
    args: {
        schema: sampleSchema,
    },
    parameters: {
        docs: {
            description: {
                story:
                    "Enter age > 18 to see 'City' field appear (visibleIf rule).",
            },
        },
    },
};


//  Pre-filled Form (Advanced Demo)

const PrefilledWrapper = (args: any) => {
    const initialData = {
        name: "Saurav",
        age: 25,
        city: "Bhopal",
    };

    return <FormRenderer {...args} initialData={initialData} />;
};

export const Prefilled: Story = {
    render: (args) => <PrefilledWrapper {...args} />,
    args: {
        schema: sampleSchema,
    },
};