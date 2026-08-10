import React from 'react';
import { Outlet } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle/ThemeToggle';

export const MainLayout = () => {
  return (
    <div className="main-layout">
      <ThemeToggle />
      <div className="viewport-glow" />
      <Outlet />
    </div>
  );
};

export default MainLayout;
