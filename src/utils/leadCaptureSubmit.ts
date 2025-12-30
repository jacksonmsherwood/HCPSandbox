/**
 * Lead capture submission utility
 * Fire-and-forget POST to Google Apps Script Web App
 */

const ENDPOINT =
  'https://script.google.com/macros/s/AKfycbxluhs5kIYqG7ObR4tS5zA2AM8MnTNwW6hVm_3N3BbtAlbAMzUwiEYFs559y7sGfoGD/exec';

export interface LeadPayload {
  flow: 'Modern' | 'Classic';
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface FullPayload extends LeadPayload {
  userAgent: string;
  sourceUrl: string;
  submittedAt: string;
  app: string;
}

/**
 * Submits lead data to the Google Apps Script endpoint
 * Uses fetch with no-cors mode for Google Apps Script compatibility
 * Fire-and-forget: never blocks, never throws
 */
export function submitLead(payload: LeadPayload): void {
  try {
    const fullPayload: FullPayload = {
      ...payload,
      userAgent: navigator.userAgent,
      sourceUrl: window.location.href,
      submittedAt: new Date().toISOString(),
      app: 'sw-demo-prototype',
    };

    const body = JSON.stringify(fullPayload);

    // Use fetch with no-cors mode for Google Apps Script
    // This handles the 302 redirect properly
    fetch(ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body,
      keepalive: true,
      redirect: 'follow',
    }).catch((err) => {
      console.warn('[LeadCapture] fetch failed:', err);
    });
  } catch (err) {
    console.warn('[LeadCapture] submit error:', err);
  }
}
