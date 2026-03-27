import { Textarea } from "@/components/ui/textarea";

export default function TextareaField({ field, value, onChange }: any) {
  return (
    <div className="flex flex-col gap-1">
      <label>{field.label}</label>
      <Textarea
        value={value || ""}
        onChange={(e) => onChange(field.name, e.target.value)}
      />
    </div>
  );
}