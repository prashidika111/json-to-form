"use client";

import { DynamicField } from "@/src/types";

interface FormRendererProps {
  fields: DynamicField[];
  formData: Record<string, any>;
  setFormData: React.Dispatch<React.SetStateAction<Record<string, any>>>;
}

export default function FormRenderer({
  fields,
  formData,
  setFormData,
}: FormRendererProps) {
  function updateValue(key: string, value: any) {
    setFormData({
      ...formData,
      [key]: value,
    });
  }

  if (fields.length === 0) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center">
        Upload a JSON file to convert to a form
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-bold">Converted Form</h2>

        <div className="space-y-4">
          {fields.map((field) => (
            <div key={field.key}>
              <label className="mb-1 block font-medium">{field.label}</label>

              {field.type === "text" && (
                <input
                  className="w-full rounded-md border p-2"
                  value={formData[field.key]}
                  onChange={(e) => updateValue(field.key, e.target.value)}
                />
              )}

              {field.type === "number" && (
                <input
                  type="number"
                  className="w-full rounded-md border p-2"
                  value={formData[field.key]}
                  onChange={(e) =>
                    updateValue(field.key, Number(e.target.value))
                  }
                />
              )}

              {field.type === "checkbox" && (
                <input
                  type="checkbox"
                  checked={formData[field.key]}
                  onChange={(e) => updateValue(field.key, e.target.checked)}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-zinc-950 p-4 text-white">
        <h3 className="mb-2 font-bold">Current Form Data</h3>

        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
}
