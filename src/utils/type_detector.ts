import { parseSchemaJson } from "./schema_converter";
import { parseDataJson } from "./data_converter";

export function detectAndParse(data: any) {
  const isSchemaJson =
    data.$schema || data.properties || data.type === "object";

  if (isSchemaJson) {
    return parseSchemaJson(data);
  }

  return parseDataJson(data);
}
