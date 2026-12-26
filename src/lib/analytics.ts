/* eslint-disable @typescript-eslint/no-explicit-any */
export const trackEvent = (action: string, params?: Record<string, any>) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', action, params);
  } else if (typeof window !== 'undefined') {
    // Fallback queue if gtag is not ready
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({ event: action, ...params });
  }
};

export const trackPageView = (url: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', 'G-J2E99G4FY2', {
      page_path: url,
    });
  }
};

const DEDUPE_WINDOW_MS = 400;
let lastPhoneTrackAt = 0;
let lastWhatsAppTrackAt = 0;

export const trackPhoneClick = (location?: string) => {
  const now = Date.now();
  if (now - lastPhoneTrackAt < DEDUPE_WINDOW_MS) return;
  lastPhoneTrackAt = now;

  const finalLocation = location || (typeof window !== 'undefined' ? window.location.pathname : 'Unknown');
  trackEvent('generate_lead', {
    method: 'phone',
    location: finalLocation,
    content_type: 'contact'
  });
  // Custom event for backward compatibility
  trackEvent('phone_click', { location: finalLocation });
};

export const trackWhatsAppClick = (location?: string) => {
  const now = Date.now();
  if (now - lastWhatsAppTrackAt < DEDUPE_WINDOW_MS) return;
  lastWhatsAppTrackAt = now;

  const finalLocation = location || (typeof window !== 'undefined' ? window.location.pathname : 'Unknown');
  trackEvent('generate_lead', {
    method: 'whatsapp',
    location: finalLocation,
    content_type: 'contact'
  });
  // Custom event for backward compatibility
  trackEvent('whatsapp_click', { location: finalLocation });
};

export const installGlobalClickTracking = () => {
  if (typeof window === 'undefined') return () => {};

  const handleGlobalClick = (e: MouseEvent) => {
    const target = (e.target as HTMLElement | null)?.closest?.('a');
    if (!target) return;

    const href = target.getAttribute('href') || '';
    if (href.startsWith('tel:')) {
      trackPhoneClick(window.location.pathname);
    } else if (href.includes('wa.me') || href.includes('whatsapp.com')) {
      trackWhatsAppClick(window.location.pathname);
    }
  };

  // Bubble phase runs after React's explicit onClick handlers so specific button labels win
  // and plain prose/HTML tel: or wa.me links without onClick are still captured once.
  window.addEventListener('click', handleGlobalClick);
  return () => window.removeEventListener('click', handleGlobalClick);
};
