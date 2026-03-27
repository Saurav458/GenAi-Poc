"use client";

import { useState } from "react";
import schemaJson from "@/schemas/inspection-event.json";
import FormRenderer from "@/components/schema-form/form-renderer";

export default function FormsPage() {

  const [schemaText, setSchemaText] = useState(
    JSON.stringify(schemaJson, null, 2)
  )

  const schema = JSON.parse(schemaText)

  return (

    <div className="grid grid-cols-2 gap-6">

      <div>

        <h2 className="font-bold mb-2">Form Editor</h2>

        <textarea
          className="w-full h-[600px] border p-2 font-mono"
          value={schemaText}
          onChange={(e) => setSchemaText(e.target.value)}
        />

      </div>

      <div>

        <h2 className="font-bold mb-2">Form Preview</h2>

        <FormRenderer schema={schema} />

      </div>

    </div>

  )
}