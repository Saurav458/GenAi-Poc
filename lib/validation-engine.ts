
export function validateField(field: any, value: any) {

  if (field.required && !value) {
    return `${field.label} is required`;
  }

  if (field.minLength && value?.length < field.minLength) {
    return `${field.label} must be at least ${field.minLength} characters`;
  }

  return null;
}