/**
 * Single source of truth for details used across the legal pages.
 * Update here when the registered address, contact email or effective date changes.
 */
export const LEGAL = {
  entity: 'One Blu Foundation',
  /** Exactly as registered; payment-gateway checks look for this spelling on the site. */
  registeredName: 'ONE BLU FOUNDATION',
  appName: 'One Blue',
  androidPackage: 'ngo.bluedot.oneblue',
  website: 'bluedot.ngo',
  effectiveDate: '8 December 2026',
  address: 'Bengaluru, Karnataka, India',
  privacyEmail: 'privacy@bluedot.eco',
  legalEmail: 'legal@bluedot.eco',
  supportEmail: 'support@bluedot.eco',
} as const
