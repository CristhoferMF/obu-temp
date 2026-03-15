export function jsonToFormData(json: Record<string, unknown>) {
    const formData = new FormData();
    Object.entries(json).forEach(([key, value]) => {
        if (Array.isArray(value)) {
            value.forEach((item, index) => {
                formData.append(`${key}[${index}]`, item as string);
            });
        } else {
            formData.append(key, value as string);
        }
    });
    return formData;
}
