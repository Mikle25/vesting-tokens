export type ValidationRule<T> = (value: T) => string | null;

export const validateInput = <T>(
  schema: ValidationRule<T>[],
  value?: T
): { errorMessage: string; isEdit: boolean } => {
  // Проверяем, передавался ли value
  const isEdit = value !== undefined;

  // Если value не передан, возвращаем начальные значения
  if (!isEdit) {
    return { errorMessage: "", isEdit: false };
  }

  // Выполняем валидацию
  for (const rule of schema) {
    const error = rule(value as T);
    if (error) {
      return { errorMessage: error, isEdit: true };
    }
  }

  return { errorMessage: "", isEdit: true };
};
