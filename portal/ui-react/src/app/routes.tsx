import React from 'react';
import { RouteObject } from 'react-router-dom';
import { AccountPage } from './pages/AccountPage';
import { ApiDetailsPage } from './pages/ApiDetailsPage';
import { ApiSignupPage } from './pages/ApiSignupPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { HomePage } from './pages/HomePage';
import { MarketplacePage } from './pages/MarketplacePage';
import { NotificationsPage } from './pages/NotificationsPage';

export const appRoutes: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  { path: '/home', element: <HomePage /> },
  { path: '/marketplace', element: <MarketplacePage /> },
  { path: '/api-details/:orgId/:apiId', element: <ApiDetailsPage /> },
  { path: '/api-signup', element: <ApiSignupPage /> },
  { path: '/account', element: <AccountPage /> },
  { path: '/applications', element: <ApplicationsPage /> },
  { path: '/notifications', element: <NotificationsPage /> }
];
