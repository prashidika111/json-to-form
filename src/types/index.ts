export interface DynamicField {
  key: string;
  label: string;
  type: "text" | "number" | "checkbox";
}

export interface GeneratedForm {
  fields: DynamicField[];
  initialData: Record<string, any>;
}
