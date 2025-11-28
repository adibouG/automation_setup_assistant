import { Settings, WorkflowsMap } from './types';
import workflows  from '../AutomatedBrowsing_Services/workflows.json';
import settingfile  from '../AutomatedBrowsing_Services/settings.json';

export const UPDATE_MAP: WorkflowsMap = workflows;

export const INITIAL_SETTINGS: Settings = settingfile;