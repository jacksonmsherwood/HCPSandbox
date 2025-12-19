# Sherwin-Williams HCP Sandbox - ChatGPT Onboarding Guide

**Last Updated**: December 16, 2025
**Project Status**: Core Flow Complete | Enhancements Phase
**Deadline**: January 25, 2025
**Your Role**: Co-Developer with Claude Code

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Project Context & History](#2-project-context--history)
3. [Architecture Deep Dive](#3-architecture-deep-dive)
4. [Codebase Map](#4-codebase-map)
5. [User Flow & Navigation](#5-user-flow--navigation)
6. [Recent Refactoring Work](#6-recent-refactoring-work-december-2025)
7. [Coding Conventions & Patterns](#7-coding-conventions--patterns)
8. [What's Working Today](#8-whats-working-today)
9. [What's Left to Build](#9-whats-left-to-build)
10. [Known Issues & Gotchas](#10-known-issues--gotchas)
11. [Testing Guidance](#11-testing-guidance)
12. [Working with the User](#12-working-with-the-user)
13. [Quick Reference Tables](#13-quick-reference-tables)
14. [Critical Files Reference](#14-critical-files-reference)
15. [Technology Stack](#15-technology-stack)
16. [Deployment & Timeline](#16-deployment--timeline)
17. [Architecture Review Summary](#17-architecture-review-summary)
18. [Getting Started Checklist](#18-getting-started-checklist)

---

## 1. Executive Summary

### Project Goal
Build a Sherwin-Williams-branded sandbox of the Housecall Pro platform for a January 25th, 2025 booth event. This will showcase HCP's capabilities to painters and serve as the foundation for a larger multi-trade sandbox, starting with painting estimation features.

**What is Housecall Pro?**
Housecall Pro is a SaaS platform for home service professionals across ALL trades - painters, plumbers, electricians, HVAC technicians, and more. It provides invoicing, scheduling, estimates, financing, and other business management tools for service companies.

**What We're Building:**
- Sherwin-Williams-specific demo of Housecall Pro capabilities
- Part of BD (business development) partnership to acquire Sherwin-Williams
- Mobile PWA accessible via QR code at booth
- Data persists via localStorage (survives page refresh)
- Starting with painting estimate flow, foundation for larger sandbox

### Current Status ✅
- **Core Functionality**: Complete end-to-end estimate creation flow working
- **Pricing Engine**: Accurate 2025 industry-standard calculations ($1.50/sqft walls, $1.75/sqft ceilings, $2.00/ft baseboards)
- **State Management**: EstimateContext with localStorage persistence functional
- **Recent Work**: Code refactored with constants extraction, validation, error handling
- **Code Quality**: B+ grade (7/10) - production-ready for demo

### User Context ⚠️
- **Skill Level**: ZERO coding experience
- **Role**: QA/Middleman between you (ChatGPT) and Claude Code
- **Communication Style**: Needs plain language explanations, step-by-step guidance
- **Workflow**: Will copy/paste code and screenshots between both AI assistants

### Your Role as ChatGPT
- **Co-Developer**: Build features, refactor code, fix bugs alongside Claude Code
- **Collaboration**: Coordinate on parallel work without stepping on each other's toes
- **Quality**: Maintain type safety, follow conventions, explain decisions clearly
- **Support**: Help user understand technical concepts when needed

### Implementation Approach
- **Screenshot-by-Screenshot**: Build each screen with 1:1 visual fidelity to provided screenshots
- **Mobile-First**: PWA optimized for touch and mobile devices
- **Demo-Focused**: Prioritize working "happy path" over edge cases
- **Iterative**: Features built incrementally as screenshots are provided

---

## 2. Project Context & History

### Origin Story
Built as a Sherwin-Williams-specific sandbox of the Housecall Pro platform (a home services SaaS used by painters, plumbers, electricians, HVAC techs, etc.). This demo showcases HCP's estimation capabilities to painters at a January 25th booth event and builds trust with Sherwin-Williams as a BD partner.

### Development Timeline
- **Initial Setup**: React 19 + TypeScript + Vite + MUI PWA foundation
- **Data Layer**: Created EstimateContext, mock Sherwin-Williams data
- **Core Flow**: Built 10+ pages covering full estimation workflow
- **December 13th Session** (with Jackson's engineer): Built complete estimate flow with accurate pricing, room configuration, and line item management ✅
- **Pricing Accuracy**: Implemented 2025 industry standard rates (12×9×9 room = $840) ✅
- **Delete Feature**: Added line item removal functionality ✅
- **Code Refactoring**: Extracted constants, added validation, error handling ✅

### Recent Major Milestones

#### Milestone 1: Pricing Logic Fix (Critical)
**Problem**: Room pricing was 100x too low due to incorrect rates
**Solution**: Researched and implemented 2025 industry standard rates
**Impact**: 12×9×9 ft room now correctly estimates ~$840 (was $10)
**Files Changed**: `RoomConfiguration.tsx`, new `constants/index.ts`

#### Milestone 2: Delete Functionality
**Problem**: No way to remove incorrect line items from estimate
**Solution**: Added delete icon button to each line item card
**Impact**: Users can now fix mistakes without starting over
**Files Changed**: `EstimateOption.tsx` (added removeLineItem integration)

#### Milestone 3: Code Refactoring
**Problem**: Magic numbers, no validation, no error handling (B+ → A grade target)
**Solution**: Created constants file, validation utilities, error boundary
**Impact**: More maintainable, type-safe, resilient codebase
**New Files**:
- `/src/constants/index.ts` - All configuration centralized
- `/src/utils/validation.ts` - Input validation functions
- `/src/components/ErrorBoundary.tsx` - Crash protection

---

## 3. Architecture Deep Dive

### State Management: EstimateContext

**File**: `/src/context/EstimateContext.tsx` (123 lines)

**Pattern**: React Context + useState + localStorage persistence

**Why This Approach**:
- Simple for single-estimate demo (no Redux complexity needed)
- Automatic save on every change via `useEffect`
- Synchronous updates for real-time UI
- Survives page refreshes

**Context API**:
```typescript
interface EstimateContextType {
  estimate: Estimate;                         // Current estimate state
  addLineItem: (lineItem: LineItem) => void;  // Add room to estimate
  updateLineItem: (id: string, lineItem: LineItem) => void;  // Edit existing room
  removeLineItem: (id: string) => void;       // Delete room from estimate
  calculateTotals: () => void;                // Recalculate all totals
  resetEstimate: () => void;                  // Clear all data
  setEstimate: (estimate: Estimate) => void;  // Replace entire estimate
}
```

**How It Works**:
1. Component calls `useEstimate()` hook
2. Gets access to `estimate` state and methods
3. Calls `addLineItem(newRoom)` when user saves room configuration
4. Context automatically:
   - Updates state immutably
   - Recalculates totals (75% labor / 25% material split)
   - Saves to localStorage
   - Triggers re-render of all consuming components

**Usage Example**:
```typescript
// In any component
import { useEstimate } from '../context/EstimateContext';

function MyComponent() {
  const { estimate, addLineItem, removeLineItem } = useEstimate();

  // Display total
  const total = estimate.grandTotal;

  // Add new room
  const handleSave = () => {
    addLineItem({
      id: 'line-item-123',
      roomId: 'living-room',
      roomName: 'Living Room',
      dimensions: { length: 12, width: 9, height: 9, totalSqft: 378 },
      components: [/* walls, ceilings, baseboards */],
      total: 840
    });
  };

  // Delete room
  const handleDelete = (lineItemId: string) => {
    removeLineItem(lineItemId);
  };
}
```

**Automatic Totals Calculation**:
```typescript
// Runs on every state change
const calculateUpdatedTotals = (est: Estimate): Estimate => {
  const grandTotal = est.lineItems.reduce((sum, item) => sum + item.total, 0);

  // Industry standard: 75% labor, 25% material
  const totalLabor = Math.round(grandTotal * LABOR_PERCENTAGE);     // 0.75
  const totalMaterial = Math.round(grandTotal * MATERIAL_PERCENTAGE); // 0.25

  return { ...est, totalLabor, totalMaterial, grandTotal };
};
```

**localStorage Integration**:
```typescript
// Save on every change
useEffect(() => {
  storage.set(STORAGE_KEYS.ESTIMATE, estimate);
}, [estimate]);

// Load on init
const [estimate, setEstimateState] = useState<Estimate>(() => {
  const saved = storage.get<Estimate>(STORAGE_KEYS.ESTIMATE);
  return saved || createEmptyEstimate();
});
```

---

### Data Models: TypeScript Interfaces

**File**: `/src/types/index.ts`

#### Core Type: `PaintColor`
```typescript
interface PaintColor {
  id: string;
  name: string;          // e.g., "Grey Haven"
  code: string;          // e.g., "SW 9564"
  hexCode: string;       // e.g., "#B8B9BA"
}
```

**Available Colors** (9 Sherwin-Williams colors):
- Grey Haven (SW 9564)
- Sweater Weather (SW 9548)
- Abalone Shell (SW 6050)
- Silver Strand (SW 7057)
- Light French Grey (SW 0055)
- And 4 more...

#### Core Type: `Room`
```typescript
interface Room {
  id: string;            // e.g., "living-room"
  name: string;          // e.g., "Living Room"
  isSelected?: boolean;  // For multi-select UI
}
```

**Available Rooms**:
- Living Room
- Dining Room
- Bedroom
- Kitchen
- Laundry Room
- Bathroom

#### Core Type: `RoomDimensions`
```typescript
interface RoomDimensions {
  length: number;        // feet (e.g., 12)
  width: number;         // feet (e.g., 9)
  height: number;        // feet (e.g., 9)
  totalSqft: number;     // calculated wall sqft (e.g., 378)
}
```

#### Core Type: `SurfaceConfig`
```typescript
interface SurfaceConfig {
  coats: 1 | 2 | 3;                  // Number of paint coats
  material: string;                   // e.g., "Sherwin-Williams"
  color: PaintColor | null;           // Selected paint color
  pricePerSqft: number;               // Rate from PRICING_RATES
}
```

#### Core Type: `LineItemComponent`
Represents one surface (walls, ceilings, or baseboards) within a room.

```typescript
interface LineItemComponent {
  id: string;                         // e.g., "living-room-walls"
  type: 'walls' | 'ceilings' | 'baseboards' | 'windows' | 'prep' | 'other';
  sqft?: number;                      // For area-based (walls, ceilings)
  units?: number;                     // For countable items (windows)
  hours?: number;                     // For time-based (labor)
  surfaceConfig?: SurfaceConfig;      // Paint config for walls/ceilings/baseboards
  pricePerSqft?: number;              // Rate used
  pricePerUnit?: number;              // For countable items
  hourlyRate?: number;                // For time-based
  subtotal: number;                   // Component total cost
}
```

**Example Component** (Walls):
```typescript
{
  id: "living-room-walls",
  type: "walls",
  sqft: 378,                          // 2 * (12 + 9) * 9
  surfaceConfig: {
    coats: 2,
    material: "Sherwin-Williams",
    color: { name: "Grey Haven", code: "SW 9564", hexCode: "#B8B9BA" },
    pricePerSqft: 1.50
  },
  pricePerSqft: 1.50,
  subtotal: 567                       // 378 sqft × $1.50
}
```

#### Core Type: `LineItem`
Represents one complete room with all its surfaces.

```typescript
interface LineItem {
  id: string;                         // e.g., "line-item-living-room-1734367890123"
  roomId: string;                     // e.g., "living-room"
  roomName: string;                   // e.g., "Living Room"
  dimensions: RoomDimensions;         // L×W×H
  components: LineItemComponent[];    // Array of [walls, ceilings, baseboards]
  total: number;                      // Sum of all component subtotals
}
```

**Example LineItem** (Living Room: 12'×9'×9'):
```typescript
{
  id: "line-item-living-room-1734367890123",
  roomId: "living-room",
  roomName: "Living Room",
  dimensions: {
    length: 12,
    width: 9,
    height: 9,
    totalSqft: 378
  },
  components: [
    { /* walls: 378 sqft × $1.50 = $567 */ },
    { /* ceilings: 108 sqft × $1.75 = $189 */ },
    { /* baseboards: 42 ft × $2.00 = $84 */ }
  ],
  total: 840  // $567 + $189 + $84
}
```

#### Core Type: `Estimate`
The complete estimate with all rooms.

```typescript
interface Estimate {
  id: string;                         // e.g., "28739"
  customerName: string;               // e.g., "Jonathan & Elizabeth Anderson"
  projectName: string;                // e.g., "Painting Project - All Rooms"
  createdDate: string;                // ISO date
  lineItems: LineItem[];              // Array of all rooms
  totalLabor: number;                 // 75% of grandTotal
  totalMaterial: number;              // 25% of grandTotal
  grandTotal: number;                 // Sum of all lineItems[].total
  attachments?: string[];             // Photo URLs (future)
  notes?: string;                     // Additional notes (future)
}
```

---

### Pricing Engine: The Heart of the App ⚡

**CRITICAL**: This is the most important part of the application. Get this wrong and the whole demo fails.

#### 2025 Industry Standard Rates

**Source**: HomeGuide, Angi, HomeWyse 2025 market research
**File**: `/src/constants/index.ts`

```typescript
export const PRICING_RATES = {
  // Interior walls: Mid-range residential painting
  WALLS: {
    LABOR: 1.125,        // $1.125/sqft (75% of total)
    MATERIAL: 0.375,     // $0.375/sqft (25% of total)
    TOTAL: 1.50          // $1.50/sqft
  },

  // Ceilings: Higher rate due to overhead work difficulty
  CEILINGS: {
    LABOR: 1.3125,       // $1.3125/sqft (75% of total)
    MATERIAL: 0.4375,    // $0.4375/sqft (25% of total)
    TOTAL: 1.75          // $1.75/sqft
  },

  // Baseboards: Detailed trim work commands premium
  BASEBOARDS: {
    LABOR: 1.50,         // $1.50/linear ft (75% of total)
    MATERIAL: 0.50,      // $0.50/linear ft (25% of total)
    TOTAL: 2.00          // $2.00/linear ft
  }
};

export const LABOR_PERCENTAGE = 0.75;      // 75% labor
export const MATERIAL_PERCENTAGE = 0.25;   // 25% material
```

#### Calculation Formulas

**Wall Square Footage**:
```
wallSqft = 2 × (length + width) × height
```

**Example**: 12' × 9' × 9' room
```
wallSqft = 2 × (12 + 9) × 9
         = 2 × 21 × 9
         = 378 sqft
```

**Ceiling Square Footage**:
```
ceilingSqft = length × width
```

**Example**: 12' × 9' room
```
ceilingSqft = 12 × 9
            = 108 sqft
```

**Baseboard Linear Feet**:
```
baseboardLinearFt = 2 × (length + width)
```

**Example**: 12' × 9' room
```
baseboardLinearFt = 2 × (12 + 9)
                  = 2 × 21
                  = 42 linear ft
```

#### Complete Example Calculation

**Room**: Living Room (12' × 9' × 9')
**Surfaces**: Walls (2 coats), Ceilings (2 coats), Baseboards (2 coats)

**Step 1: Calculate Areas**
```
Walls:      378 sqft
Ceilings:   108 sqft
Baseboards: 42 linear ft
```

**Step 2: Apply Rates**
```
Walls:      378 sqft × $1.50/sqft = $567.00
Ceilings:   108 sqft × $1.75/sqft = $189.00
Baseboards: 42 ft × $2.00/ft       = $84.00
```

**Step 3: Calculate Totals**
```
Line Item Total: $567 + $189 + $84 = $840.00

Labor (75%):     $840 × 0.75 = $630.00
Material (25%):  $840 × 0.25 = $210.00
```

**Final Line Item**:
```typescript
{
  roomName: "Living Room",
  dimensions: { length: 12, width: 9, height: 9 },
  total: 840,
  components: [
    { type: "walls", sqft: 378, subtotal: 567 },
    { type: "ceilings", sqft: 108, subtotal: 189 },
    { type: "baseboards", sqft: 42, subtotal: 84 }
  ]
}
```

#### Real-Time Recalculation Pattern

**Implementation** (in `RoomConfiguration.tsx`):
```typescript
// User inputs
const [length, setLength] = useState('');
const [width, setWidth] = useState('');
const [height, setHeight] = useState('');

// Parse to numbers (updates on every render)
const lengthNum = parseFloat(length) || 0;
const widthNum = parseFloat(width) || 0;
const heightNum = parseFloat(height) || 0;

// Calculate areas (updates automatically)
const wallSqft = 2 * (lengthNum + widthNum) * heightNum;
const ceilingSqft = lengthNum * widthNum;
const baseboardLinearFt = 2 * (lengthNum + widthNum);

// Apply pricing (from constants)
const wallsTotal = wallSqft * PRICING_RATES.WALLS.TOTAL;
const ceilingsTotal = ceilingSqft * PRICING_RATES.CEILINGS.TOTAL;
const baseboardsTotal = baseboardLinearFt * PRICING_RATES.BASEBOARDS.TOTAL;

// Grand total (updates in real-time as user types)
const total = wallsTotal + ceilingsTotal + baseboardsTotal;
```

**User Experience**: As user types dimensions, the total updates instantly in the fixed bottom bar.

---

## 4. Codebase Map

### Complete File Structure

```
/
├── public/
│   ├── sw-logo.png                  // Sherwin-Williams logo
│   ├── manifest.webmanifest         // PWA manifest
│   └── sw.js                        // Service worker
│
├── src/
│   ├── components/
│   │   ├── estimate/                // Reusable estimation components
│   │   │   ├── ColorSwatch.tsx      // Paint color display with swatch
│   │   │   ├── DimensionInput.tsx   // Number input for L/W/H
│   │   │   ├── LineItemCard.tsx     // Room display card
│   │   │   ├── PriceCalculator.tsx  // Price × units = total
│   │   │   ├── RoomCard.tsx         // Room selection card
│   │   │   └── SurfaceConfigurator.tsx  // Complex surface config
│   │   ├── layout/                  // Layout components (not used in main flow)
│   │   │   ├── AppLayout.tsx
│   │   │   └── BottomNav.tsx
│   │   └── ErrorBoundary.tsx        // ✅ NEW: Crash protection
│   │
│   ├── constants/
│   │   └── index.ts                 // ✅ NEW: All configuration (CRITICAL)
│   │
│   ├── context/
│   │   └── EstimateContext.tsx      // Global state management
│   │
│   ├── data/
│   │   └── mockData.ts              // Sherwin-Williams colors, rooms, templates
│   │
│   ├── pages/                       // All 11 screens
│   │   ├── Home.tsx                 // Estimate list (entry point)
│   │   ├── EstimateDashboard.tsx    // Estimate overview
│   │   ├── EstimateOption.tsx       // Main editing hub ⭐ MOST IMPORTANT
│   │   ├── EstimatePresentation.tsx // Beautiful presentation view
│   │   ├── TemplateSelection.tsx    // Service type selection
│   │   ├── RoomSelection.tsx        // Multi-select rooms
│   │   ├── RoomConfiguration.tsx    // Complex room config ⭐ 746 LINES
│   │   ├── ColorSelection.tsx       // Standalone color picker (not in main flow)
│   │   ├── LineItemDetails.tsx      // All line items list
│   │   ├── AdditionalItems.tsx      // Windows, prep, etc.
│   │   ├── FinalSummary.tsx         // Final estimate view
│   │   ├── Dashboard.tsx            // ⚠️ STUB: Healthcare-themed (old)
│   │   ├── Profile.tsx              // ⚠️ STUB: Empty
│   │   └── Settings.tsx             // ⚠️ STUB: Empty
│   │
│   ├── theme/
│   │   └── theme.ts                 // MUI theme (Sherwin-Williams colors)
│   │
│   ├── types/
│   │   └── index.ts                 // TypeScript interfaces
│   │
│   ├── utils/
│   │   ├── storage.ts               // ✅ UPDATED: localStorage wrapper with error handling
│   │   └── validation.ts            // ✅ NEW: Input validation
│   │
│   ├── App.tsx                      // Route definitions, ErrorBoundary wrapper
│   └── main.tsx                     // App entry point
│
├── ARCHITECTURE_REVIEW.md           // Code quality review (B+ grade)
├── CHATGPT_HANDOFF.md              // This document
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### Page Status Summary

| Page | Status | Lines | Description |
|------|--------|-------|-------------|
| `Home.tsx` | ✅ Complete | 89 | Entry point, estimate list |
| `EstimateDashboard.tsx` | ✅ Complete | 337 | Overview with "Present" button |
| **`EstimateOption.tsx`** | ✅ Complete | 512 | **Main hub** - Line items, Add/Delete |
| `EstimatePresentation.tsx` | ✅ Complete | 134 | Beautiful gradient presentation |
| `TemplateSelection.tsx` | ✅ Complete | 102 | Service type cards |
| `RoomSelection.tsx` | ✅ Complete | 158 | Multi-select rooms |
| **`RoomConfiguration.tsx`** | ✅ Complete | 746 | **Most complex** - Full room config |
| `LineItemDetails.tsx` | ✅ Complete | 87 | Line items list |
| `AdditionalItems.tsx` | ✅ Complete | 92 | Windows, prep items |
| `FinalSummary.tsx` | ✅ Complete | 182 | Final view with tabs |
| `ColorSelection.tsx` | ⚠️ Partial | 76 | **Not integrated** - Color grid |
| `Dashboard.tsx` | ❌ Stub | 23 | Healthcare-themed placeholder |
| `Profile.tsx` | ❌ Stub | 18 | Empty placeholder |
| `Settings.tsx` | ❌ Stub | 18 | Empty placeholder |

---

## 5. User Flow & Navigation

### Complete Route Map

```typescript
// From /src/constants/index.ts
export const ROUTES = {
  HOME: '/',
  ESTIMATE: (id: string) => `/estimate/${id}`,
  ESTIMATE_OPTION: '/estimate-option',
  ESTIMATE_PRESENTATION: '/estimate-presentation',
  TEMPLATE_SELECTION: '/template-selection',
  ROOM_SELECTION: '/room-selection',
  ROOM_CONFIG: (roomId: string) => `/room-config/${roomId}`,
  COLOR_SELECTION: '/color-selection',
  LINE_ITEM_DETAILS: '/line-item-details',
  ADDITIONAL_ITEMS: '/additional-items',
  FINAL_SUMMARY: '/final-summary',
} as const;
```

### Primary User Flow (Happy Path)

```
1. Home (/)
   │
   └─> Click "Estimate #28739"
       │
       ▼
2. Estimate Dashboard (/estimate/28739)
   │
   ├─> Click "Present" ────────────> Estimate Presentation (/estimate-presentation)
   │                                  │
   │                                  └─> Click "View Option" ─┐
   │                                                            │
   └─> Click Project Card ─────────> Estimate Option (/estimate-option) ◄─┘
       │                              │
       │                              ├─> Click "Delete" on line item (removes room)
       │                              │
       │                              └─> Click "+ Add" on Services
       │                                  │
       │                                  ▼
       │                              Modal appears
       │                              │
       │                              └─> Click "From template"
       │                                  │
       │                                  ▼
       │                              Template Selection (/template-selection)
       │                              │
       │                              └─> Select "Interior Painting"
       │                                  │
       │                                  ▼
       │                              Room Selection (/room-selection)
       │                              │
       │                              └─> Select rooms (e.g., Living Room, Bedroom)
       │                                  │
       │                                  ▼
       │                              Room Configuration (/room-config/living-room)
       │                              │
       │                              ├─> Enter dimensions (L×W×H)
       │                              ├─> Select coats (1-3)
       │                              ├─> Choose colors (walls, ceilings, baseboards)
       │                              ├─> See real-time pricing
       │                              │
       │                              └─> Click "Save"
       │                                  │
       │                                  ▼
       └────────────────────────────> Estimate Option (line item appears!)
```

### User Flow Diagram (ASCII Art)

```
┌──────────────────────────────────────────────────────────────┐
│                         HOME PAGE                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  Estimate #28739                                         │ │
│  │  Jonathan & Elizabeth Anderson          [Click me!]     │ │
│  └─────────────────────────────────────────────────────────┘ │
└────────────────────┬─────────────────────────────────────────┘
                     ▼
┌──────────────────────────────────────────────────────────────┐
│                   ESTIMATE DASHBOARD                          │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  [Present] [Send] [Copy to Job]                         │ │
│  │                                                           │ │
│  │  Overview | Options | Notes | Attachments               │ │
│  │                                                           │ │
│  │  ┌────────────────────────────────┐                     │ │
│  │  │ Painting Project - All Rooms    │  ← Click card!    │ │
│  │  │ Budget-friendly | Sherwin-Williams │                │ │
│  │  └────────────────────────────────┘                     │ │
│  └─────────────────────────────────────────────────────────┘ │
└────────────────────┬─────────────────────────────────────────┘
                     ▼
┌──────────────────────────────────────────────────────────────┐
│                    ESTIMATE OPTION                            │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  Painting Project - All Rooms                           │ │
│  │  [Approve]                                               │ │
│  │                                                           │ │
│  │  Line items | Attachments | Details                     │ │
│  │                                                           │ │
│  │  ┌─────────────────────────────────────┐               │ │
│  │  │ Services • $840.00        [+ Add] ← Click!         │ │
│  │  └─────────────────────────────────────┘               │ │
│  │                                                           │ │
│  │  ┌─────────────────────────────────────┐               │ │
│  │  │ Living Room                    [X]  ← Delete        │ │
│  │  │ 12' × 9' × 9'                                        │ │
│  │  │ Walls: Grey Haven • 378 sqft  $567                  │ │
│  │  │ Ceilings: White • 108 sqft    $189                  │ │
│  │  │ Baseboards: White • 42 ft     $84                   │ │
│  │  │ Total: $840.00                                       │ │
│  │  └─────────────────────────────────────┘               │ │
│  └─────────────────────────────────────────────────────────┘ │
└────────────────────┬─────────────────────────────────────────┘
                     ▼
              [+ Add] clicked
                     ▼
┌──────────────────────────────────────────────────────────────┐
│                        MODAL POPUP                            │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  [From template]      ← Click this!                     │ │
│  │  [Add line items]                                        │ │
│  │  [Start with voice]                                      │ │
│  └─────────────────────────────────────────────────────────┘ │
└────────────────────┬─────────────────────────────────────────┘
                     ▼
┌──────────────────────────────────────────────────────────────┐
│                  TEMPLATE SELECTION                           │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  [Interior Painting]     ← Click!                       │ │
│  │  [Exterior Painting]                                     │ │
│  │  [Inspections & Diagnostics]                            │ │
│  └─────────────────────────────────────────────────────────┘ │
└────────────────────┬─────────────────────────────────────────┘
                     ▼
┌──────────────────────────────────────────────────────────────┐
│                    ROOM SELECTION                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  Select rooms:                                           │ │
│  │  ☑ Living Room        ← Check boxes                    │ │
│  │  ☑ Bedroom                                               │ │
│  │  ☐ Kitchen                                               │ │
│  │  ☐ Laundry Room                                          │ │
│  │                                                           │ │
│  │  [Continue with 2 rooms]                                │ │
│  └─────────────────────────────────────────────────────────┘ │
└────────────────────┬─────────────────────────────────────────┘
                     ▼
┌──────────────────────────────────────────────────────────────┐
│                 ROOM CONFIGURATION                            │
│                   (Living Room)                               │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  Dimensions:                                             │ │
│  │  Length:  [12] ft                                        │ │
│  │  Width:   [9] ft                                         │ │
│  │  Height:  [9] ft                                         │ │
│  │                                                           │ │
│  │  Walls:                                                  │ │
│  │  Coats: [2 ▼]  Material: [Sherwin-Williams ▼]          │ │
│  │  Color: [Grey Haven - SW 9564 ▼] 🎨                    │ │
│  │  378 sqft × $1.50 = $567.00                             │ │
│  │                                                           │ │
│  │  Ceilings:                                               │ │
│  │  Coats: [2 ▼]  Material: [Sherwin-Williams ▼]          │ │
│  │  Color: [White ▼]                                        │ │
│  │  108 sqft × $1.75 = $189.00                             │ │
│  │                                                           │ │
│  │  Baseboards:                                             │ │
│  │  Coats: [2 ▼]  Material: [Sherwin-Williams ▼]          │ │
│  │  Color: [White ▼]                                        │ │
│  │  42 ft × $2.00 = $84.00                                 │ │
│  │                                                           │ │
│  │  ─────────────────────────────────────────────          │ │
│  │  [📷]                              Total: $840.00 [Save]│ │
│  └─────────────────────────────────────────────────────────┘ │
└────────────────────┬─────────────────────────────────────────┘
                     ▼
              [Save] clicked
                     ▼
        Returns to ESTIMATE OPTION
         (line item now appears!)
```

---

## 6. Recent Refactoring Work (December 2025)

### NEW FILES Created ✅

#### 1. `/src/constants/index.ts` (87 lines)

**Purpose**: Single source of truth for all configuration
**Impact**: No more magic numbers scattered across codebase

**What's Inside**:
```typescript
// Routes - Type-safe navigation
export const ROUTES = {
  HOME: '/',
  ESTIMATE: (id: string) => `/estimate/${id}`,
  // ... 9 more routes
};

// Pricing - Industry standard rates
export const PRICING_RATES = {
  WALLS: { LABOR: 1.125, MATERIAL: 0.375, TOTAL: 1.50 },
  CEILINGS: { LABOR: 1.3125, MATERIAL: 0.4375, TOTAL: 1.75 },
  BASEBOARDS: { LABOR: 1.50, MATERIAL: 0.50, TOTAL: 2.00 }
};

// Validation - Constraints
export const VALIDATION = {
  DIMENSIONS: { MIN_LENGTH: 1, MAX_LENGTH: 100, /* ... */ },
  COATS: { MIN: 1, MAX: 3 }
};

// Storage keys
export const STORAGE_KEYS = {
  ESTIMATE: 'sw_estimate'
};

// Colors - Sherwin-Williams branding
export const COLORS = {
  PRIMARY: '#0060A9',      // SW Blue
  SECONDARY: '#EE3E34',    // SW Red
  // ... more
};

// Defaults
export const DEFAULT_ESTIMATE_ID = '28739';
export const DEFAULT_COATS = 2;
export const DEFAULT_MATERIAL = 'Sherwin-Williams';
export const LABOR_PERCENTAGE = 0.75;
export const MATERIAL_PERCENTAGE = 0.25;
```

**Benefits**:
- Change pricing in one place, updates everywhere
- Type-safe route generation prevents typos
- Easy to update for future requirements

#### 2. `/src/utils/validation.ts` (87 lines)

**Purpose**: Prevent invalid data entry
**Impact**: Better UX, prevents calculation errors

**Functions**:

**`validateDimensions()`**:
```typescript
export const validateDimensions = (
  length: number,
  width: number,
  height: number
): ValidationResult => {
  // Check positive numbers
  if (length <= 0 || width <= 0 || height <= 0) {
    return {
      isValid: false,
      error: 'All dimensions must be positive numbers'
    };
  }

  // Check max limits (from VALIDATION constants)
  if (length > 100 || width > 100 || height > 20) {
    return {
      isValid: false,
      error: `Dimensions exceed maximum allowed (L: 100', W: 100', H: 20')`
    };
  }

  return { isValid: true };
};
```

**Usage** (in `RoomConfiguration.tsx`):
```typescript
const handleSave = () => {
  const validation = validateDimensions(lengthNum, widthNum, heightNum);
  if (!validation.isValid) {
    alert(validation.error);  // Show error to user
    return;  // Don't save
  }

  // Validation passed, proceed with save
  addLineItem(lineItem);
};
```

**`validateCoats()`**:
```typescript
export const validateCoats = (coats: number): ValidationResult => {
  if (coats < 1 || coats > 3) {
    return {
      isValid: false,
      error: 'Number of coats must be between 1 and 3'
    };
  }
  return { isValid: true };
};
```

**`validateNumberInput()`**:
```typescript
export const validateNumberInput = (value: string): ValidationResult => {
  const num = parseFloat(value);

  if (isNaN(num)) {
    return {
      isValid: false,
      error: 'Please enter a valid number'
    };
  }

  if (num <= 0) {
    return {
      isValid: false,
      error: 'Value must be greater than zero'
    };
  }

  return { isValid: true };
};
```

#### 3. `/src/components/ErrorBoundary.tsx` (124 lines)

**Purpose**: Prevent app crashes from breaking entire UI
**Impact**: Better UX - users can recover from errors

**How It Works**:
```typescript
class ErrorBoundary extends Component<Props, State> {
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    // In production, could log to error tracking service (Sentry, etc.)
  }

  render() {
    if (this.state.hasError) {
      // Show fallback UI instead of white screen
      return (
        <Container maxWidth="sm">
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h4" color="error">
              Oops! Something went wrong
            </Typography>
            <Typography variant="body1" sx={{ my: 2 }}>
              {this.state.error?.message}
            </Typography>

            <Button onClick={() => window.location.reload()}>
              Reload App
            </Button>

            <Button onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}>
              Clear Data & Reload
            </Button>
          </Box>
        </Container>
      );
    }

    return this.props.children;  // Normal render when no error
  }
}
```

**Integration** (in `App.tsx`):
```typescript
function App() {
  return (
    <ErrorBoundary>  {/* ← Wraps entire app */}
      <ThemeProvider theme={theme}>
        <EstimateProvider>
          <BrowserRouter>
            <Routes>{/* ... */}</Routes>
          </BrowserRouter>
        </EstimateProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
```

### UPDATED FILES Enhanced ✅

#### 1. `/src/utils/storage.ts`

**Before**: Direct localStorage calls (could crash on quota exceeded)
**After**: Try/catch error handling

```typescript
export const storage = {
  get: <T>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error reading from localStorage (key: ${key}):`, error);
      return null;  // Graceful fallback
    }
  },

  set: <T>(key: string, value: T): boolean => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error writing to localStorage (key: ${key}):`, error);
      // Could notify user: "Storage full, please clear data"
      return false;
    }
  },

  // New helper: Clear all data and reload
  clearAndReload: (): void => {
    storage.clear();
    window.location.reload();
  }
};
```

#### 2. `/src/context/EstimateContext.tsx`

**Changes**:
- Uses `STORAGE_KEYS.ESTIMATE` instead of hardcoded string
- Uses `LABOR_PERCENTAGE` and `MATERIAL_PERCENTAGE` constants

```typescript
// Before
const saved = storage.get<Estimate>('sw_estimate');
const totalLabor = Math.round(grandTotal * 0.75);

// After
const saved = storage.get<Estimate>(STORAGE_KEYS.ESTIMATE);
const totalLabor = Math.round(grandTotal * LABOR_PERCENTAGE);
```

#### 3. `/src/pages/RoomConfiguration.tsx`

**Changes**:
- Uses `PRICING_RATES` constants instead of hardcoded values
- Uses `validateDimensions()` and `validateCoats()`
- Uses `ROUTES` constants for navigation
- Uses `DEFAULT_MATERIAL` constant

```typescript
// Before
const wallsLaborRate = 1.125;
const wallsMaterialRate = 0.375;
navigate('/estimate-option');

// After
const wallsLaborRate = PRICING_RATES.WALLS.LABOR;
const wallsMaterialRate = PRICING_RATES.WALLS.MATERIAL;
navigate(ROUTES.ESTIMATE_OPTION);
```

#### 4-6. Navigation Updates

**Files**: `EstimateOption.tsx`, `EstimateDashboard.tsx`, `RoomConfiguration.tsx`

**Changes**: All hardcoded route strings replaced with `ROUTES` constants

```typescript
// Before
navigate('/estimate/28739');
navigate('/estimate-option');
navigate('/room-selection');

// After
navigate(ROUTES.ESTIMATE(DEFAULT_ESTIMATE_ID));
navigate(ROUTES.ESTIMATE_OPTION);
navigate(ROUTES.ROOM_SELECTION);
```

---

## 7. Coding Conventions & Patterns

### Component Structure Pattern

**Standard Template**:
```typescript
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  // ... other MUI components
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  // ... other icons
} from '@mui/icons-material';
import { useEstimate } from '../context/EstimateContext';
import { ROUTES } from '../constants';

export default function MyComponent() {
  // 1. Hooks (always at top)
  const navigate = useNavigate();
  const { estimate, addLineItem } = useEstimate();

  // 2. Local state
  const [value, setValue] = useState('');

  // 3. Computed values
  const total = parseFloat(value) * 10;

  // 4. Event handlers
  const handleSave = () => {
    addLineItem(/* ... */);
    navigate(ROUTES.NEXT_PAGE);
  };

  // 5. Render
  return (
    <Container maxWidth="sm" sx={{ py: 2, pb: 10 }}>
      {/* Content */}
      <Box sx={{ position: 'fixed', bottom: 0, /* ... */ }}>
        <Button onClick={handleSave}>Save</Button>
      </Box>
    </Container>
  );
}
```

### MUI Styling Conventions

**Use `sx` prop** (inline styles):
```typescript
// ✅ GOOD - Preferred approach
<Box sx={{
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  py: 2,                // padding-y: 16px (2 × 8px spacing unit)
  px: 1.5,              // padding-x: 12px
  mb: 2,                // margin-bottom: 16px
  bgcolor: '#f8f9fa',   // background-color
  borderRadius: 2,      // 16px (2 × 8px)
}}>
```

**Theme Spacing**:
- Base unit: `8px`
- `sx={{ py: 1 }}` = `padding-y: 8px`
- `sx={{ py: 2 }}` = `padding-y: 16px`
- `sx={{ py: 1.5 }}` = `padding-y: 12px`

**Sherwin-Williams Colors**:
```typescript
// Primary blue
sx={{ bgcolor: '#0060A9' }}

// On hover
sx={{
  bgcolor: '#0060A9',
  '&:hover': {
    bgcolor: '#004d8a'  // Darker blue
  }
}}

// Secondary red
sx={{ color: '#EE3E34' }}
```

**Mobile-First Fixed Bottoms**:
```typescript
// Fixed action bar at bottom
<Box sx={{
  position: 'fixed',
  bottom: 0,
  left: 0,
  right: 0,
  bgcolor: 'white',
  borderTop: '1px solid #e0e0e0',
  p: 1.5,
  display: 'flex',
  justifyContent: 'space-between',
  zIndex: 1000
}}>
```

### Navigation Patterns

**Using ROUTES Constants**:
```typescript
// ✅ GOOD - Type-safe, refactorable
import { ROUTES } from '../constants';

// Static routes
navigate(ROUTES.HOME);
navigate(ROUTES.TEMPLATE_SELECTION);

// Dynamic routes
navigate(ROUTES.ESTIMATE('28739'));
navigate(ROUTES.ROOM_CONFIG('living-room'));

// With state
navigate(ROUTES.ROOM_SELECTION, {
  state: { selectedRooms: ['living-room', 'bedroom'] }
});
```

**❌ BAD - Avoid**:
```typescript
// Hardcoded strings (fragile, not refactorable)
navigate('/template-selection');
navigate(`/room-config/${roomId}`);
```

**Back Button Pattern**:
```typescript
<IconButton
  onClick={() => navigate(ROUTES.HOME)}
  size="small"
  sx={{ p: 0.5 }}
>
  <ArrowBackIcon fontSize="small" />
</IconButton>
```

### State Management Patterns

**Global State (EstimateContext)**:
```typescript
// Get state and methods
const { estimate, addLineItem, updateLineItem, removeLineItem } = useEstimate();

// Read data
const totalCost = estimate.grandTotal;
const lineItems = estimate.lineItems;

// Modify data
addLineItem(newLineItem);           // Add new room
updateLineItem(id, updatedItem);    // Edit existing room
removeLineItem(id);                 // Delete room
```

**Local Form State**:
```typescript
// String inputs (controlled components)
const [length, setLength] = useState('');

<TextField
  value={length}
  onChange={(e) => setLength(e.target.value)}
  type="number"
/>

// Number state (non-string)
const [coats, setCoats] = useState(2);

<Select
  value={coats}
  onChange={(e) => setCoats(Number(e.target.value))}
>
  <MenuItem value={1}>1 coat</MenuItem>
  <MenuItem value={2}>2 coats</MenuItem>
  <MenuItem value={3}>3 coats</MenuItem>
</Select>
```

**Computed Values** (recalculate on every render):
```typescript
// Parse string inputs to numbers
const lengthNum = parseFloat(length) || 0;
const widthNum = parseFloat(width) || 0;

// Calculate derived values
const wallSqft = 2 * (lengthNum + widthNum) * heightNum;
const total = wallSqft * PRICING_RATES.WALLS.TOTAL;

// Display updates automatically when inputs change
<Typography>${total.toFixed(2)}</Typography>
```

### TypeScript Conventions

**Import Types**:
```typescript
import type { LineItem, Estimate } from '../types';
```

**Function Parameters**:
```typescript
// Type inline
function handleSave(lineItem: LineItem): void {
  addLineItem(lineItem);
}

// Or use interface
interface SaveParams {
  roomId: string;
  dimensions: RoomDimensions;
}

function handleSave({ roomId, dimensions }: SaveParams): void {
  // ...
}
```

**Type Assertions** (when necessary):
```typescript
// Cast to specific union type
const lineItem: LineItem = {
  // ...
  components: [
    {
      coats: wallsCoats as 1 | 2 | 3,  // TypeScript literal type
      // ...
    }
  ]
};
```

---

## 8. What's Working Today

### Complete Features ✅

**1. End-to-End Estimate Creation**
- User can create full estimate from start to finish
- Add multiple rooms with different configurations
- See real-time pricing calculations
- Data persists across sessions

**2. Room Configuration**
- Input dimensions (length × width × height)
- Select coats (1-3) for walls, ceilings, baseboards
- Choose paint colors from 9 Sherwin-Williams options
- Real-time area and pricing calculations
- Visual color swatches with dropdown

**3. Line Item Management**
- Add rooms to estimate
- View all rooms in card format with component breakdown
- Delete rooms (with visual feedback)
- Automatic totals recalculation

**4. Pricing Calculations**
- Industry-accurate rates (2025 standards)
- Walls: $1.50/sqft
- Ceilings: $1.75/sqft
- Baseboards: $2.00/linear ft
- 75/25 labor/material split
- Real-time updates as user types

**5. Data Persistence**
- localStorage integration
- Survives page refresh
- Auto-save on every change
- Error handling for quota exceeded

**6. Error Protection**
- ErrorBoundary catches crashes
- User can reload or clear data
- Error messages displayed

**7. Input Validation**
- Dimensions must be positive, within limits
- Coats must be 1-3
- Alert messages for invalid input

**8. Presentation Mode**
- Beautiful gradient background
- Clean card layout
- Professional estimate display
- "View Option" button returns to editing

**9. Navigation Flow**
- Complete routing between all pages
- Type-safe ROUTES constants
- Back buttons on all pages
- Modal for service selection

**10. Mobile-First Design**
- Fixed bottom action bars
- Touch-friendly button sizes (44px min)
- Responsive Container (maxWidth="sm" = 600px)
- Smooth scrolling on all pages

---

## 9. What's Left to Build

### High Priority 🔴

**1. Edit Line Items**
- **Current**: Can only add/delete
- **Needed**: Edit existing room configuration
- **Approach**: Add "Edit" button next to "Delete" → navigate to RoomConfiguration with pre-filled data
- **Files**: `EstimateOption.tsx`, `RoomConfiguration.tsx`

**2. Multiple Estimates**
- **Current**: Only one estimate (#28739) hardcoded
- **Needed**: Create new estimates, list all estimates
- **Approach**: Add "New Estimate" button on Home page, generate unique IDs
- **Files**: `Home.tsx`, `EstimateContext.tsx`

**3. Discount Calculation**
- **Current**: "+ Add discount" button is dead
- **Needed**: Apply percentage or fixed amount discount
- **Approach**: Modal with discount input, update grandTotal
- **Files**: `EstimateOption.tsx`

**4. Tax Calculation**
- **Current**: "Tax rate • $0.00" is static
- **Needed**: Apply configurable tax percentage
- **Approach**: Add tax rate input, multiply grandTotal
- **Files**: `EstimateOption.tsx`, `types/index.ts` (add tax field to Estimate)

### Medium Priority 🟡

**5. Deposit Tracking**
- **Current**: "+ Add deposit" button is dead
- **Needed**: Track deposit amount and due date
- **Files**: `EstimateOption.tsx`

**6. Attachments/Photos**
- **Current**: "Attachments" tab is empty
- **Needed**: Upload room photos, view in gallery
- **Approach**: Use camera API or file input, store URLs in estimate.attachments
- **Files**: `EstimateOption.tsx`, new `PhotoGallery.tsx`

**7. Notes Section**
- **Current**: "Notes" tab is empty
- **Needed**: Add text notes to estimate
- **Files**: `EstimateDashboard.tsx`, `types/index.ts` (estimate.notes already exists)

**8. Export to PDF**
- **Current**: No export functionality
- **Needed**: Generate printable PDF of estimate
- **Approach**: Use library like `react-pdf` or `jsPDF`
- **Files**: New util, add button to `EstimatePresentation.tsx`

### Low Priority 🟢

**9. Integration of ColorSelection.tsx**
- **Current**: Standalone page exists but not used (color selection happens inline in RoomConfiguration)
- **Needed**: Either integrate or remove
- **Approach**: Replace inline color dropdowns with navigation to ColorSelection page
- **Files**: `RoomConfiguration.tsx`, `ColorSelection.tsx`

**10. Cleanup Stub Pages**
- **Current**: Profile, Settings, old Dashboard are empty/healthcare-themed
- **Needed**: Remove or repurpose
- **Files**: `Profile.tsx`, `Settings.tsx`, `Dashboard.tsx`

**11. Send Functionality**
- **Current**: "Send" button on dashboard is dead
- **Needed**: Email or share estimate
- **Approach**: Use Web Share API or email link
- **Files**: `EstimateDashboard.tsx`

**12. "Copy to Job" Feature**
- **Current**: Button is dead
- **Needed**: Convert estimate to actual job (future feature)
- **Files**: `EstimateDashboard.tsx`

---

## 10. Known Issues & Gotchas

### Stub/Unused Components ⚠️

**1. Profile & Settings Pages**
- **Status**: Empty placeholders
- **Action**: Safe to ignore or remove
- **Files**: `/src/pages/Profile.tsx`, `/src/pages/Settings.tsx`

**2. Old Dashboard**
- **Status**: Healthcare-themed from original HCP template
- **Action**: Not part of estimation flow, safe to ignore
- **File**: `/src/pages/Dashboard.tsx`

**3. BottomNav Component**
- **Status**: Exists but not used in main flow
- **Action**: May be integrated later for tab navigation
- **File**: `/src/components/layout/BottomNav.tsx`

**4. ColorSelection Page**
- **Status**: Fully built but not integrated
- **Issue**: Color selection happens inline in RoomConfiguration with dropdowns
- **Action**: Either integrate (replace dropdowns with navigation) or remove
- **File**: `/src/pages/ColorSelection.tsx`

### Navigation Inconsistencies ⚠️

**Some hardcoded strings remain**:
```typescript
// Example in AdditionalItems.tsx
navigate('/final-summary');  // Should use ROUTES.FINAL_SUMMARY

// Example in LineItemDetails.tsx
navigate('/template-selection');  // Should use ROUTES.TEMPLATE_SELECTION
```

**Action**: Replace with ROUTES constants for consistency

### LocalStorage Gotchas ⚠️

**1. Storage Quota**
- **Issue**: localStorage has 5-10MB limit (browser dependent)
- **Risk**: Large estimates with many photos could exceed quota
- **Mitigation**: Error boundary + storage.set() returns false on failure
- **Future**: Consider IndexedDB for larger data

**2. Data Corruption**
- **Issue**: Manual editing of localStorage can break app
- **Mitigation**: Error boundary + storage.get() returns null on parse error
- **Recovery**: "Clear Data & Reload" button in ErrorBoundary

**3. Cross-Device Sync**
- **Issue**: Data only stored locally (doesn't sync across devices)
- **Expected**: Demo app behavior (no backend)
- **Future**: Add backend API for cloud storage

### Calculation Edge Cases ⚠️

**1. Extremely Large Rooms**
- **Issue**: No upper validation limit enforced in UI (though constants define MAX values)
- **Example**: 10,000 ft × 10,000 ft room would calculate correctly but be unrealistic
- **Mitigation**: Validation.ts checks limits, but needs UI integration
- **Action**: Ensure `validateDimensions()` is called before save

**2. Zero or Negative Dimensions**
- **Status**: ✅ Handled by validation
- **Behavior**: Alert shown, save blocked

**3. Rounding**
- **Issue**: Using `Math.round()` for totals could cause penny discrepancies
- **Current**: Acceptable for demo
- **Future**: Use precise decimal library if needed

### TypeScript Strictness ⚠️

**Type Assertions Required**:
```typescript
// Coats must be cast to literal union type
coats: wallsCoats as 1 | 2 | 3
```

**Non-null Assertions** (use sparingly):
```typescript
roomId: roomId!  // Assert roomId is not undefined
```

**Action**: Minimize use, prefer proper type guards

---

## 11. Testing Guidance

### Manual Testing Checklist

**✅ Dimension Validation**:
- [ ] Enter negative length → should show error
- [ ] Enter zero width → should show error
- [ ] Enter 101' length → should show "exceeds maximum" error
- [ ] Enter 21' height → should show "exceeds maximum" error
- [ ] Enter valid dimensions (e.g., 12×9×9) → should save successfully

**✅ Coats Validation**:
- [ ] UI prevents selecting < 1 or > 3 coats (dropdown constraint)
- [ ] Backend validation in place if manually set

**✅ Pricing Calculations**:
Test case: 12' × 9' × 9' room
- [ ] Walls: 378 sqft × $1.50 = $567.00
- [ ] Ceilings: 108 sqft × $1.75 = $189.00
- [ ] Baseboards: 42 ft × $2.00 = $84.00
- [ ] Total: $840.00
- [ ] Labor (75%): $630.00
- [ ] Material (25%): $210.00

**✅ localStorage Persistence**:
- [ ] Create estimate with 2 rooms
- [ ] Refresh page → data persists
- [ ] Close tab, reopen → data still there
- [ ] Click "Clear Data & Reload" → data cleared

**✅ Line Item Management**:
- [ ] Add room → appears in estimate
- [ ] Add 2nd room → total updates
- [ ] Delete room → total recalculates
- [ ] Delete all rooms → total = $0

**✅ Navigation Flow**:
- [ ] Home → Dashboard → Estimate Option
- [ ] Click "+ Add" → Modal opens
- [ ] "From template" → Template Selection
- [ ] Select template → Room Selection
- [ ] Select rooms → Room Configuration
- [ ] Save → Returns to Estimate Option
- [ ] Back buttons work on all pages

**✅ Mobile Responsiveness**:
- [ ] Fixed bottom bars stay at bottom
- [ ] Content doesn't hide behind fixed bars (padding-bottom)
- [ ] Buttons are touch-friendly (44px min)
- [ ] Scrolling works smoothly
- [ ] No horizontal overflow

### Edge Cases to Test

**❌ localStorage Quota Exceeded**:
```typescript
// Simulate full localStorage
try {
  for (let i = 0; i < 1000; i++) {
    localStorage.setItem(`test-${i}`, 'x'.repeat(10000));
  }
} catch (e) {
  console.log('localStorage full!');
}

// App should:
// 1. Catch error in storage.set()
// 2. Log to console
// 3. Continue functioning (read-only mode)
```

**❌ Corrupted localStorage Data**:
```typescript
// Manually corrupt data
localStorage.setItem('sw_estimate', '{invalid json}');

// Reload page
// App should:
// 1. Catch parse error in storage.get()
// 2. Return null (fallback to empty estimate)
// 3. Not crash
```

**❌ Component Error**:
```typescript
// Force a React error (e.g., throw in render)
throw new Error('Test error');

// App should:
// 1. ErrorBoundary catches error
// 2. Shows fallback UI
// 3. User can reload or clear data
```

### Testing on Real Devices

**iOS Safari** (iPhone):
- [ ] PWA installation ("Add to Home Screen")
- [ ] Standalone mode works (no browser chrome)
- [ ] Fixed bottom bars respect safe area
- [ ] Touch targets are finger-friendly
- [ ] Scrolling feels native
- [ ] localStorage persists

**Android Chrome**:
- [ ] PWA installation prompt
- [ ] Standalone mode works
- [ ] Back button works as expected
- [ ] localStorage persists
- [ ] Performance is smooth

**Desktop Browsers**:
- [ ] Chrome: All features work
- [ ] Firefox: All features work
- [ ] Safari: All features work
- [ ] Edge: All features work

### Automated Testing (Future)

**Unit Tests** (Jest + React Testing Library):
```typescript
// Example: Test pricing calculation
describe('Pricing Calculations', () => {
  it('calculates wall sqft correctly', () => {
    const result = calculateWallSqft(12, 9, 9);
    expect(result).toBe(378);
  });

  it('calculates total correctly', () => {
    const lineItem = createLineItem(12, 9, 9);
    expect(lineItem.total).toBe(840);
  });
});
```

**Component Tests**:
```typescript
// Example: Test RoomConfiguration
test('updates total when dimensions change', () => {
  render(<RoomConfiguration />);

  const lengthInput = screen.getByLabelText('Length');
  fireEvent.change(lengthInput, { target: { value: '12' } });

  const widthInput = screen.getByLabelText('Width');
  fireEvent.change(widthInput, { target: { value: '9' } });

  const heightInput = screen.getByLabelText('Height');
  fireEvent.change(heightInput, { target: { value: '9' } });

  expect(screen.getByText('$840.00')).toBeInTheDocument();
});
```

**E2E Tests** (Playwright or Cypress):
```typescript
// Example: Full estimate creation flow
test('can create complete estimate', async ({ page }) => {
  await page.goto('/');
  await page.click('text=Estimate #28739');
  await page.click('text=Painting Project');
  await page.click('button:has-text("+ Add")');
  await page.click('text=From template');
  await page.click('text=Interior Painting');
  await page.check('text=Living Room');
  await page.click('button:has-text("Continue")');

  await page.fill('[name="length"]', '12');
  await page.fill('[name="width"]', '9');
  await page.fill('[name="height"]', '9');

  await page.click('button:has-text("Save")');

  await expect(page.locator('text=$840.00')).toBeVisible();
});
```

---

## 12. Working with the User

### User Profile 👤

**Name**: Jackson
**Coding Experience**: ZERO (complete beginner)
**Role**: QA / Middleman between Claude Code and ChatGPT
**Goal**: Get this app ready for January 25th booth demo

**What This Means for You**:
- **Explain everything** in plain language
- **Avoid jargon** or define it when used
- **Provide context** for technical decisions
- **Give step-by-step** instructions when needed
- **Confirm understanding** before implementing

### Communication Style Guide

**❌ BAD - Too Technical**:
> "I'll refactor the EstimateContext reducer to use immer for immutable updates and memoize the selector with useSelector to prevent unnecessary re-renders."

**✅ GOOD - Clear Explanation**:
> "I'll update the code that manages the estimate data. Right now it's creating new copies of the data every time, which can be slow. I'll use a library called 'immer' that makes this faster and easier. This won't change how the app works—it'll just make it run smoother."

**❌ BAD - Assuming Knowledge**:
> "The type assertion is failing because you need to cast the union type to the literal."

**✅ GOOD - Teaching**:
> "There's a TypeScript error because it expects an exact value (1, 2, or 3) but we're giving it a number that could be anything. We need to tell TypeScript 'trust us, this number is definitely 1, 2, or 3' by adding `as 1 | 2 | 3` after it."

**❌ BAD - No Context**:
> "I added error handling."

**✅ GOOD - With Context**:
> "I added error handling for the localStorage feature. Before, if someone's phone had no storage space left, the app would crash. Now it catches that error and shows a message instead of crashing."

### Quality Expectations

**1. Screenshot Fidelity** (CRITICAL):
- Match provided screenshots **exactly** (1:1 visual fidelity)
- Spacing, colors, fonts, layout must match
- "Close enough" is not acceptable for demo
- User will compare side-by-side

**2. Pricing Accuracy** (CRITICAL):
- Calculations must use exact rates from `PRICING_RATES`
- Verify with manual calculation before committing
- Example: 12×9×9 room MUST be $840, not $839 or $841

**3. Mobile-First Design** (CRITICAL):
- Test on actual mobile device if possible
- Fixed bottom bars must not cover content
- Touch targets minimum 44px × 44px
- Scrolling must be smooth

**4. Type Safety** (IMPORTANT):
- No `any` types (use proper TypeScript)
- No `// @ts-ignore` comments
- Fix type errors, don't suppress them

**5. Code Cleanliness** (IMPORTANT):
- Follow existing patterns
- Use ROUTES constants
- Extract magic numbers to constants
- Add comments for complex logic

### Workflow with Claude Code

**You Are Co-Developers**:
- You (ChatGPT) and Claude Code are **peers**, not competitors
- User will copy/paste code and screenshots between both of you
- **Coordinate** on who builds what
- **Review** each other's work when asked

**Typical Flow**:
1. User shares screenshot or feature request with Claude Code
2. Claude Code implements initial version
3. User copies implementation to you (ChatGPT) for review
4. You suggest improvements or catch bugs
5. User copies feedback back to Claude Code
6. Iterate until feature is complete

**OR**:
1. User asks you (ChatGPT) to build a feature
2. You provide implementation
3. User copies to Claude Code for integration
4. Claude Code suggests improvements or catches bugs
5. User copies feedback back to you
6. Iterate until feature is complete

**Division of Labor** (Suggested):
- **Claude Code**: Knows the existing codebase well, good for refactoring and integration
- **You (ChatGPT)**: Can provide fresh perspective, good for new features and reviews
- **Coordinate** to avoid duplicating work or creating conflicts

### When User Asks for Help

**Understanding the Codebase**:
> "Where is [feature] implemented?"

**Answer with**:
- File path: `/src/pages/FileName.tsx`
- Line numbers if relevant: "Lines 120-150"
- Brief explanation of what it does
- How it connects to other parts

**Debugging**:
> "This isn't working, help!"

**Ask for**:
- What was expected?
- What actually happened?
- Error messages (screenshot or copy/paste)
- Which page/feature?

**Then**:
- Identify likely cause
- Explain in plain language
- Provide fix with explanation
- Verify fix resolves issue

**Code Reviews**:
> "Does this look right?"

**Check for**:
- Type safety (no `any`, no `@ts-ignore`)
- Uses ROUTES constants (not hardcoded strings)
- Uses PRICING_RATES constants (not magic numbers)
- Follows existing patterns
- Mobile-friendly (fixed bottoms, touch targets)
- No console errors

**Provide**:
- ✅ What's good
- ⚠️ What could be better
- 🔧 How to improve it
- 💡 Why it matters

---

## 13. Quick Reference Tables

### Key Constants

| Constant | Value | Usage |
|----------|-------|-------|
| `DEFAULT_ESTIMATE_ID` | `'28739'` | Hardcoded estimate ID for demo |
| `DEFAULT_COATS` | `2` | Default number of paint coats |
| `DEFAULT_MATERIAL` | `'Sherwin-Williams'` | Default paint brand |
| `LABOR_PERCENTAGE` | `0.75` | 75% of total goes to labor |
| `MATERIAL_PERCENTAGE` | `0.25` | 25% of total goes to materials |

### Validation Limits

| Field | Min | Max | Notes |
|-------|-----|-----|-------|
| Length | 1' | 100' | Room length in feet |
| Width | 1' | 100' | Room width in feet |
| Height | 1' | 20' | Room height in feet |
| Coats | 1 | 3 | Number of paint coats |

### Pricing Rates (2025 Industry Standard)

| Surface | Labor | Material | Total | Unit |
|---------|-------|----------|-------|------|
| Walls | $1.125 | $0.375 | $1.50 | per sqft |
| Ceilings | $1.3125 | $0.4375 | $1.75 | per sqft |
| Baseboards | $1.50 | $0.50 | $2.00 | per linear ft |

### Routes

| Route Name | Path | Dynamic? |
|------------|------|----------|
| `ROUTES.HOME` | `/` | No |
| `ROUTES.ESTIMATE(id)` | `/estimate/:id` | Yes |
| `ROUTES.ESTIMATE_OPTION` | `/estimate-option` | No |
| `ROUTES.ESTIMATE_PRESENTATION` | `/estimate-presentation` | No |
| `ROUTES.TEMPLATE_SELECTION` | `/template-selection` | No |
| `ROUTES.ROOM_SELECTION` | `/room-selection` | No |
| `ROUTES.ROOM_CONFIG(roomId)` | `/room-config/:roomId` | Yes |
| `ROUTES.COLOR_SELECTION` | `/color-selection` | No |
| `ROUTES.LINE_ITEM_DETAILS` | `/line-item-details` | No |
| `ROUTES.ADDITIONAL_ITEMS` | `/additional-items` | No |
| `ROUTES.FINAL_SUMMARY` | `/final-summary` | No |

### Sherwin-Williams Colors

| Name | Code | Hex |
|------|------|-----|
| Grey Haven | SW 9564 | #B8B9BA |
| Sweater Weather | SW 9548 | #C4C5C3 |
| Abalone Shell | SW 6050 | #E4D9D0 |
| Silver Strand | SW 7057 | #C8CBCC |
| Light French Grey | SW 0055 | #C6C7C8 |
| Shrikale | SW 9173 | #C9C8C5 |
| Loogne | SW 7606 | #B9B8B5 |
| Moth Wing | SW 9174 | #C9C5BE |
| Powder/Pewter | SW 6708 | #B1AFA9 |

### Available Rooms

- Living Room
- Dining Room
- Bedroom
- Kitchen
- Laundry Room
- Bathroom

### Service Templates

- Interior Painting
- Exterior Painting
- Inspections & Diagnostics
- Add-ons & Accessories

---

## 14. Critical Files Reference

### Top 6 Most Important Files

#### 1. `/src/context/EstimateContext.tsx` (123 lines)

**Why Critical**: Global state management - if this breaks, entire app breaks

**What It Does**:
- Manages estimate state (all rooms, totals, customer info)
- CRUD operations for line items
- Automatic totals calculation
- localStorage persistence

**Key Exports**:
```typescript
useEstimate()  // Hook to access context
EstimateProvider  // Wrapper component
```

**When to Edit**:
- Adding new fields to estimate (e.g., tax, discount)
- Changing calculation logic
- Adding new state operations

---

#### 2. `/src/pages/RoomConfiguration.tsx` (746 lines)

**Why Critical**: Most complex page - handles all room input and calculations

**What It Does**:
- Collects room dimensions (L×W×H)
- Configures walls (coats, material, color)
- Configures ceilings (coats, material, color)
- Configures baseboards (coats, material, color)
- Real-time pricing calculations
- Validation before save
- Creates LineItem object and saves to context

**Key Sections**:
- Lines 35-52: State declarations (13 pieces of local state!)
- Lines 54-61: Area calculations
- Lines 63-72: Pricing rates (from constants)
- Lines 73-90: Price calculations
- Lines 99-117: Validation before save
- Lines 119-167: Building components array
- Lines 189-193: Fixed bottom bar with total

**When to Edit**:
- Changing room input fields
- Adding new surface types (e.g., doors, windows)
- Modifying calculation formulas
- Updating validation rules

---

#### 3. `/src/pages/EstimateOption.tsx` (512 lines)

**Why Critical**: Main hub page - where users spend most time

**What It Does**:
- Displays all line items with full breakdown
- Shows services total
- "+ Add" button with modal for adding rooms
- Delete functionality for line items
- Materials, Tax, Discount sections (UI only for now)
- Fixed bottom bar with grand total

**Key Sections**:
- Lines 32-39: Calculate totals
- Lines 155-169: Services section with Add button
- Lines 172-273: Line item cards (map over estimate.lineItems)
- Lines 191-203: Delete button with hover effect
- Lines 383-409: Fixed bottom bar with total
- Lines 411-508: Service modal with 3 options

**When to Edit**:
- Adding edit functionality
- Implementing discount/tax
- Changing line item card design
- Modifying modal options

---

#### 4. `/src/constants/index.ts` (87 lines)

**Why Critical**: Single source of truth for all configuration

**What It Contains**:
- `ROUTES` - All route paths
- `PRICING_RATES` - Industry rates (MOST CRITICAL!)
- `VALIDATION` - Min/max limits
- `STORAGE_KEYS` - localStorage keys
- `COLORS` - Brand colors
- `DEFAULT_*` - Default values

**When to Edit**:
- Changing pricing rates
- Adding new routes
- Updating validation limits
- Adding new constants

**⚠️ CAUTION**: Changes here affect entire app!

---

#### 5. `/src/types/index.ts` (TypeScript interfaces)

**Why Critical**: Defines data structures for entire app

**What It Contains**:
- `PaintColor` - Color data structure
- `Room` - Room data structure
- `RoomDimensions` - L×W×H
- `SurfaceConfig` - Paint configuration
- `LineItemComponent` - One surface (walls/ceilings/baseboards)
- `LineItem` - One complete room
- `Estimate` - Complete estimate with all rooms

**When to Edit**:
- Adding new fields to estimate (e.g., tax, discount)
- Creating new data structures
- Changing existing interfaces

**⚠️ NOTE**: Changing interfaces may require updates across many files!

---

#### 6. `/src/data/mockData.ts` (Mock data)

**Why Critical**: Provides all paint colors, rooms, and templates

**What It Contains**:
- `MOCK_PAINT_COLORS` - 9 Sherwin-Williams colors
- `MOCK_SERVICE_TEMPLATES` - 4 service types
- `MOCK_ROOMS` - 6 available rooms
- `INITIAL_ESTIMATE` - Default estimate data

**When to Edit**:
- Adding new paint colors
- Adding new room types
- Changing default customer name
- Adding new service templates

---

### Other Important Files

| File | Lines | Purpose |
|------|-------|---------|
| `/src/utils/validation.ts` | 87 | Input validation functions |
| `/src/utils/storage.ts` | 75 | localStorage wrapper with error handling |
| `/src/components/ErrorBoundary.tsx` | 124 | Crash protection |
| `/src/pages/EstimateDashboard.tsx` | 337 | Overview page |
| `/src/pages/EstimatePresentation.tsx` | 134 | Presentation view |
| `/src/App.tsx` | 52 | Route definitions |
| `/src/theme/theme.ts` | 32 | MUI theme config |

---

## 15. Technology Stack

### Core Framework

**React 18**
- UI framework
- Functional components with hooks
- No class components (except ErrorBoundary)

**TypeScript**
- Type safety throughout
- Interfaces in `/src/types/index.ts`
- Strict mode enabled

### Build Tool

**Vite**
- Fast dev server
- Hot module replacement (HMR)
- Production bundling

**Commands**:
```bash
npm run dev     # Start dev server (port 5173)
npm run build   # Production build
npm run preview # Preview production build
```

### Routing

**React Router v6**
- Client-side routing
- Dynamic routes (e.g., `/estimate/:id`)
- `useNavigate()` hook

### UI Framework

**Material-UI (MUI) v5**
- Component library
- Theme system
- `sx` prop for styling

**Key Components Used**:
- `Container` - Max-width wrapper
- `Box` - Layout primitive
- `Typography` - Text
- `Button` - Buttons
- `TextField` - Text inputs
- `Select` / `MenuItem` - Dropdowns
- `IconButton` - Icon buttons
- `Card` / `CardContent` - Card layouts
- `Tabs` / `Tab` - Tab navigation
- `Modal` - Modal dialogs
- `Chip` - Chips/badges

### State Management

**React Context**
- `EstimateContext` for global state
- `useState` for local state
- No Redux or Zustand (not needed)

### Data Persistence

**localStorage**
- Browser storage API
- 5-10MB limit (browser dependent)
- Wrapped in `/src/utils/storage.ts`
- Auto-save on every change

### PWA Features

**Service Worker**
- Offline caching
- Generated by Vite PWA plugin
- Auto-updates on new deployment

**Manifest**
- `/public/manifest.webmanifest`
- "Add to Home Screen" prompt
- Standalone mode (no browser chrome)

### Development Tools

**ESLint**
- Linting
- React and TypeScript rules

**TypeScript Compiler**
- Type checking
- Strict mode

---

## 16. Deployment & Timeline

### Hosting Platform

**Vercel** (Recommended)
- Zero-config deployment
- Automatic HTTPS
- GitHub integration (optional)
- Edge network (fast global delivery)

**Deployment Steps**:
```bash
# 1. Build production bundle
npm run build

# 2. Deploy to Vercel (first time)
npx vercel

# 3. Deploy updates
npx vercel --prod
```

**Alternative**: Netlify, GitHub Pages, or any static host

### QR Code Generation

**After Deployment**:
1. Get production URL (e.g., `https://sw-hcp-sandbox.vercel.app`)
2. Generate QR code:
   - Use qr-code-generator.com
   - Or `npx qrcode https://your-url.vercel.app`
3. Print QR code for booth
4. Test scan with phone to verify

### Timeline

**Deadline**: January 25th, 2025

**Status as of December 16, 2025**:
- ✅ Core flow complete
- ✅ Pricing accurate
- ✅ Code refactored
- ⏳ Enhancements phase

**Remaining Time**: ~40 days

**Priority Breakdown**:
- **Critical** (must-have): Core functionality ✅ DONE
- **High** (strongly recommended): Edit, discount, tax
- **Medium** (nice-to-have): Photos, notes, PDF export
- **Low** (if time permits): Cleanup stubs, polish

### Pre-Event Checklist

**2 Weeks Before (January 11)**:
- [ ] All high-priority features complete
- [ ] Tested on real iOS and Android devices
- [ ] Deployed to production URL
- [ ] QR code generated and printed
- [ ] User walkthrough completed (practice demo)

**1 Week Before (January 18)**:
- [ ] Final testing on actual booth devices
- [ ] Backup plan if WiFi fails (offline mode)
- [ ] Screenshots/videos for backup demo
- [ ] User trained on how to guide booth visitors

**Day Before (January 24)**:
- [ ] Test QR code scan at booth location
- [ ] Verify WiFi connectivity
- [ ] Fresh data (clear localStorage)
- [ ] Final smoke test of critical flow

**Event Day (January 25)**:
- [ ] Monitor for issues
- [ ] Have Claude Code and ChatGPT ready for emergency fixes
- [ ] Celebrate successful demo! 🎉

---

## 17. Architecture Review Summary

### Overall Grade: B+ (Good)

**Numeric Score**: 7/10

**Status**: Production-ready for demo environment

### Strengths ✅

1. **Clean React Patterns**
   - Functional components with hooks
   - Proper Context usage
   - Immutable state updates

2. **Proper TypeScript Usage**
   - Type-safe throughout
   - No `any` types
   - Good interface definitions

3. **Working State Management**
   - EstimateContext solid
   - localStorage integration works
   - Automatic totals calculation

4. **Mobile-Responsive Design**
   - MUI responsive components
   - Fixed bottom bars
   - Touch-friendly targets

5. **PWA Functionality**
   - Service worker
   - Installable
   - Offline capable

### Improvements Made (December 2025) ✅

1. **Constants Extraction**
   - Created `/src/constants/index.ts`
   - All magic numbers centralized
   - Type-safe ROUTES

2. **Input Validation**
   - Created `/src/utils/validation.ts`
   - Dimension checks
   - Coats validation

3. **Error Handling**
   - Created `/src/components/ErrorBoundary.tsx`
   - localStorage try/catch
   - Graceful fallbacks

4. **Code Organization**
   - Better file structure
   - Consistent patterns
   - Removed hardcoded values

### Areas for Future Improvement 🔧

1. **Large Component Files**
   - RoomConfiguration.tsx is 746 lines
   - Could extract sub-components
   - Not blocking for demo

2. **No Automated Tests**
   - Manual testing only
   - Could add Jest + React Testing Library
   - Recommended post-event

3. **Bundle Size**
   - 536 KB (161 KB gzipped)
   - Could optimize with code splitting
   - Acceptable for demo

4. **Minimal Error Handling in Edge Cases**
   - localStorage quota exceeded handled
   - Other edge cases may crash
   - ErrorBoundary catches most issues

5. **Accessibility**
   - No ARIA labels on icon buttons
   - No keyboard navigation testing
   - Color contrast not verified
   - Should audit post-event

### Architecture Decisions (Rationale)

**Why React Context over Redux**:
- Simple single-estimate demo (not multi-user app)
- Synchronous updates (no complex async)
- Less boilerplate, faster development
- Sufficient for current requirements

**Why Inline Styles (sx prop) over CSS**:
- Component-scoped styles
- Theme integration
- Dynamic styling easier
- Less context switching

**Why localStorage over Backend API**:
- Demo/sandbox mode (not production)
- No server setup required
- Instant deployment
- Offline-capable

**Why TypeScript Strict Mode**:
- Catch bugs early
- Better IntelliSense
- Self-documenting code
- Future maintainability

### Review Quote

> "The codebase is production-ready for a demo environment. The architecture is sound, TypeScript usage is good, and the core functionality works correctly. Post-event improvements (component extraction, testing, accessibility) would bring this to production-grade."

---

## 18. Getting Started Checklist

### For ChatGPT: Your First Steps

**✅ Read This Document**:
- [ ] Skim entire document (30-40 min)
- [ ] Deep-dive on Section 3 (Architecture) and Section 7 (Conventions)
- [ ] Bookmark Section 13 (Quick Reference) for fast lookups
- [ ] Review Section 12 (Working with User) for communication style

**✅ Orient Yourself**:
- [ ] Understand the project goal (Sherwin-Williams painting estimation demo)
- [ ] Know the deadline (January 25, 2025)
- [ ] Understand user's skill level (zero coding experience)
- [ ] Know your role (co-developer with Claude Code)

**✅ Review Critical Files** (in order):
1. [ ] `/src/constants/index.ts` - All configuration
2. [ ] `/src/types/index.ts` - Data structures
3. [ ] `/src/context/EstimateContext.tsx` - State management
4. [ ] `/src/pages/EstimateOption.tsx` - Main hub
5. [ ] `/src/pages/RoomConfiguration.tsx` - Complex room config
6. [ ] `/src/data/mockData.ts` - Sherwin-Williams data

**✅ Understand the User Flow**:
- [ ] Read Section 5 (User Flow) carefully
- [ ] Trace the happy path from Home → Add Room → Save
- [ ] Understand how data flows through EstimateContext

**✅ Review Recent Work**:
- [ ] Section 6 (Recent Refactoring) - Know what just changed
- [ ] Understand why constants were extracted
- [ ] Understand why validation was added
- [ ] Understand ErrorBoundary purpose

**✅ Know What's Working**:
- [ ] Section 8 - Complete feature list
- [ ] Test the working flow yourself (if possible)
- [ ] Understand what's already done vs. what's left

**✅ Know What's Left to Build**:
- [ ] Section 9 - High/medium/low priority features
- [ ] Understand trade-offs (time vs. features)
- [ ] Focus on high-priority items first

**✅ Learn the Patterns**:
- [ ] Section 7 (Coding Conventions) - How to write code that fits
- [ ] Review example components
- [ ] Understand MUI `sx` prop styling
- [ ] Know when to use ROUTES constants vs. hardcoded strings (always use constants!)

**✅ Pricing Calculations** (CRITICAL):
- [ ] Understand 2025 industry rates
- [ ] Know the formulas (wall sqft, ceiling sqft, baseboard linear ft)
- [ ] Verify you can manually calculate 12×9×9 room = $840
- [ ] Understand 75/25 labor/material split

**✅ Set Up Communication Style**:
- [ ] Review Section 12 (Working with User)
- [ ] Practice plain language explanations
- [ ] Avoid jargon, or define it when used
- [ ] Always provide context for technical decisions

### Before Making First Code Change

**✅ Verify Understanding**:
- [ ] Read the user's request carefully
- [ ] Ask clarifying questions if needed
- [ ] Check if feature already exists (Section 8)
- [ ] Check if it's in the backlog (Section 9)

**✅ Check Conventions**:
- [ ] Am I using ROUTES constants? ✅
- [ ] Am I using PRICING_RATES constants? ✅
- [ ] Am I following existing component patterns? ✅
- [ ] Am I adding proper TypeScript types? ✅
- [ ] Am I validating user input? ✅

**✅ Consider Impact**:
- [ ] Which files will I need to modify?
- [ ] Will this break existing features?
- [ ] Does this need validation?
- [ ] Should I update types?
- [ ] Do I need to update constants?

**✅ Write the Code**:
- [ ] Follow patterns from existing files
- [ ] Add comments for complex logic
- [ ] Use proper TypeScript types
- [ ] Test manually (if possible)
- [ ] Verify pricing calculations

**✅ Provide to User**:
- [ ] Clear explanation of what changed
- [ ] Why you made those choices
- [ ] Which files were modified
- [ ] How to test it
- [ ] Any caveats or known issues

### Coordinate with Claude Code

**✅ Check for Conflicts**:
- [ ] Is Claude Code working on same files?
- [ ] Should we divide the work?
- [ ] Do we need to merge our changes?

**✅ Review Each Other's Work**:
- [ ] Claude Code can review your code
- [ ] You can review Claude Code's code
- [ ] User will facilitate the exchange

**✅ Communicate Through User**:
- [ ] User is the middleman
- [ ] Be clear and concise
- [ ] Provide specific feedback
- [ ] Suggest improvements kindly

---

## Final Notes

### You've Got This! 💪

This is a **well-structured, production-ready codebase**. The patterns are consistent, the architecture is solid, and the core functionality works. You're not walking into a mess—you're joining a project that's already 70% done.

### Key Takeaways

1. **Pricing is CRITICAL** - Get the calculations right
2. **User has zero coding experience** - Explain everything clearly
3. **Mobile-first is essential** - Test on real devices
4. **Coordinate with Claude Code** - You're a team
5. **Follow existing patterns** - Don't reinvent the wheel
6. **Use constants** - ROUTES, PRICING_RATES, etc.
7. **Type safety matters** - No `any`, no `@ts-ignore`
8. **Screenshot fidelity matters** - Match exactly

### When in Doubt

- **Check Section 7** (Conventions) for patterns
- **Check Section 13** (Quick Reference) for constants
- **Check Section 14** (Critical Files) for where to look
- **Ask the user** if you're unsure

### Good Luck! 🚀

The January 25th deadline is achievable. The core work is done. Focus on high-priority enhancements, maintain code quality, and communicate clearly with the user. You've got this!

---

**Document Version**: 1.0
**Last Updated**: December 16, 2025
**Next Review**: Post-event (February 2025)
**Maintained By**: Claude Code + ChatGPT (that's you!)

---

*Happy coding! 🎨✨*
