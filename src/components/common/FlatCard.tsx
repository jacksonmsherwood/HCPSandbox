import type { ReactElement, ReactNode } from 'react';
import type { CardProps } from '@mui/material';
import { Card } from '@mui/material';

interface FlatCardProps extends Omit<CardProps, 'elevation'> {
  children: ReactNode;
}

export default function FlatCard({ children, sx, ...props }: FlatCardProps): ReactElement {
  return (
    <Card
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 'none',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Card>
  );
}
