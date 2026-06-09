import { DynamicField, GeneratedForm } from "@/src/types";

export function parseDataJson(data: any): GeneratedForm {
  const fields: DynamicField[] = [];
  const initialData: Record<string, any> = {};

  function walk(value: any, parentLabel = "") {
    if (Array.isArray(value)) {
      if (value.length > 0) {
        walk(value[0], parentLabel);
      }
      return;
    }

    if (typeof value === "object" && value !== null) {
      for (const key in value) {
        const label = parentLabel
          ? `${parentLabel} ${capitalize(key)}`
          : capitalize(key);

        walk(value[key], label);
      }
      return;
    }

    let fieldType: "text" | "number" | "checkbox" = "text";

    if (typeof value === "number") {
      fieldType = "number";
    }

    if (typeof value === "boolean") {
      fieldType = "checkbox";
    }

    const fieldKey = parentLabel.toLowerCase().replaceAll(" ", "_");

    fields.push({
      key: fieldKey,
      label: parentLabel,
      type: fieldType,
    });

    if (fieldType === "number") {
      initialData[fieldKey] = 0;
    } else if (fieldType === "checkbox") {
      initialData[fieldKey] = false;
    } else {
      initialData[fieldKey] = "";
    }
  }

  walk(data);

  return {
    fields,
    initialData,
  };
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
