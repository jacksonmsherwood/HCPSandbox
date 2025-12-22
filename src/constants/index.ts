/**
 * Application Constants
 * Centralized configuration values for the Sherwin-Williams HCP Sandbox
 */

// ==================== ROUTING ====================

// Legacy routes (keep for backward compatibility)
export const ROUTES = {
  DASHBOARD: '/dashboard',       // Entry screen with path selection
  ESTIMATES: '/estimates',        // Estimates list
  HOME: '/',                      // Points to Dashboard (root route)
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

// V1 Routes - Classic Flow
export const V1_ROUTES = {
  ESTIMATES: '/v1/estimates',
  ESTIMATE: (id: string) => `/v1/estimate/${id}`,
  ESTIMATE_OPTION: '/v1/estimate-option',
  ESTIMATE_PRESENTATION: '/v1/estimate-presentation',
  TEMPLATE_SELECTION: '/v1/template-selection',
  ROOM_SELECTION: '/v1/room-selection',
  ROOM_CONFIG: (roomId: string) => `/v1/room-config/${roomId}`,
  COLOR_SELECTION: '/v1/color-selection',
  LINE_ITEM_DETAILS: '/v1/line-item-details',
  ADDITIONAL_ITEMS: '/v1/additional-items',
  FINAL_SUMMARY: '/v1/final-summary',
} as const;

// V2 Routes - Modern Flow
export const V2_ROUTES = {
  ESTIMATES: '/v2/estimates',
  ESTIMATE: (id: string) => `/v2/estimate/${id}`,
  ESTIMATE_OPTION: '/v2/estimate-option',
  ESTIMATE_PRESENTATION: '/v2/estimate-presentation',
  TEMPLATE_SELECTION: '/v2/template-selection',
  ROOM_SELECTION: '/v2/room-selection',
  ROOM_CONFIG: (roomId: string) => `/v2/room-config/${roomId}`,
  COLOR_SELECTION: '/v2/color-selection',
  LINE_ITEM_DETAILS: '/v2/line-item-details',
  ADDITIONAL_ITEMS: '/v2/additional-items',
  FINAL_SUMMARY: '/v2/final-summary',
} as const;

// ==================== PRICING ====================
// 2025 Industry Standard Rates (based on market research)
// Source: HomeGuide, Angi, HomeWyse 2025 data

export const PRICING_RATES = {
  // Walls: $1.50/sqft (mid-range residential)
  WALLS: {
    LABOR: 1.125,      // 75% of total
    MATERIAL: 0.375,   // 25% of total
    TOTAL: 1.50,
  },
  // Ceilings: $1.75/sqft (higher due to overhead difficulty)
  CEILINGS: {
    LABOR: 1.3125,     // 75% of total
    MATERIAL: 0.4375,  // 25% of total
    TOTAL: 1.75,
  },
  // Baseboards: $2.00/linear ft (trim work is detailed)
  BASEBOARDS: {
    LABOR: 1.50,       // 75% of total
    MATERIAL: 0.50,    // 25% of total
    TOTAL: 2.00,
  },
} as const;

// Labor/Material split percentages
export const LABOR_PERCENTAGE = 0.75;
export const MATERIAL_PERCENTAGE = 0.25;

// ==================== VALIDATION ====================
export const VALIDATION = {
  DIMENSIONS: {
    MIN_LENGTH: 1,
    MAX_LENGTH: 100,
    MIN_WIDTH: 1,
    MAX_WIDTH: 100,
    MIN_HEIGHT: 1,
    MAX_HEIGHT: 20,
  },
  COATS: {
    MIN: 1,
    MAX: 3,
  },
} as const;

// ==================== STORAGE ====================
export const STORAGE_KEYS = {
  ESTIMATE: 'sw_estimate',
} as const;

// ==================== UI CONSTANTS ====================
export const COLORS = {
  PRIMARY: '#0055FF',      // Sherwin-Williams Blue (Figma 2025)
  PRIMARY_HOVER: '#0044CC',
  PRIMARY_DARK: '#0033AA',
  SECONDARY: '#EE3E34',    // SW Red (Cover the Earth)
  SECTION_BG: '#f8f9fa',   // Light gray background for sections
  SUCCESS: '#4caf50',
  ERROR: '#d32f2f',
  WARNING: '#ff9800',
  INFO: '#2196f3',
  TEXT_PRIMARY: '#202020',    // Figma text primary
  TEXT_SECONDARY: '#3C3C3C',  // Figma text secondary
} as const;

// ==================== ESTIMATE DEFAULTS ====================
export const DEFAULT_ESTIMATE_ID = '28739';
export const DEFAULT_COATS = 2;
export const DEFAULT_MATERIAL = 'Sherwin-Williams';
