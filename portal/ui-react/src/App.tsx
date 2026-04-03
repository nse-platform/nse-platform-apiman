import React, { useEffect, useMemo, useState } from 'react';
import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom';
import { AppLayout } from './app/layout/AppLayout';
import { appRoutes } from './app/routes';
import { loadPortalConfig } from './app/services/config.service';
import { PortalConfig } from './app/types/config';

const App: React.FC = () => {
  const [config, setConfig] = useState<PortalConfig>();
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    loadPortalConfig()
      .then((loadedConfig) => {
        if (mounted) {
          setConfig(loadedConfig);
        }
      })
      .catch((reason) => {
        if (mounted) {
          setError(reason instanceof Error ? reason.message : 'unknown error');
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const router = useMemo(
    () =>
      createBrowserRouter([
        {
          path: '/',
          element: <AppLayout config={config} loading={loading} error={error} />,
          children: [...appRoutes, { path: '*', element: <Navigate to="/home" replace /> }]
        }
      ]),
    [config, loading, error]
  );

  return <RouterProvider router={router} />;
};

export default App;
