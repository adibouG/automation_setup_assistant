// types.ts
import workflow_map  from '../AutomatedBrowsing_Services/workflows.json';
const workflow_process_map = workflow_map

export enum Role {
    USER = "user",
    MODEL = "model",
}


export type Digit = 0|1|2|3|4|5|6|7|8|9;
export type DYear = `${Digit}${Digit}${Digit}${Digit}`;
export type DMonth = `0${Digit}` | `1${0|1|2}`;
export type DDay = `0${Digit}` | `1${Digit}` | `2${Digit}` | `3${0|1|2|3}`;
/*
export type DateString = `${DYear}-${DMonth}-${DDay}`; // YYYY-MM-DD
    DD: DDay;
    MM: DMonth;
    YYYY: DYear;
  //  toString(): `${DD}: DDay}-${DMonth}-${DYear}`;  
} // DD-MM-YYYY

function assertDateString(value: string): asserts value is HexColor {
    const hexColorRegex = /^#([0-9a-fA-F]{3}){1,2}$/;
    if (!hexColorRegex.test(value)) {
        throw new Error(`"${value}" is not a valid hexadecimal color code.`);
    }
}
*/
export interface ChatMessage {
    role: Role;
    content: string;
}

export interface WorkflowsMap {
    [updateName: string]: string ;
}

export type UpdateType = keyof WorkflowsMap | string 
    
export interface Settings {
    ENV: {
        URL_BASE: string;
        LOG_FILE: string | null;
        INPUT_FILE: string | null;
        SHOW_LOG: boolean;
        BROWSER: {
            AGENT: string | null;
            MODE: string | null;
            SERVICEPATH: string | null;
            EXECPATH: string | null;
        };
    };
    TEST_MODE: number;
    UPDATE_TYPE: UpdateType;
    LOCATION_IDS: number[] | null;
    UPDATES: {
        LOCATIONS: {
            PARTNER: {
                ID: number | null;
                NAME: string | null;
            };
            BRANCH: {
                ID: number | null;
                NAME: string | null;
            };
            CLIENT: {
                ID: number | null;
                NAME: string | null;
                CATEGORY: string | null;
                ISNEW: boolean;
            };
            SUBSCRIPTION: {
                PRODUCT: string | boolean | null;
                PAYTYPE: string | null;
                USER_REF: string | null;
                IS_ACTIONABLE: boolean | string | null;
                DATES: {
                    CURRENT_START: string | null;
                    CURRENT_END: string | null;
                    NEW_START: string | null;
                };
                DISCOUNT: number|null;
                PRICE:  number|null;
                RETROACTIVE: boolean|null;
            };
            USERS: {
                EMAILS: string[];
                ROLES: string[];
            };
            RA: {
                IMPORT: {
                    BY: string | null;
                };
                GENERAL_DATA: {
                    CONSULTING_NAME: string | null;
                };
                CONTROL_MEASURES: {
                    BACKFLOW_PREVENTION: {
                        "TEN YEARLY": string[] | null ;
                        YEARLY: string[] | null;
                        GENERATE_TASK :string[]| boolean |null ;
                        NO_TASK: string[]|  boolean | null ;
                    };
                };
                ASSETS: {
                    IDS: string[] | null; // same as sensors
                    CONTROLS: string[];
                    ACTION: string []| null;
                };
            };
            SENSORS: {
                IDS: string []| null; // This is a string of comma separated values in the form
                CONTROLS: string[];
                ACTION: string[] | null;
            };
            DOCUMENTS: {
                CATEGORY: string | null;
                ACTION: string | null;
            };
        };
        
    };
}
