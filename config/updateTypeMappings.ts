export interface FieldMapping {
    fileIdKeys: string[]; 
    fileKeys: string[]; 
    visibleFields: string[]; 
    disabledFields: string[];
}

export const updateTypeMappings: Record<string, FieldMapping> = {
    addLocationUser: {
        fileIdKeys: ['location_id'],
        fileKeys: ['user_email', 'user_role'],
        visibleFields: [
            'LOCATION_IDS',
            'UPDATES.LOCATIONS.USERS'
        ],
        disabledFields: ['UPDATES.LOCATIONS.USERS']
    },
    updateLocationClient: {
        fileIdKeys: ['location_id'],
        fileKeys: ['client_id', 'client_name'],
        visibleFields: [
            'LOCATION_IDS',
            'UPDATES.LOCATIONS.CLIENT'
        ],
        disabledFields: ['UPDATES.LOCATIONS.CLIENT']
    },
    updateLocationPartner: {
        fileIdKeys: ['location_id'],
        fileKeys: ['partner_id'],
        visibleFields: [
            'LOCATION_IDS',
            'UPDATES.LOCATIONS.PARTNER'
        ],
        disabledFields: ['UPDATES.LOCATIONS.PARTNER']
    },
    copyLocations: {
        fileIdKeys: ['from_location_id', 'to_location_id'],
        fileKeys: [],
        visibleFields: [
            'LOCATION_IDS'
        ],
        disabledFields: []
    },
    sensorActivation: {
        fileIdKeys: ['location_id'],
        fileKeys: ['sensor_ids', 'action'],
        visibleFields: [
            'LOCATION_IDS',
            'UPDATES.LOCATIONS.SENSORS'
        ],
        disabledFields: ['UPDATES.LOCATIONS.SENSORS']
    },
    generalDataUpdate: {
        fileIdKeys: ['location_id'],
        fileKeys: ['consulting_name'],
        visibleFields: [
            'LOCATION_IDS',
            'UPDATES.LOCATIONS.RA',
            'UPDATES.LOCATIONS.RA.GENERAL_DATA'
        ],
        disabledFields: ['UPDATES.LOCATIONS.RA.GENERAL_DATA']
    },
    copyAssets: {
        fileIdKeys: ['from_location_id'],
        fileKeys: ['to_location_ids', 'asset_ids'],
        visibleFields: [
            'LOCATION_IDS',
            'UPDATES.LOCATIONS.ASSETS'
        ],
        disabledFields: ['UPDATES.LOCATIONS.ASSETS']
    },
    subscriptionChange: {
        fileIdKeys: ['location_id'],
        fileKeys: ['product', 'pay_type', 'end_date', 'start_date'],
        visibleFields: [
            'LOCATION_IDS',
            'UPDATES.LOCATIONS.SUBSCRIPTION'
        ],
        disabledFields: ['UPDATES.LOCATIONS.SUBSCRIPTION']
    },
    updateLocationSubcription: {
        fileIdKeys: ['location_id'],
        fileKeys: ['product', 'pay_type'],
        visibleFields: [
            'LOCATION_IDS',
            'UPDATES.LOCATIONS.SUBSCRIPTION'
        ],
        disabledFields: ['UPDATES.LOCATIONS.SUBSCRIPTION']
    },
    documentUpload: {
        fileIdKeys: ['location_id'],
        fileKeys: ['file_path', 'document_category'],
        visibleFields: [
            'LOCATION_IDS',
            'UPDATES.LOCATIONS.DOCUMENTS'
        ],
        disabledFields: ['UPDATES.LOCATIONS.DOCUMENTS']
    },
    controlMeasureUpdate: {
        fileIdKeys: ['location_id'],
        fileKeys: ['backflow_10y', 'backflow_annual'],
        visibleFields: [
            'LOCATION_IDS',
            'UPDATES.LOCATIONS.RA',
            'UPDATES.LOCATIONS.RA.CONTROL_MEASURES'
        ],
        disabledFields: ['UPDATES.LOCATIONS.RA.CONTROL_MEASURES']
    },
    undoImport: {
        fileIdKeys: ['location_id'],
        fileKeys: ['import_by'],
        visibleFields: [
            'LOCATION_IDS',
            'UPDATES.LOCATIONS.RA',
            'UPDATES.LOCATIONS.RA.IMPORT'
        ],
        disabledFields: ['UPDATES.LOCATIONS.RA.IMPORT']
    },
    default: {
        fileIdKeys: [],
        fileKeys: [],
        visibleFields: [],
        disabledFields: []
    }
};