"use client";

import { useState } from "react";
import SuggestionPanel from "./SuggestionPanel";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function UserForm() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        city: "",
        profession: "",
    });
    const isFormValid = Object.values(form).every(
        (value) => value.trim() !== ""
    );

    const [suggestions, setSuggestions] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const handleSuggest = async () => {
        setLoading(true);

        try {
            const res = await fetch("http://localhost:5000/api/ai/suggest", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
            });

            const data = await res.json();
            setSuggestions(data);
        } catch {
            alert("AI service failed");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = () => {
        console.log("Final Form Data:", form);
        alert("Form submitted successfully!");
    };

    return (
        <div className="max-w-xl mx-auto space-y-4">

            <h1 className="text-xl font-bold">User Profile Form</h1>
            <p className="text-xs text-gray-400">Powered by AI</p>

            {Object.keys(form).map((field) => (
                <Input
                    key={field}
                    placeholder={field}
                    required
                    value={(form as any)[field]}
                    onChange={(e) =>
                        setForm({ ...form, [field]: e.target.value })
                    }
                />
            ))}

            <Button onClick={handleSuggest} disabled={loading}>
                {loading ? "Loading..." : "Suggest Values"}
            </Button>

            {suggestions && (
                <SuggestionPanel
                    suggestions={suggestions}
                    form={form}
                    setForm={setForm}
                />
            )}

            <Button onClick={handleSubmit} disabled={!isFormValid} >
                Submit Form
            </Button>
        </div>
    );
}