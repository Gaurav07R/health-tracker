import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const StatCard = ({ title, value, subtitle, icon, color = 'primary' }) => {
  return (
    <Card className="glass bg-white/80 border border-white/40">
      <CardContent className="p-4 flex items-center h-full">
        <Box 
          className={`p-3 rounded-xl mr-4 flex-shrink-0 flex items-center justify-center`}
          sx={{ 
            backgroundColor: (theme) => 
              color === 'primary' ? theme.palette.primary.light + '20' : 
              color === 'success' ? theme.palette.success.light + '20' : 
              '#f3f4f6',
            color: (theme) => 
              color === 'primary' ? theme.palette.primary.main : 
              color === 'success' ? theme.palette.success.main : 
              '#4b5563'
          }}
        >
          {icon}
        </Box>
        <div className="flex-col overflow-hidden">
          <Typography variant="body2" color="text.secondary" className="truncate font-medium">
            {title}
          </Typography>
          <Typography variant="h5" component="div" className="font-bold my-0.5 truncate text-gray-900">
            {value}
          </Typography>
          {subtitle && (
            <Typography variant="caption" color="text.secondary" className="truncate">
              {subtitle}
            </Typography>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;
