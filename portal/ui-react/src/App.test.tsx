import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders migrated home entry', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      text: async () => `{
        "language": "en",
        "supportedLanguages": ["en"],
        "theme": "custom",
        "endpoint": "http://localhost:8080/apiman",
        "hero": {"title": "HOME.TITLE", "subtitle": "HOME.SUBTITLE", "large": true},
        "navigation": {"showHomeLink": true, "links": []},
        "footer": {"links": []},
        "auth": {"url": "", "realm": "", "clientId": "devportal"},
        "backendRoles": ["devportaluser"],
        "terms": {"enabled": true}
      }`
    } as Response);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Home')).toBeInTheDocument();
    });
  });
});
