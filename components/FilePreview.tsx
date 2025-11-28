import React from 'react';
import Card from './ui/Card';
import { ValidationResult } from '../utils/validator';

interface FilePreviewProps {
    fileData: Record<string, any>[] | null;
    fileName: string | null;
    validationResult: ValidationResult | null;
}

const FilePreview: React.FC<FilePreviewProps> = ({ fileData, fileName, validationResult }) => {
    if (!fileData || fileData.length === 0) {
        return null;
    }

    const headers = Object.keys(fileData[0]);

    return (
        <Card className="mt-6">
            <div className="p-6">
                <h3 className="text-lg font-semibold mb-2">File Preview: <span className="font-normal text-indigo-500">{fileName}</span></h3>
                {validationResult && (
                    <div className={`p-3 mb-4 rounded-md text-sm ${validationResult.isValid ? 'bg-green-900/50 text-green-300' : 'bg-red-900/50 text-red-300'}`}>
                        {validationResult.message}
                    </div>
                )}
                <div className="overflow-x-auto max-h-96 border border-gray-700 rounded-lg">
                    <table className="min-w-full divide-y divide-gray-700">
                        <thead className="bg-gray-700/50 sticky top-0">
                            <tr>
                                {headers.map(header => (
                                    <th key={header} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                        {header}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-gray-800/50 divide-y divide-gray-700">
                            {fileData.slice(0, 100).map((row, rowIndex) => ( // Preview first 100 rows
                                <tr key={rowIndex}>
                                    {headers.map(header => (
                                        <td key={`${rowIndex}-${header}`} className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                            {String(row[header])}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 {fileData.length > 100 && <p className="text-xs text-gray-500 mt-2">Showing first 100 of {fileData.length} rows.</p>}
            </div>
        </Card>
    );
};

export default FilePreview;