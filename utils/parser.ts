import Papa from 'papaparse';

/**
 * Parses the content of a file (CSV or JSON).
 * @param file The file object to parse.
 * @returns A promise that resolves to an array of records (JSON objects).
 */
export const parseFile = (file: File): Promise<Record<string, any>[]> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (event) => {
            try {
                const content = event.target?.result as string;
                if (file.type === 'application/json' || file.name.endsWith('.json')) {
                    const data = JSON.parse(content);
                    // Ensure data is an array of objects
                    if (Array.isArray(data)) {
                        resolve(data);
                    } else {
                        reject(new Error("JSON file is not an array of objects."));
                    }
                } else if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
                    Papa.parse(content, {
                        header: true,
                        skipEmptyLines: true,
                        complete: (results) => {
                            if (results.errors.length) {
                                reject(new Error(`CSV parsing error: ${results.errors[0].message}`));
                            } else {
                                resolve(results.data as Record<string, any>[]);
                            }
                        },
                        error: (error: Error) => {
                            reject(new Error(`CSV parsing failed: ${error.message}`));
                        }
                    });
                } else {
                    reject(new Error(`Unsupported file type: ${file.type || 'unknown'}`));
                }
            } catch (error) {
                if (error instanceof Error) {
                     reject(new Error(`Failed to parse file: ${error.message}`));
                } else {
                     reject(new Error(`An unknown error occurred during file parsing.`));
                }
            }
        };

        reader.onerror = () => {
            reject(new Error("Failed to read file."));
        };

        reader.readAsText(file);
    });
};
