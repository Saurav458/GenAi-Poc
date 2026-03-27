import { Input } from "@/components/ui/input";

export default function DateField({ field, value, onChange }: any) {

  return (
    <div className="flex flex-col gap-1">
      <label>{field.label}</label>
      <Input
        type="date"
        value={value || ""}
        onChange={(e) => onChange(field.name, e.target.value)}
      />
    </div>
  );
}