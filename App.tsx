import React, { useState, useEffect, useCallback } from 'react';
import { produce } from 'immer';
import set from 'lodash.set';

import { Settings, ChatMessage, Role } from './types';
import { INITIAL_SETTINGS } from './constants';
import { updateTypeMappings } from './config/updateTypeMappings';
import { getChatResponse } from './services/geminiService';
import { getRagKnowledgeBase } from './utils/ragService';
import { parseFile } from './utils/parser';
import { validateFileContent, ValidationResult } from './utils/validator';
import { normalizeSettings } from './utils/normalizer';

import SettingsForm from './components/SettingsForm';
import Chatbot from './components/Chatbot';
import FilePreview from './components/FilePreview';
import Card from './components/ui/Card';
import Button from './components/ui/Button';

const App: React.FC = () => {
    const [settings, setSettings] = useState<Settings>(INITIAL_SETTINGS);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [ragContext, setRagContext] = useState<string>('');
    const [showJson, setShowJson] = useState(false);

    const [fileName, setFileName] = useState<string | null>(null);
    const [fileData, setFileData] = useState<Record<string, any>[] | null>(null);
    const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

    const [visibleFields, setVisibleFields] = useState<string[]>([]);
    const [disabledFields, setDisabledFields] = useState<string[]>([]);

    useEffect(() => {
        getRagKnowledgeBase().then(setRagContext);
    }, []);

    useEffect(() => {
        const mapping = updateTypeMappings[settings.UPDATE_TYPE] || updateTypeMappings.default;
        setVisibleFields(mapping.visibleFields);
        
        const hasFileData = fileData && validationResult?.isValid;
        if (hasFileData) {
            setDisabledFields(mapping.disabledFields);
        } else {
            setDisabledFields([]);
        }

        if (fileData) {
            setValidationResult(validateFileContent(fileData, mapping));
        }

    }, [settings.UPDATE_TYPE, fileData, validationResult?.isValid]);


    const handleSettingsChange = useCallback((path: string, value: any) => {
        setSettings(
            produce(draft => {
                set(draft, path, value);
            })
        );
    }, []);

    const handleSendMessage = async (input: string) => {
        if (!input.trim()) return;

        const userMessage: ChatMessage = { role: Role.USER, content: input };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        const fullPrompt = `
        Here is the full JSON configuration the user is working with:
        \`\`\`json
        ${JSON.stringify(settings, null, 2)}
        \`\`\`
        
        Here is some relevant source code from the backend automation scripts that might help answer the user's question.
        Use this as a knowledge base.
        \`\`\`javascript
        ${ragContext}
        \`\`\`

        The user's question is: "${input}"
        `;
        
        try {
            const history = messages.slice(-6); // Keep last 3 turns
            const response = await getChatResponse(fullPrompt, history);
            const modelMessage: ChatMessage = { role: Role.MODEL, content: response };
            setMessages(prev => [...prev, modelMessage]);
        } catch (error) {
            console.error(error);
            const errorMessage: ChatMessage = { role: Role.MODEL, content: "Sorry, I encountered an error." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setFileName(file.name);
            setValidationResult(null);
            setFileData(null);
            try {
                const data = await parseFile(file);
                setFileData(data);
                const mapping = updateTypeMappings[settings.UPDATE_TYPE] || updateTypeMappings.default;
                setValidationResult(validateFileContent(data, mapping));

                // Auto-update the INPUT_FILE field
                const newFileName = file.name.replace(/\.[^/.]+$/, ".json");
                const inputFilePath = `in/${newFileName}`;
                handleSettingsChange('ENV.INPUT_FILE', inputFilePath);

            } catch (error) {
                const message = error instanceof Error ? error.message : "An unknown error occurred.";
                setValidationResult({ isValid: false, message: `File processing error: ${message}` });
                setFileData(null);
                setFileName(null);
            }
        }
    };

    const normalizedJsonString = JSON.stringify(normalizeSettings(settings), null, 2);

    return (
        <div className="bg-gray-900 text-gray-100 min-h-screen font-sans">
            <header className="bg-gray-800/50 shadow-sm sticky top-0 z-10 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <h1 className="text-2xl font-bold text-white">Web Automation Configurator</h1>
                    <p className="text-sm text-gray-400">Configure your automation tasks and get help from an AI assistant.</p>
                </div>
            </header>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="w-full lg:w-3/5 flex-shrink-0 space-y-8">
                        <SettingsForm 
                            settings={settings} 
                            onSettingsChange={handleSettingsChange}
                            onFileChange={handleFileChange}
                            fileName={fileName}
                            showJson={showJson}
                            onShowJson={() => setShowJson(!showJson)}
                            visibleFields={visibleFields}
                            disabledFields={disabledFields}
                        />
                        <FilePreview 
                            fileData={fileData}
                            fileName={fileName}
                            validationResult={validationResult}
                        />
                         {showJson && (
                            <Card>
                                <div className="p-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-lg font-semibold">Generated JSON Configuration</h3>
                                        <div className="space-x-2">
                                            <Button onClick={() => navigator.clipboard.writeText(normalizedJsonString)}>Copy</Button>
                                            <Button onClick={() => {
                                                const blob = new Blob([normalizedJsonString], { type: 'application/json' });
                                                const url = URL.createObjectURL(blob);
                                                const a = document.createElement('a');
                                                a.href = url;
                                                a.download = 'config.json';
                                                document.body.appendChild(a);
                                                a.click();
                                                document.body.removeChild(a);
                                                URL.revokeObjectURL(url);
                                            }}>Download</Button>
                                        </div>
                                    </div>
                                    <pre className="bg-gray-900/50 p-4 rounded-md overflow-x-auto text-sm">
                                        <code>
                                            {normalizedJsonString}
                                        </code>
                                    </pre>
                                </div>
                            </Card>
                         )}
                    </div>
                    <div className="w-full lg:w-2/5 flex-shrink-0">
                        <Chatbot 
                            messages={messages} 
                            onSendMessage={handleSendMessage} 
                            isLoading={isLoading} 
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;