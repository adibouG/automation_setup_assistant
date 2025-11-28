import { Settings } from '../types';

/**
 * Recursively removes null, undefined, empty string, and empty array values from an object.
 * @param obj The object to clean.
 * @returns A new object with empty values removed.
 */
const deepClean = (obj: any): any => {
    if (obj === null || obj === undefined) {
        return undefined;
    }

    if (Array.isArray(obj)) {
        const cleanedArray = obj
            .map(item => deepClean(item))
            .filter(item => item !== undefined && item !== null && !(Array.isArray(item) && item.length === 0));
        return cleanedArray.length > 0 ? cleanedArray : undefined;
    }

    if (typeof obj === 'object' && obj.constructor === Object) {
        const cleanedObj: { [key: string]: any } = {};
        for (const key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key)) {
                const value = obj[key];
                const cleanedValue = deepClean(value);

                if (cleanedValue !== undefined && cleanedValue !== null && cleanedValue !== '' && !(Array.isArray(cleanedValue) && cleanedValue.length === 0)) {
                    cleanedObj[key] = cleanedValue;
                }
            }
        }
        return Object.keys(cleanedObj).length > 0 ? cleanedObj : undefined;
    }
    
    if (obj === '') return undefined;

    return obj;
};


/**
 * Normalizes the settings object by removing any fields that are null, undefined, or empty.
 * This is useful for generating a clean JSON output for export or for the automation script.
 * @param settings The raw settings object from the form.
 * @returns A new, cleaned settings object.
 */
export const normalizeSettings = (settings: Settings): Partial<Settings> => {
    // A deep copy is needed to avoid mutating the original state
    const settingsCopy = JSON.parse(JSON.stringify(settings));
    return deepClean(settingsCopy) || {};
};
