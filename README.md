

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`






# Workflow Setting Assistant UI

React + TypeScript web application providing an interactive interface for creating, editing, and managing automation workflow configurations. Integrates with Google Gemini AI to assist users in constructing valid workflow settings.

## Overview

This application simplifies the creation of complex automation settings files. Instead of manually writing JSON, users can:
- Visually configure workflows through an intuitive UI
- Upload CSV/JSON location data
- Get AI-powered assistance with an integrated chatbot
- Validate configurations before export
- Generate and download settings files

## Features

- **Visual Configuration Builder** - Form-based interface for workflow settings
- **AI Assistant Chatbot** - Gemini-powered help for workflow configuration
- **File Upload & Parsing** - Import CSV/JSON location data
- **Live Validation** - Real-time JSON schema validation
- **Code Preview** - View generated JSON in real-time
- **Export/Download** - Save settings as files or copy to clipboard
- **Workflow Templates** - Pre-built templates for common operations
- **Mobile Responsive** - Works on desktop and tablet

## Prerequisites

- Node.js (v18+)
- React 18+
- Google Gemini API key
- Vite build tool

## Installation

```bash
npm install
```

## Configuration

### Environment Variables (`.env.local`)

Create `.env.local` file in project root:

```env
VITE_GEMINI_API_KEY=your_google_gemini_api_key
VITE_API_BASE_URL=http://localhost:3000
NODE_ENV=development
```

**Required:**
- `VITE_GEMINI_API_KEY` - Get from [Google AI Studio](https://makersuite.google.com/app/apikey)

**Optional:**
- `VITE_API_BASE_URL` - AutomatedBrowsing_API URL (default: http://localhost:3000)

### Build Configuration (vite.config.ts)

Vite configuration for React + TypeScript:

```typescript
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})
```

## Running the Application

### Development Server

```bash
npm run dev
```

Starts at `http://localhost:5173` with hot module reloading.

### Production Build

```bash
npm run build
```

Generates optimized build in `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## User Interface

### 1. Workflow Selector

**Purpose:** Choose automation workflow type

**Options:**
- PRICE_CHANGE
- DOCUMENT_UPLOAD
- CONTROL_MEASURE_UPDATE
- ADD_USER
- SUBSCRIPTION_CHANGE
- And more...

### 2. Location Data Section

**Actions:**
- **Import CSV** - Upload location spreadsheet
- **Import JSON** - Upload location JSON file
- **Paste Data** - Manually enter location IDs

**Supported CSV Format:**
```csv
LOCATION_ID,PRICE,FROM_DATE,RETROACTIVE
1001,25000,2025-01-01,true
1002,22000,2025-01-01,true
```

**Supported JSON Format:**
```json
{
  "locations": [
    {"id": 1001, "name": "Location A"},
    {"id": 1002, "name": "Location B"}
  ]
}
```

### 3. Workflow Configuration Panel

Dynamic form fields based on selected workflow:

**PRICE_CHANGE Workflow:**
- Price (number field)
- Effective Date (date picker)
- Retroactive (toggle)

**DOCUMENT_UPLOAD Workflow:**
- Document Type (dropdown)
- File Path (text field)
- Upload Date (date picker)

**CONTROL_MEASURE_UPDATE Workflow:**
- Asset ID (number field)
- Control Measures (checkboxes)
- Effective Date (date picker)

### 4. AI Assistant Chatbot

**Features:**
- Ask questions about workflows
- Get configuration suggestions
- Receive syntax help
- Get field explanations

**Example Queries:**
- "How do I update prices retroactively?"
- "What fields are required for DOCUMENT_UPLOAD?"
- "Can I upload multiple documents per location?"

### 5. Code Preview & Validation

**Real-Time Display:**
- Generated JSON configuration
- Syntax highlighting
- Line numbers
- Copy to clipboard button

**Validation Feedback:**
- Schema compliance ✓/✗
- Required fields missing
- Invalid field values
- Type mismatches

### 6. Export Options

**Download:**
```bash
settings.json      # Full configuration file
locations.json     # Location data file
batch_export.zip   # Both files compressed
```

**Copy to Clipboard:**
- JSON configuration
- Raw location data
- API request body

## Project Structure

```
workflow-setting-assistant-ui/
├── src/
│   ├── components/
│   │   ├── WorkflowSelector.tsx        # Workflow type selection
│   │   ├── LocationDataInput.tsx       # Data import/input
│   │   ├── ConfigurationPanel.tsx      # Dynamic form builder
│   │   ├── AIAssistant.tsx             # Gemini chatbot
│   │   ├── CodePreview.tsx             # JSON preview
│   │   ├── ValidationPanel.tsx         # Schema validation
│   │   └── ExportSection.tsx           # Download/export
│   ├── hooks/
│   │   ├── useWorkflowConfig.ts        # Configuration state
│   │   ├── useLocationData.ts          # Location data parsing
│   │   ├── useValidation.ts            # Validation logic
│   │   └── useGeminiAPI.ts             # Gemini integration
│   ├── types/
│   │   ├── workflow.ts                 # Workflow type definitions
│   │   ├── location.ts                 # Location data types
│   │   └── api.ts                      # API response types
│   ├── schemas/
│   │   └── workflowSchemas.ts          # JSON schema definitions
│   ├── utils/
│   │   ├── fileParser.ts               # CSV/JSON parsing
│   │   ├── jsonGenerator.ts            # Settings file generation
│   │   ├── validators.ts               # Validation utilities
│   │   └── geminiPrompts.ts            # AI prompt templates
│   ├── App.tsx                         # Main application
│   └── main.tsx                        # Entry point
├── public/
│   └── index.html
├── vite.config.ts
├── tsconfig.json
├── .env.local                          # Environment variables
└── package.json
```

## Component Details

### WorkflowSelector.tsx

```typescript
interface WorkflowSelectorProps {
  onWorkflowSelect: (workflowType: string) => void;
  selectedWorkflow: string;
}

// Renders dropdown with workflow options
// Triggers configuration panel update
// Shows workflow description on hover
```

### LocationDataInput.tsx

```typescript
interface LocationDataInputProps {
  onDataParsed: (locations: Location[]) => void;
}

// File upload handlers for CSV/JSON
// Manual location ID input
// Data validation feedback
// Preview parsed data
```

### ConfigurationPanel.tsx

```typescript
interface ConfigurationPanelProps {
  workflow: string;
  locations: Location[];
  onConfigChange: (config: WorkflowConfig) => void;
}

// Dynamic form generation based on workflow
// Field rendering (text, number, date, checkbox, dropdown)
// Validation on field change
// Help tooltips for each field
```

### AIAssistant.tsx

```typescript
interface AIAssistantProps {
  workflow: string;
  currentConfig: WorkflowConfig;
}

// Chat interface with Gemini
// Message history display
// Suggestion buttons
// Configuration insertion on click
```

### CodePreview.tsx

```typescript
interface CodePreviewProps {
  config: WorkflowConfig;
  locations: Location[];
}

// Syntax-highlighted JSON display
// Line numbers
// Copy to clipboard button
// Download file option
```

### ValidationPanel.tsx

```typescript
interface ValidationPanelProps {
  config: WorkflowConfig;
  schema: JSONSchema;
}

// Real-time schema validation
// Error list display
// Field highlighting for errors
// Suggestions for fixing issues
```

## Type Definitions

### Workflow Configuration

```typescript
interface WorkflowConfig {
  updateType: string;
  locationIds: number[];
  updates: {
    LOCATIONS?: LocationUpdates;
    CLIENTS?: ClientUpdates;
    [key: string]: any;
  };
  jobName?: string;
}

interface Location {
  id: number;
  name?: string;
  data?: Record<string, any>;
}
```

### Workflow Schemas

```typescript
const WORKFLOW_SCHEMAS = {
  PRICE_CHANGE: {
    fields: [
      { name: 'price', type: 'number', required: true },
      { name: 'effectiveDate', type: 'date', required: true },
      { name: 'retroactive', type: 'boolean', required: false }
    ]
  },
  DOCUMENT_UPLOAD: {
    fields: [
      { name: 'documentType', type: 'dropdown', required: true },
      { name: 'filePath', type: 'text', required: true }
    ]
  }
  // ... more workflows
}
```

## Gemini AI Integration

### Setup

1. Get API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add to `.env.local`: `VITE_GEMINI_API_KEY=your_key`
3. Component initializes on mount

### Usage

```typescript
// useGeminiAPI.ts hook
const { sendMessage, messages, isLoading } = useGeminiAPI(apiKey)

// Send user question
await sendMessage("How do I set up a price change?")

// Get suggested configuration
const suggestion = await getSuggestion(workflowType)
```

### Prompt Templates

Located in `utils/geminiPrompts.ts`:

```typescript
const PROMPTS = {
  WORKFLOW_HELP: (workflow: string) => 
    `Explain the ${workflow} workflow in simple terms`,
  
  FIELD_SUGGESTION: (workflow: string, field: string) =>
    `What value should I use for ${field} in ${workflow}?`,
  
  CONFIG_VALIDATION: (config: WorkflowConfig) =>
    `Check if this configuration is valid: ${JSON.stringify(config)}`
}
```

## File Parsing

### CSV Parser

```typescript
// Handles standard CSV format
// Auto-detects headers
// Supports quoted fields
// Returns Location[] array

const locations = parseCSV(csvContent);
// [
//   { id: 1001, name: "Loc A", ... },
//   { id: 1002, name: "Loc B", ... }
// ]
```

### JSON Parser

```typescript
// Accepts multiple JSON formats:
// { locations: [...] }
// { data: {...} }
// [{ id: 1001 }, ...]

const locations = parseJSON(jsonContent);
```

## Validation System

### Real-Time Validation

```typescript
// Validates as user types
interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: string[];
}

interface ValidationError {
  field: string;
  message: string;
  severity: 'error' | 'warning';
}
```

### Schema Definition

```typescript
// Each workflow has JSON schema
const schema = getWorkflowSchema('PRICE_CHANGE');

// Validates against schema:
// - Required fields present
// - Type correctness
// - Value constraints
// - Custom rules
```

## Export Functionality

### JSON Export

```typescript
// Generate settings.json file
const config = {
  updateType: 'PRICE_CHANGE',
  locationIds: [1001, 1002],
  updates: { ... }
};

const json = JSON.stringify(config, null, 2);
downloadFile(json, 'settings.json', 'application/json');
```

### CSV Export

```typescript
// Export location data as CSV
const csv = convertToCSV(locations);
downloadFile(csv, 'locations.csv', 'text/csv');
```

### Batch Export

```typescript
// Create ZIP with both files
const zip = new JSZip();
zip.file('settings.json', settingsJSON);
zip.file('locations.csv', locationsCSV);
const blob = await zip.generateAsync({ type: 'blob' });
downloadFile(blob, 'batch_export.zip', 'application/zip');
```

## Usage Workflow

### Basic Configuration Flow

1. **Select Workflow Type**
   - Choose from dropdown
   - Read workflow description

2. **Import Location Data**
   - Upload CSV/JSON file OR
   - Paste location IDs manually
   - Review preview

3. **Configure Settings**
   - Fill in workflow-specific fields
   - Use AI assistant for guidance
   - View live JSON preview

4. **Validate Configuration**
   - Check validation panel for errors
   - Fix any issues highlighted
   - Ensure all required fields filled

5. **Export Configuration**
   - Download as JSON file
   - Copy to clipboard
   - Send to automation system

### Example: Price Change Setup

1. Select "PRICE_CHANGE" workflow
2. Upload CSV with location IDs:
   ```
   LOCATION_ID
   1001
   1002
   1003
   ```
3. Enter price: `25000`
4. Set effective date: `2025-01-15`
5. Enable retroactive: `true`
6. Validate → Export → Download `settings.json`

## Advanced Features

### Template System

Pre-built templates for common scenarios:

```typescript
const TEMPLATES = {
  'Price Increase Q1 2025': {
    workflow: 'PRICE_CHANGE',
    updates: {
      LOCATIONS: {
        SUBSCRIPTION: {
          PRICE: 25000,
          RETROACTIVE: true
        }
      }
    }
  },
  'Bulk Document Upload': {
    workflow: 'DOCUMENT_UPLOAD',
    updates: { ... }
  }
}
```

### Configuration History

Automatically saves recent configurations:
```typescript
const history = localStorage.getItem('configHistory');
// Load previous configs
// Compare configurations
```

### Dark Mode (Future)

Support for light/dark theme toggle in settings.

## Testing

### Unit Tests

```bash
npm run test
```

Uses Vitest for component and utility testing:
- Component rendering
- File parsing
- Validation logic
- Gemini integration mock

### E2E Tests

```bash
npm run test:e2e
```

Uses Cypress for full workflow testing:
- File upload
- Form filling
- AI chat interaction
- Export functionality

## Troubleshooting

### Issue: "Gemini API key invalid"
**Solution:** Verify key in `.env.local`, regenerate from Google AI Studio.

### Issue: "File upload not working"
**Solution:** Check file size <10MB, ensure valid CSV/JSON format.

### Issue: "Validation always fails"
**Solution:** Check workflow selection, ensure all required fields filled.

### Issue: "AI Assistant not responding"
**Solution:** Verify Gemini API key, check browser console for errors.

## Performance Optimization

- Lazy load Gemini module
- Debounce validation (500ms)
- Memo components to prevent re-renders
- Code splitting by workflow type

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## Development

### Add New Workflow

1. Add workflow to schema: `schemas/workflowSchemas.ts`
2. Create configuration panel: `components/workflows/Workflow*.tsx`
3. Update form generator: `components/ConfigurationPanel.tsx`
4. Add prompts: `utils/geminiPrompts.ts`
5. Test with validation

### Customize AI Prompts

Edit `utils/geminiPrompts.ts` to modify Gemini behavior.

## License

ISC

## Author

A. Gonzalez