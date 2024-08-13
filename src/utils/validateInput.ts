export type ValidationRule<T> = (value: T) => string | null;

export const validateInput = <T>(
  schema: ValidationRule<T>[],
  value: T
): string | null => {
  for (const rule of schema) {
    const error = rule(value);
    if (error) {
      return error;
    }
  }
  return null;
};
