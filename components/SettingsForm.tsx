import React from 'react';
import { Settings } from '../types';
import { UPDATE_MAP } from '../constants';
import Card from './ui/Card';
import Select from './ui/Select';
import Input from './ui/Input';
import Button from './ui/Button';

interface CollapsibleSectionProps {
    title: string;
    children: React.ReactNode;
    isOpen?: boolean;
}

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({ title, children, isOpen = true }) => (
    <details className="group border-t border-gray-700" open={isOpen}>
        <summary className="p-4 cursor-pointer font-semibold text-gray-300 list-none flex justify-between items-center hover:bg-gray-800/50">
            {title}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform duration-200 group-open:rotate-180" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
        </summary>
        <div className="p-4 bg-gray-800/30">
            {children}
        </div>
    </details>
);


interface SettingsFormProps {
    settings: Settings;
    onSettingsChange: (path: string, value: any) => void;
    onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    fileName: string | null;
    showJson: boolean;
    onShowJson: () => void;
    visibleFields: string[];
    disabledFields: string[];
}

const SettingsForm: React.FC<SettingsFormProps> = ({ 
    settings, 
    onSettingsChange, 
    onFileChange, 
    fileName, 
    showJson, 
    onShowJson,
    visibleFields,
    disabledFields 
}) => {

    const handleNumericListChange = (path: string, value: string) => {
        const list = value.split(',').map(item => parseInt(item.trim(), 10)).filter(item => !isNaN(item));
        onSettingsChange(path, list.length > 0 ? list : null);
    }
    
    const handleStringListChange = (path: string, value: string) => {
        const list = value.split(',').map(item => item.trim()).filter(Boolean);
        onSettingsChange(path, list);
    }
    
    // An element is visible if its path starts with any of the visible paths defined in the mapping.
    const isVisible = (path: string) => visibleFields.some(visiblePath => path.startsWith(visiblePath));
    const isDisabled = (path: string) => disabledFields.some(disabledPath => path.startsWith(disabledPath));
    // A container section is visible if any of the configured visible fields are inside it.
    const isSectionVisible = (sectionPrefix: string) => visibleFields.some(field => field.startsWith(sectionPrefix));


    return (
        <Card>
            <div className="p-6">
                <h2 className="text-xl font-bold mb-4">Configuration Settings</h2>
            </div>

            <CollapsibleSection title="Global Settings">
                <div className="space-y-6 p-4">
                    <Input label="Base URL" value={settings.ENV.URL_BASE} onChange={(e) => onSettingsChange('ENV.URL_BASE', e.target.value)} />
                    
                    <div className="space-y-2">
                         <Input label="Log File Path" value={settings.ENV.LOG_FILE} onChange={(e) => onSettingsChange('ENV.LOG_FILE', e.target.value)} />
                         <div className="flex items-center space-x-2 pt-1 pl-1">
                            <input type="checkbox" id="show-log" checked={settings.ENV.SHOW_LOG} onChange={(e) => onSettingsChange('ENV.SHOW_LOG', e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"/>
                            <label htmlFor="show-log" className="text-sm font-medium text-gray-300">Show Log</label>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <Input label="Input File Path" value={settings.ENV.INPUT_FILE} onChange={(e) => onSettingsChange('ENV.INPUT_FILE', e.target.value)} />
                        <div>
                            <p className="text-xs text-gray-500 mb-2">Upload a file to provide dynamic values. This will auto-fill the path above.</p>
                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
                                <div className="space-y-1 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <div className="flex text-sm text-gray-400">
                                        <label htmlFor="file-upload" className="relative cursor-pointer bg-gray-700 rounded-md font-medium text-indigo-400 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                                            <span>Upload a file</span>
                                            <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={onFileChange} accept=".csv,.json" />
                                        </label>
                                        <p className="pl-1">or drag and drop</p>
                                    </div>
                                    {fileName ? (
                                        <p className="text-xs text-green-500 mt-2">{fileName}</p>
                                    ) : (
                                        <p className="text-xs text-gray-500">CSV, JSON</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                     
                    <Input type="number" label="Test Mode" value={settings.TEST_MODE} onChange={(e) => onSettingsChange('TEST_MODE', parseInt(e.target.value, 10) || 0)} />
                </div>
            </CollapsibleSection>

            <div className="p-6 border-t border-gray-700">
                <Select
                    label="Update Type"
                    value={settings.UPDATE_TYPE || ""}
                    onChange={(e) => onSettingsChange('UPDATE_TYPE', e.target.value)}
                >
                    <option value="" disabled>Select an update type...</option>
                    {Object.entries(UPDATE_MAP).map(([key, value]) => (
                        <option key={key} value={value}>{key.replace(/_/g, ' ')}</option>
                    ))}
                </Select>
            </div>
            
            {isVisible('LOCATION_IDS') && (
                 <CollapsibleSection title="Target Identifiers">
                     <p className="text-xs text-gray-500 mb-2">Statically define IDs here if not provided in the uploaded file.</p>
                    <Input label="Location IDs (comma separated)" value={(settings.LOCATION_IDS || []).join(', ')} onChange={(e) => handleNumericListChange('LOCATION_IDS', e.target.value)} disabled={isDisabled('LOCATION_IDS')} />
                </CollapsibleSection>
            )}

            {isSectionVisible('UPDATES.LOCATIONS') && (
                <CollapsibleSection title="Update Details">
                    <div className="space-y-4">
                        <p className="text-sm text-gray-500 p-4 -mb-4">The following fields are relevant for the selected update type. Provide static values here if not using a file.</p>
                        <div className="border border-gray-700 rounded-lg">
                        
                            {isSectionVisible('UPDATES.LOCATIONS.CLIENT') && (
                                <CollapsibleSection title="Client">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {isVisible('UPDATES.LOCATIONS.CLIENT.ID') && <Input type="number" label="Client ID" value={settings.UPDATES.LOCATIONS.CLIENT.ID ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.CLIENT.ID', e.target.value ? parseInt(e.target.value) : null)} disabled={isDisabled('UPDATES.LOCATIONS.CLIENT')} />}
                                        {isVisible('UPDATES.LOCATIONS.CLIENT.NAME') && <Input label="Client Name" value={settings.UPDATES.LOCATIONS.CLIENT.NAME ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.CLIENT.NAME', e.target.value || null)} disabled={isDisabled('UPDATES.LOCATIONS.CLIENT')} />}
                                        {isVisible('UPDATES.LOCATIONS.CLIENT.CATEGORY') && <Input label="Category" value={settings.UPDATES.LOCATIONS.CLIENT.CATEGORY ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.CLIENT.CATEGORY', e.target.value || null)} disabled={isDisabled('UPDATES.LOCATIONS.CLIENT')} />}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {(isSectionVisible('UPDATES.LOCATIONS.PARTNER') || isSectionVisible('UPDATES.LOCATIONS.BRANCH')) && (
                                <CollapsibleSection title="Partner & Branch">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {isVisible('UPDATES.LOCATIONS.PARTNER.ID') && <Input type="number" label="Partner ID" value={settings.UPDATES.LOCATIONS.PARTNER.ID ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.PARTNER.ID', e.target.value ? parseInt(e.target.value) : null)} />}
                                        {isVisible('UPDATES.LOCATIONS.PARTNER.NAME') && <Input label="Partner Name" value={settings.UPDATES.LOCATIONS.PARTNER.NAME ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.PARTNER.NAME', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.BRANCH.ID') && <Input type="number" label="Branch ID" value={settings.UPDATES.LOCATIONS.BRANCH.ID ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.BRANCH.ID', e.target.value ? parseInt(e.target.value) : null)} />}
                                        {isVisible('UPDATES.LOCATIONS.BRANCH.NAME') && <Input label="Branch Name" value={settings.UPDATES.LOCATIONS.BRANCH.NAME ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.BRANCH.NAME', e.target.value || null)} />}
                                    </div>
                                </CollapsibleSection>
                            )}
                            
                            {isSectionVisible('UPDATES.LOCATIONS.SUBSCRIPTION') && (
                                <CollapsibleSection title="Subscription">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {isVisible('UPDATES.LOCATIONS.SUBSCRIPTION.PRODUCT') && <Input label="Product" value={settings.UPDATES.LOCATIONS.SUBSCRIPTION.PRODUCT ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.SUBSCRIPTION.PRODUCT', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.SUBSCRIPTION.PAYTYPE') && <Input label="Payment Type" value={settings.UPDATES.LOCATIONS.SUBSCRIPTION.PAYTYPE ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.SUBSCRIPTION.PAYTYPE', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.SUBSCRIPTION.USER_REF') && <Input label="User Reference" value={settings.UPDATES.LOCATIONS.SUBSCRIPTION.USER_REF ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.SUBSCRIPTION.USER_REF', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.SUBSCRIPTION.DATES.CURRENT_END') && <Input type="date" label="Current End Date" value={settings.UPDATES.LOCATIONS.SUBSCRIPTION.DATES.CURRENT_END ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.SUBSCRIPTION.DATES.CURRENT_END', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.SUBSCRIPTION.DATES.NEW_START') && <Input type="date" label="New Start Date" value={settings.UPDATES.LOCATIONS.SUBSCRIPTION.DATES.NEW_START ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.SUBSCRIPTION.DATES.NEW_START', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.SUBSCRIPTION.IS_ACTIONABLE') && <div className="flex items-center space-x-2 md:col-span-2">
                                            <input type="checkbox" id="is-actionable" checked={!!settings.UPDATES.LOCATIONS.SUBSCRIPTION.IS_ACTIONABLE} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.SUBSCRIPTION.IS_ACTIONABLE', e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"/>
                                            <label htmlFor="is-actionable" className="text-sm font-medium text-gray-300">Is Actionable</label>
                                        </div>}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {isSectionVisible('UPDATES.LOCATIONS.RA') && (
                                <CollapsibleSection title="Risk Assessment (RA)">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {isVisible('UPDATES.LOCATIONS.RA.IMPORT.BY') && <Input label="Import By" value={settings.UPDATES.LOCATIONS.RA.IMPORT.BY ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.RA.IMPORT.BY', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.RA.GENERAL_DATA.CONSULTING_NAME') && <Input label="Consulting Name" value={settings.UPDATES.LOCATIONS.RA.GENERAL_DATA.CONSULTING_NAME ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.RA.GENERAL_DATA.CONSULTING_NAME', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.RA.CONTROL_MEASURES.BACKFLOW_PREVENTION') && <>
                                        {/* FIX: Corrected typo from BACKFLOW_PREvention to BACKFLOW_PREVENTION */}
                                        <Input label="Backflow Prevention (10 Yearly)" value={settings.UPDATES.LOCATIONS.RA.CONTROL_MEASURES.BACKFLOW_PREVENTION['10 YEARLY'] ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.RA.CONTROL_MEASURES.BACKFLOW_PREVENTION.10 YEARLY', e.target.value || null)} />
                                        <Input label="Backflow Prevention (Annual)" value={settings.UPDATES.LOCATIONS.RA.CONTROL_MEASURES.BACKFLOW_PREVENTION.ANNUAL ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.RA.CONTROL_MEASURES.BACKFLOW_PREVENTION.ANNUAL', e.target.value || null)} />
                                        </>}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {isSectionVisible('UPDATES.LOCATIONS.SENSORS') && (
                                <CollapsibleSection title="Sensors">
                                    <div className="space-y-4">
                                        {isVisible('UPDATES.LOCATIONS.SENSORS.IDS') && <Input label="Sensor IDs (comma separated)" value={settings.UPDATES.LOCATIONS.SENSORS.IDS ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.SENSORS.IDS', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.SENSORS.ACTION') && <Input label="Action" value={settings.UPDATES.LOCATIONS.SENSORS.ACTION ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.SENSORS.ACTION', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.SENSORS.CONTROLS') && <Input label="Controls (comma separated)" value={(settings.UPDATES.LOCATIONS.SENSORS.CONTROLS || []).join(', ')} onChange={(e) => handleStringListChange('UPDATES.LOCATIONS.SENSORS.CONTROLS', e.target.value)} />}
                                    </div>
                                </CollapsibleSection>
                            )}
                            
                            {isSectionVisible('UPDates.LOCATIONS.ASSETS') && (
                                <CollapsibleSection title="Assets">
                                    <div className="space-y-4">
                                        {isVisible('UPDATES.LOCATIONS.ASSETS.IDS') && <Input label="Asset IDs (comma separated)" value={settings.UPDATES.LOCATIONS.ASSETS.IDS ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.ASSETS.IDS', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.ASSETS.ACTION') && <Input label="Action" value={settings.UPDATES.LOCATIONS.ASSETS.ACTION ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.ASSETS.ACTION', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.ASSETS.CONTROLS') && <Input label="Controls (comma separated)" value={(settings.UPDATES.LOCATIONS.ASSETS.CONTROLS || []).join(', ')} onChange={(e) => handleStringListChange('UPDATES.LOCATIONS.ASSETS.CONTROLS', e.target.value)} />}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {isSectionVisible('UPDATES.LOCATIONS.USERS') && (
                                <CollapsibleSection title="Users">
                                    <div className="space-y-4">
                                        {isVisible('UPDATES.LOCATIONS.USERS.EMAILS') && <Input label="Emails (comma separated)" value={settings.UPDATES.LOCATIONS.USERS.EMAILS.join(', ')} onChange={(e) => handleStringListChange('UPDATES.LOCATIONS.USERS.EMAILS', e.target.value)} disabled={isDisabled('UPDATES.LOCATIONS.USERS')} />}
                                        {/* FIX: Changed ROLS to ROLES to match the type definition. */}
                                        {isVisible('UPDATES.LOCATIONS.USERS.ROLES') && <Input label="Roles (comma separated)" value={settings.UPDATES.LOCATIONS.USERS.ROLES.join(', ')} onChange={(e) => handleStringListChange('UPDATES.LOCATIONS.USERS.ROLES', e.target.value)} disabled={isDisabled('UPDATES.LOCATIONS.USERS')} />}
                                    </div>
                                </CollapsibleSection>
                            )}

                            {isSectionVisible('UPDATES.LOCATIONS.DOCUMENTS') && (
                                <CollapsibleSection title="Documents">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {isVisible('UPDATES.LOCATIONS.DOCUMENTS.CATEGORY') && <Input label="Category" value={settings.UPDATES.LOCATIONS.DOCUMENTS.CATEGORY ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.DOCUMENTS.CATEGORY', e.target.value || null)} />}
                                        {isVisible('UPDATES.LOCATIONS.DOCUMENTS.ACTION') && <Input label="Action" value={settings.UPDATES.LOCATIONS.DOCUMENTS.ACTION ?? ''} onChange={(e) => onSettingsChange('UPDATES.LOCATIONS.DOCUMENTS.ACTION', e.target.value || null)} />}
                                    </div>
                                </CollapsibleSection>
                            )}
                        </div>
                    </div>
                </CollapsibleSection>
            )}

            <div className="p-6 mt-4 flex justify-end">
                <Button onClick={onShowJson}>
                    {showJson ? 'Hide JSON' : 'Show/Export JSON'}
                </Button>
            </div>
        </Card>
    );
};

export default SettingsForm;