import React from 'react';
import { Outlet } from 'react-router-dom';

export const MainLayout = () => {
  return (
    <div className="main-layout">
      <div className="viewport-glow" />
      <Outlet />
    </div>
  );
};

export default MainLayout;
