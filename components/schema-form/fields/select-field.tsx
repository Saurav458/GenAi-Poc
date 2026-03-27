import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SelectField({ field, value, onChange }: any) {

  return (
    <div className="flex flex-col gap-1">
      <label>{field.label}</label>

      <Select onValueChange={(v) => onChange(field.name, v)}>

        <SelectTrigger>
          <SelectValue placeholder="Select option" />
        </SelectTrigger>

        <SelectContent>
          {field.options.map((opt: string) => (
            <SelectItem key={opt} value={opt}>
              {opt}
            </SelectItem>
          ))}
        </SelectContent>

      </Select>
    </div>
  );
}