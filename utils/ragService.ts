// A map to cache file content
const fileCache = new Map<string, string>();

/**
 * Fetches the content of a single file from the server.
 * Uses a cache to avoid re-fetching the same file.
 * @param path The path to the file.
 * @returns The content of the file as a string.
 */
const fetchFileContent = async (path: string): Promise<string> => {
    if (fileCache.has(path)) {
        return fileCache.get(path)!;
    }
    try {
        const response = await fetch(path);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const content = await response.text();
        fileCache.set(path, content);
        return content;
    } catch (error) {
        console.error(`Failed to fetch file: ${path}`, error);
        return `/* Failed to load file: ${path} */`;
    }
};

/**
 * Fetches the Node.js source code to be used as a knowledge base for the RAG system.
 * @returns A string containing the concatenated content of all relevant source files.
 */
export const getRagKnowledgeBase = async (): Promise<string> => {
    const filePaths = [
        'backend_webautomations/index.js',
        'backend_webautomations/automations/locationUpdater.js'
    ];

    const allContent = await Promise.all(
        filePaths.map(async (path) => {
            const content = await fetchFileContent(path);
            return `
// START OF FILE: ${path}
// ----------------------------------------------------------------
${content}
// ----------------------------------------------------------------
// END OF FILE: ${path}
`;
        })
    );

    return allContent.join('\n');
};
