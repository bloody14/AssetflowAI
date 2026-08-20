import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';

// Lazy-loaded pages (Replaced with BlankPage for Gate 1 Review)
import { BlankPage } from '../pages/BlankPage';

const Login = lazy(() => import('../pages/Login').then(m => ({ default: m.LoginPage })));
const Dashboard = BlankPage;
const Assets = BlankPage;
const AssetDetails = BlankPage;
const Import = BlankPage;
const QRScanner = BlankPage;
const Transfers = BlankPage;
const Maintenance = BlankPage;
const Assistant = BlankPage;
const Audit = BlankPage;
const Analytics = BlankPage;
const Locations = BlankPage;

const PageLoader = () => (
  <div className="flex items-center justify-center h-64">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-2 border-stone border-t-asset-blue rounded-full animate-spin" />
      <p className="text-sm text-text-muted">Loading...</p>
    </div>
  </div>
);

const SuspenseWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Suspense fallback={<PageLoader />}>{children}</Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <SuspenseWrapper><Login /></SuspenseWrapper>,
  },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <SuspenseWrapper><Dashboard /></SuspenseWrapper> },
      { path: 'assets', element: <SuspenseWrapper><Assets /></SuspenseWrapper> },
      { path: 'assets/:id', element: <SuspenseWrapper><AssetDetails /></SuspenseWrapper> },
      { path: 'locations', element: <SuspenseWrapper><Locations /></SuspenseWrapper> },
      { path: 'import', element: <SuspenseWrapper><Import /></SuspenseWrapper> },
      { path: 'scan', element: <SuspenseWrapper><QRScanner /></SuspenseWrapper> },
      { path: 'transfers', element: <SuspenseWrapper><Transfers /></SuspenseWrapper> },
      { path: 'maintenance', element: <SuspenseWrapper><Maintenance /></SuspenseWrapper> },
      { path: 'assistant', element: <SuspenseWrapper><Assistant /></SuspenseWrapper> },
      { path: 'analytics', element: <SuspenseWrapper><Analytics /></SuspenseWrapper> },
      { path: 'audit', element: <SuspenseWrapper><Audit /></SuspenseWrapper> },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
]);
