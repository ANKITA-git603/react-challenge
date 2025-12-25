import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';


const isAuthenticated = () => {
  return localStorage.getItem('token') ? true : false;
}

const PublicRoute = () => {
  return (
    
    isAuthenticated() ? <Navigate to="/home" /> : <Outlet />
  );
}

export default PublicRoute;
