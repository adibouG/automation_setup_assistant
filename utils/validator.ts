// utils/validator.ts
import { FieldMapping } from '../config/updateTypeMappings';

export interface ValidationResult {
    isValid: boolean;
    message: string | null;
}

/**
 * Validates the content of a parsed file against the required keys for a specific update type.
 * @param data The array of JSON objects from the parsed file.
 * @param mapping The field mapping configuration for the current UPDATE_TYPE.
 * @returns An object containing the validation status and a message.
 */
export const validateFileContent = (data: Record<string, any>[], mapping: FieldMapping): ValidationResult => {
    if (!data || data.length === 0) {
        return { isValid: false, message: "File is empty or could not be parsed." };
    }
    
    const requiredKeys = [...mapping.fileIdKeys, ...mapping.fileKeys];
    
    if(requiredKeys.length === 0) {
        return { isValid: true, message: "File uploaded. No specific data validation required for this update type." };
    }

    for (let i = 0; i < data.length; i++) {
        const row = data[i];
        const rowKeys = Object.keys(row);

        for (const key of requiredKeys) {
            if (!rowKeys.includes(key)) {
                return {
                    isValid: false,
                    message: `Validation failed. Row ${i + 1} is missing required key: "${key}".`,
                };
            }
        }
    }

    return {
        isValid: true,
        message: `File is valid. All ${data.length} rows contain the required keys.`,
    };
};
