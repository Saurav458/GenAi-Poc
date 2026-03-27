import { Checkbox } from "@/components/ui/checkbox";

export default function CheckboxField({ field, value, onChange }: any) {

  return (
    <div className="flex items-center gap-2">
      <Checkbox
        checked={value || false}
        onCheckedChange={(v) => onChange(field.name, v)}
      />
      <label>{field.label}</label>
    </div>
  );
}