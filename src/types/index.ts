// Common types for the HCP Sandbox application

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'hcp' | 'admin';
}

export interface DashboardCard {
  id: string;
  title: string;
  description: string;
  icon?: string;
  count?: number;
}

// Add more types as needed when integrating with Housecall UI
