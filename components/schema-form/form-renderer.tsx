"use client";

import FieldFactory from "./field-factory";
import { useState } from "react";
import { evaluateRule } from "@/lib/rules-engine";
import { validateField } from "@/lib/validation-engine";

export default function FormRenderer({ schema, initialData = {} }: any) {

    const [formData, setFormData] = useState<any>(initialData);
    const [errors, setErrors] = useState<any>({});

    const handleChange = (name: string, value: any) => {

        setFormData((prev: any) => ({
            ...prev,
            [name]: value
        }));
    };

    function validateForm(fields: any[]) {

        const newErrors: any = {};

        fields.forEach((field) => {

            const error = validateField(field, formData[field.name]);

            if (error) {
                newErrors[field.name] = error;
            }

        });

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    function handleSubmit() {

        const allFields: any[] = [];

        schema.pages.forEach((page: any) => {
            page.sections.forEach((section: any) => {
                section.fields.forEach((field: any) => {
                    allFields.push(field);
                });
            });
        });

        const isValid = validateForm(allFields);

        if (isValid) {
            console.log("Form Submitted Successfully:", formData);
            alert("Form submitted successfully!");
        }
    }

    return (

        <div className="flex flex-col gap-6">

            {schema.pages.map((page: any) => (

                <div key={page.title}>

                    <h2 className="text-xl font-bold">{page.title}</h2>

                    {page.sections.map((section: any) => (

                        <div key={section.title} className="flex flex-col gap-4 mt-4">

                            <h3 className="font-semibold">{section.title}</h3>

                            {section.fields.map((field: any) => {

                                const visible = evaluateRule(field.visibleIf, formData);

                                if (!visible) return null;

                                return (
                                    <div key={field.name} className="flex flex-col gap-1">

                                        <FieldFactory
                                            field={field}
                                            value={formData[field.name]}
                                            onChange={handleChange}
                                        />

                                        {errors[field.name] && (
                                            <p className="text-red-500 text-sm">
                                                {errors[field.name]}
                                            </p>
                                        )}

                                    </div>
                                );

                            })}

                        </div>

                    ))}

                </div>

            ))}

            <div className="mt-4">
                <button
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    onClick={handleSubmit}
                >
                    Submit
                </button>
            </div>

        </div>

    );
}