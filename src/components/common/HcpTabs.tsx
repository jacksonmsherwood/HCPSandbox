import React from 'react';
import { Tabs, Tab, Box } from '@mui/material';

interface HcpTabsProps {
  tabs: string[];
  value: number;
  onChange: (index: number) => void;
  ariaLabel?: string;
}

/**
 * Reusable tabs component with consistent HCP styling
 * - Bold active tab (fontWeight 600)
 * - Blue underline indicator (primary.main)
 * - Divider below tabs
 */
export default function HcpTabs({
  tabs,
  value,
  onChange,
  ariaLabel = 'tabs',
}: HcpTabsProps): React.ReactElement {
  return (
    <Box sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
      <Tabs
        value={value}
        onChange={(_, newValue) => onChange(newValue)}
        variant="fullWidth"
        aria-label={ariaLabel}
        sx={{
          minHeight: '44px',
          '& .MuiTab-root': {
            minHeight: '44px',
            textTransform: 'none',
            fontFamily: 'Manrope',
            fontSize: '15px',
            fontWeight: 500,
            color: 'text.secondary',
            minWidth: 0,
            flex: 1,
          },
          '& .Mui-selected': {
            color: 'primary.main',
            fontWeight: 600,
          },
          '& .MuiTabs-indicator': {
            backgroundColor: 'primary.main',
            height: 3,
            borderRadius: '3px 3px 0 0',
          },
        }}
      >
        {tabs.map((label, index) => (
          <Tab key={index} label={label} />
        ))}
      </Tabs>
    </Box>
  );
}
