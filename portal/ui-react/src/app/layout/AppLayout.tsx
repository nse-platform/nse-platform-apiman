import React from 'react';
import {
  Masthead,
  MastheadBrand,
  MastheadMain,
  Nav,
  NavItem,
  NavList,
  Page,
  PageSection,
  PageSidebar,
  Spinner,
  Title
} from '@patternfly/react-core';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { PortalConfig } from '../types/config';

interface AppLayoutProps {
  config?: PortalConfig;
  loading: boolean;
  error?: string;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', to: '/home' },
  { id: 'marketplace', label: 'Marketplace', to: '/marketplace' },
  { id: 'applications', label: 'Applications', to: '/applications' },
  { id: 'account', label: 'Account', to: '/account' },
  { id: 'notifications', label: 'Notifications', to: '/notifications' }
];

export const AppLayout: React.FC<AppLayoutProps> = ({ config, loading, error }) => {
  const location = useLocation();

  const header = (
    <Masthead>
      <MastheadMain>
        <MastheadBrand>Apiman Developer Portal (React)</MastheadBrand>
      </MastheadMain>
    </Masthead>
  );

  const sidebar = (
    <PageSidebar>
      <Nav>
        <NavList>
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.id}
              itemId={item.id}
              isActive={location.pathname === item.to}
              component={(props) => <Link {...props} to={item.to} />}
            >
              {item.label}
            </NavItem>
          ))}
        </NavList>
      </Nav>
    </PageSidebar>
  );

  return (
    <Page masthead={header} sidebar={sidebar} isManagedSidebar>
      <PageSection>
        <Title headingLevel="h1">{config?.hero.title ?? 'Developer Portal'}</Title>
      </PageSection>
      <PageSection>
        {loading && <Spinner size="xl" />}
        {!loading && error && <Title headingLevel="h3">配置加载失败：{error}</Title>}
        {!loading && !error && <Outlet />}
      </PageSection>
    </Page>
  );
};
