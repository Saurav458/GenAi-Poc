"use client";

import { useState } from "react";
import { Button } from "../ui/button";
export default function SuggestionPanel({
    suggestions,
    form,
    setForm,
}: any) {
    const [hiddenFields, setHiddenFields] = useState<string[]>([]);

    const log = async (data: any) => {
        await fetch("http://localhost:5000/api/log", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });
    };

    const handleAccept = (field: string) => {
        setForm({
            ...form,
            [field]: suggestions.result.values[field],
        });

        log({
            field,
            action: "accepted",
            value: suggestions.result.values[field],
        });
    };

    const handleReject = (field: string) => {
        setHiddenFields((prev) => [...prev, field]);

        log({
            field,
            action: "rejected",
            value: suggestions.result.values[field],
        });
    };

    return (
        <div className="border p-4 bg-gray-50 mt-4 rounded">
            <h3 className="font-bold mb-2">AI Suggestions</h3>

            {Object.keys(suggestions.result.values || {})
                .filter((field) => !hiddenFields.includes(field))
                .map((field) => (
                    <div key={field} className="flex justify-between mb-3">
                        <div>
                            <p>
                                <b>{field}:</b> {suggestions.result.values[field]}
                            </p>
                            <p className="text-sm text-gray-500">
                                {suggestions.result.explanations[field]}
                            </p>
                        </div>

                        <div className="space-x-2">
                            <Button
                                onClick={() => handleAccept(field)}
                            >
                                Accept
                            </Button>
                            <Button
                                onClick={() => handleReject(field)}
                            >
                                Reject
                            </Button>
                        </div>
                    </div>
                ))}
        </div>
    );
}