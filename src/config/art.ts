// Custom 3D renders made with Kie AI (Nano Banana Pro), December 2026. Masters: ../02 Photos/selected/brand/kie-2026/.
// Supporting imagery only: no people, never Cory.
import compliance from '../assets/kie/svc-compliance.jpg';
import notary from '../assets/kie/svc-notary.jpg';
import startup from '../assets/kie/svc-startup.jpg';
import admin from '../assets/kie/svc-admin.jpg';
import fingerprint from '../assets/kie/svc-fingerprint.jpg';
import education from '../assets/kie/svc-education.jpg';
export { default as ctaStill } from '../assets/kie/cta-still.jpg';
export { default as desk } from '../assets/kie/desk.jpg';
export { default as checkerCal } from '../assets/kie/checker-cal.jpg';

export const serviceArt: Record<string, { src: ImageMetadata; alt: string }> = {
  'compliance-good-standing': { src: compliance, alt: 'Navy desk calendar with a brass check mark' },
  'mobile-notary': { src: notary, alt: 'Brass notary embosser pressing a seal into white paper' },
  'business-start-up': { src: startup, alt: 'Brass key resting on a navy folder' },
  'administrative-support': { src: admin, alt: 'Neat stack of papers held by a brass binder clip' },
  'fingerprinting': { src: fingerprint, alt: 'Glass tile with a gold fingerprint' },
  'education-training': { src: education, alt: 'Open notebook with a brass fountain pen' },
};
