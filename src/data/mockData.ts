import type { PaintColor, ServiceTemplate, Room } from '../types';

// Sherwin-Williams Paint Colors from screenshots
export const MOCK_PAINT_COLORS: PaintColor[] = [
  { id: '1', name: 'Grey Haven', code: 'SW 9564', hexCode: '#B8B9BA' },
  { id: '2', name: 'Sweater Weather', code: 'SW 9548', hexCode: '#A4A8A9' },
  { id: '3', name: 'Abalone Shell', code: 'SW 6050', hexCode: '#D9D5CE' },
  { id: '4', name: 'Silver Strand', code: 'SW 7057', hexCode: '#C1C6C8' },
  { id: '5', name: 'Light French Grey', code: 'SW 0055', hexCode: '#C6C3BC' },
  { id: '6', name: 'Shrikale', code: 'SW 9173', hexCode: '#8B8680' },
  { id: '7', name: 'Loogne', code: 'SW 7606', hexCode: '#9A9690' },
  { id: '8', name: 'Moth Wing', code: 'SW 9174', hexCode: '#D4D0C9' },
  { id: '9', name: 'Powder/Pewter', code: 'SW 6708', hexCode: '#9B9A97' },
];

// Service Templates
export const MOCK_SERVICE_TEMPLATES: ServiceTemplate[] = [
  {
    id: '1',
    name: 'Interior Painting',
    description: 'Complete interior paint services for all rooms',
  },
  {
    id: '2',
    name: 'Exterior Painting',
    description: 'Exterior surfaces and trim painting',
  },
  {
    id: '3',
    name: 'Inspections & Diagnostics',
    description: 'Surface assessment and prep evaluation',
  },
  {
    id: '4',
    name: 'Add-ons & Accessories',
    description: 'Additional services and materials',
  },
];

// Rooms available for selection
export const MOCK_ROOMS: Room[] = [
  { id: '1', name: 'Living Room' },
  { id: '2', name: 'Dining Room' },
  { id: '3', name: 'Bedroom' },
  { id: '4', name: 'Kitchen' },
  { id: '5', name: 'Laundry Room' },
  { id: '6', name: 'Bathroom' },
];

// Paint materials/products
export const MOCK_MATERIALS = [
  'Sherwal Premium',
  'Sherwal Standard',
  'Duration Interior',
  'Emerald Interior',
  'Cashmere Interior',
];

// Initial estimate data for demo
export const INITIAL_ESTIMATE = {
  id: '28733',
  customerName: 'Jonathan & Elizabeth Anderson',
  projectName: 'Painting Project - All Rooms',
  createdDate: new Date().toISOString(),
};
