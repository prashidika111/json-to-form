"use client";

import * as React from "react";

import JsonUploader from "@/src/components/json_uploader";
import FormRenderer from "@/src/components/form_renderer";

import { DynamicField } from "@/src/types";

export default function HomePage() {
  const [fields, setFields] = React.useState<DynamicField[]>([]);

  const [formData, setFormData] = React.useState<Record<string, any>>({});

  function handleGenerated(
    generatedFields: DynamicField[],
    generatedData: Record<string, any>,
  ) {
    setFields(generatedFields);
    setFormData(generatedData);
  }

  return (
    <main className="min-h-screen bg-zinc-100 p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <h1 className="text-3xl font-bold">JSON file to Form Converter</h1>

        <JsonUploader onGenerated={handleGenerated} />

        <FormRenderer
          fields={fields}
          formData={formData}
          setFormData={setFormData}
        />
      </div>
    </main>
  );
}
