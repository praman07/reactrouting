import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import AboutPage from './pages/AboutPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import { useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Navigate to="/home" replace />;
  return children;
};

const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/home" replace /> },
  {
    path: '/login',
    element: <PublicRoute><LoginPage /></PublicRoute>,
  },
  {
    path: '/register',
    element: <PublicRoute><RegisterPage /></PublicRoute>,
  },
  {
    path: '/home',
    element: <ProtectedRoute><HomePage /></ProtectedRoute>,
  },
  {
    path: '/shop',
    element: <ProtectedRoute><ShopPage /></ProtectedRoute>,
  },
  {
    path: '/about',
    element: <ProtectedRoute><AboutPage /></ProtectedRoute>,
  },
  {
    path: '/product/:id',
    element: <ProtectedRoute><ProductDetailsPage /></ProtectedRoute>,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
