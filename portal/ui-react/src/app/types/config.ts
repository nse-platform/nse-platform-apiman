export interface PortalLink {
  name: string;
  link: string;
  openInNewTab?: boolean;
}

export interface PortalConfig {
  language: string;
  supportedLanguages: string[];
  theme: string;
  endpoint: string;
  hero: {
    title: string;
    subtitle: string;
    large?: boolean;
  };
  navigation: {
    showHomeLink: boolean;
    links: PortalLink[];
    separator?: string;
  };
  footer: {
    links: PortalLink[];
    separator?: string;
  };
  auth: {
    url: string;
    realm: string;
    clientId: string;
  };
  backendRoles: string[];
  terms: {
    enabled: boolean;
    termsLink?: string;
    privacyLink?: string;
  };
}
