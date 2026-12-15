import React from 'react';

/** Shared WhatsApp + Email icons (user 2026-12-15): inline SVG, consistent
 *  size, decorative (aria-hidden) — the link/button text stays the label. */

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4 shrink-0' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.068 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

export const CallIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4 shrink-0' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

/** Prominent icon buttons (user 2026-12-15): big coloured circles, label
 *  under each, aria-labels. Replaces written contact buttons everywhere. */
export const ContactActionButtons: React.FC<{
  email: string; tel: string; whatsapp: string; phoneDisplay?: string; className?: string;
}> = ({ email, tel, whatsapp, phoneDisplay = '03409290101', className = '' }) => (
  <div className={`egt-contact-actions ${className}`} role="group" aria-label="Contact options">
    <a className="egt-contact-action" href={`mailto:${email}`} aria-label={`Email ${email}`}>
      <span className="egt-contact-circle egt-contact-email"><EmailIcon className="egt-contact-svg" /></span>
      <span className="egt-contact-label">Email</span>
    </a>
    <a className="egt-contact-action" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${phoneDisplay}`}>
      <span className="egt-contact-circle egt-contact-whatsapp"><WhatsAppIcon className="egt-contact-svg" /></span>
      <span className="egt-contact-label">WhatsApp</span>
    </a>
    <a className="egt-contact-action" href={tel} aria-label={`Call ${phoneDisplay}`}>
      <span className="egt-contact-circle egt-contact-call"><CallIcon className="egt-contact-svg" /></span>
      <span className="egt-contact-label">Call</span>
    </a>
  </div>
);

export const EmailIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4 shrink-0' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
