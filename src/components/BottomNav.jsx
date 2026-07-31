import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, PlusCircle, Clock, User } from 'lucide-react';
import { Box, Paper } from '@mui/material';

const BottomNav = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: <Home size={24} /> },
    { name: 'Add', path: '/add', icon: <PlusCircle size={24} /> },
    { name: 'History', path: '/history', icon: <Clock size={24} /> },
    { name: 'Profile', path: '/profile', icon: <User size={24} /> },
  ];

  return (
    <Paper 
      elevation={0} 
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 rounded-t-[24px] glass bg-white/70 border-t border-white/50 shadow-[0_-8px_30px_rgba(0,0,0,0.05)]"
      sx={{ pb: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex justify-around items-center h-16 rounded-t-[24px]">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                isActive ? 'text-primary' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className={`${isActive ? 'scale-110' : 'scale-100'} transition-transform`}>
                {item.icon}
              </div>
              <span className="text-[10px] font-medium">{item.name}</span>
            </NavLink>
          );
        })}
      </div>
    </Paper>
  );
};

export default BottomNav;
