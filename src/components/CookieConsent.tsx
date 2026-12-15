import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export const CONSENT_KEY = 'egt-cookie-consent';

type Consent = { analytics: boolean; ts: number };

function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.analytics === 'boolean') return parsed;
    return null;
  } catch {
    return null;
  }
}

function saveConsent(analytics: boolean) {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ analytics, ts: Date.now() }));
  } catch { /* storage unavailable: banner simply returns next visit */ }
  if (analytics) {
    const w = window as unknown as { __egtLoadAnalytics?: () => void };
    if (typeof w.__egtLoadAnalytics === 'function') w.__egtLoadAnalytics();
  }
}

/**
 * Dribbble-style cookie consent banner (user 2026-12-15).
 * Shows once until a choice is stored in localStorage. Google Analytics
 * (index.html loader) only loads after analytics consent.
 */
export const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(true);

  useEffect(() => {
    if (!readConsent()) {
      const t = window.setTimeout(() => setVisible(true), 600);
      return () => window.clearTimeout(t);
    }
  }, []);

  if (!visible) return null;

  const choose = (value: boolean) => {
    saveConsent(value);
    setVisible(false);
  };

  return (
    <div className="egt-cookie-banner" role="region" aria-label="Cookie consent">
      <div className="egt-cookie-card">
        <div className="egt-cookie-text">
          <p className="egt-cookie-title">We value your privacy</p>
          <p className="egt-cookie-body">
            We use essential browser storage to save your calculator entries on this device.
            With your permission, we also use Google Analytics cookies to see which tools are
            used. No ads, and your grades never leave your browser.{' '}
            <Link to="/cookie-policy/" className="egt-cookie-link">Cookie Policy</Link>
          </p>
          {settingsOpen && (
            <div className="egt-cookie-settings">
              <label className="egt-cookie-row">
                <span>
                  <strong>Essential storage</strong>
                  <small>Saved entries and preferences on this device. Always on.</small>
                </span>
                <input type="checkbox" checked disabled aria-label="Essential storage, always on" />
              </label>
              <label className="egt-cookie-row">
                <span>
                  <strong>Analytics cookies</strong>
                  <small>Google Analytics visit counts. Off unless you accept.</small>
                </span>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  aria-label="Analytics cookies"
                />
              </label>
            </div>
          )}
        </div>
        <div className="egt-cookie-actions">
          {settingsOpen ? (
            <>
              <button type="button" className="egt-cookie-btn egt-cookie-btn-soft" onClick={() => setSettingsOpen(false)}>
                Back
              </button>
              <button type="button" className="egt-cookie-btn egt-cookie-btn-dark" onClick={() => choose(analytics)}>
                Save preferences
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="egt-cookie-btn egt-cookie-btn-soft"
                aria-expanded={settingsOpen}
                onClick={() => setSettingsOpen(true)}
              >
                Settings
              </button>
              <button type="button" className="egt-cookie-btn egt-cookie-btn-soft" onClick={() => choose(false)}>
                Decline
              </button>
              <button type="button" className="egt-cookie-btn egt-cookie-btn-dark" onClick={() => choose(true)}>
                Accept
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
