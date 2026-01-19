export const buildFormData = (values: Record<string, any>) => {
  const formData = new FormData();

  Object.entries(values).forEach(([key, value]) => {
    if (value === null || value === undefined) return;

    // Handle arrays
    if (Array.isArray(value)) {
      value.forEach((v) => formData.append(key, v));
      return;
    }

    // Handle File objects
    if (value instanceof File || value instanceof Blob) {
      formData.append(key, value);
      return;
    }

    // Everything else
    formData.append(key, value);
  });

  return formData;
};
