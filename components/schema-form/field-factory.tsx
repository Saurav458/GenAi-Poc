import TextField from "./fields/text-field";
import TextareaField from "./fields/textarea-field";
import SelectField from "./fields/select-field";
import DateField from "./fields/date-field";
import CheckboxField from "./fields/checkbox-field";

export default function FieldFactory({ field, value, onChange }: any) {

    switch (field.type) {

        case "text":
            return <TextField field={field} value={value} onChange={onChange} />

        case "textarea":
            return <TextareaField field={field} value={value} onChange={onChange} />

        case "select":
            return <SelectField field={field} value={value} onChange={onChange} />

        case "date":
            return <DateField field={field} value={value} onChange={onChange} />

        case "checkbox":
            return <CheckboxField field={field} value={value} onChange={onChange} />

        default:
            return null
    }
}