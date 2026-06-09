"use client";

import { useState } from "react";
import { detectAndParse } from "@/src/utils/type_detector";
import { DynamicField } from "@/src/types";

interface JsonUploaderProps {
  onGenerated: (
    fields: DynamicField[],
    initialData: Record<string, any>,
  ) => void;
}

export default function JsonUploader({ onGenerated }: JsonUploaderProps) {
  const [fileName, setFileName] = useState("");

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    setFileName(file.name);

    try {
      const text = await file.text();

      const jsonData = JSON.parse(text);

      const result = detectAndParse(jsonData);

      onGenerated(result.fields, result.initialData);
    } catch {
      alert("Invalid JSON file");
    }
  }

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-bold">Upload JSON File</h2>

      <div className="flex items-center gap-4">
        <label
          htmlFor="json-upload"
          className="cursor-pointer rounded-full bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700"
        >
          Upload JSON
        </label>

        <span className="text-sm text-zinc-500">
          {fileName || "No file selected"}
        </span>
      </div>

      <input
        id="json-upload"
        type="file"
        accept=".json"
        onChange={handleUpload}
        className="hidden"
      />
    </div>
  );
}
