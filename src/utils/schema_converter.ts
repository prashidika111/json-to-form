import { DynamicField, GeneratedForm } from "@/src/types";

export function parseSchemaJson(data: any): GeneratedForm {
  const fields: DynamicField[] = [];
  const initialData: Record<string, any> = {};

  if (!data.properties) {
    return {
      fields,
      initialData,
    };
  }

  for (const key in data.properties) {
    const property = data.properties[key];

    let fieldType: "text" | "number" | "checkbox" = "text";

    if (property.type === "number" || property.type === "integer") {
      fieldType = "number";
    }

    if (property.type === "boolean") {
      fieldType = "checkbox";
    }

    const label = property.title || key;

    fields.push({
      key,
      label,
      type: fieldType,
    });

    if (fieldType === "number") {
      initialData[key] = 0;
    } else if (fieldType === "checkbox") {
      initialData[key] = false;
    } else {
      initialData[key] = "";
    }
  }

  return {
    fields,
    initialData,
  };
}
