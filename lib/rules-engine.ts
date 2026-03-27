export function evaluateRule(rule: any, formData: any) {

  if (!rule) return true;

  const fieldValue = formData[rule.field];

  switch (rule.operator) {

    case "equals":
      return fieldValue === rule.value;

    case "notEquals":
      return fieldValue !== rule.value;

    case "greaterThan":
      return fieldValue > rule.value;

    case "includes":
      return fieldValue?.includes(rule.value);

    default:
      return true;
  }
}