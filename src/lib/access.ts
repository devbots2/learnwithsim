import { u } from './url';
// Single place that decides who can see paid content.
// Day one: everything is free and 'pro' content shows a "coming soon" gate.
// Later: replace getUser() with a real session lookup (Stripe + auth service).
export type Access = 'free' | 'pro';
export interface User { plan: 'anonymous' | 'free' | 'pro' }

export const SUBSCRIPTIONS_ENABLED = false;

export function getUser(): User {
  return { plan: 'anonymous' };
}

export function canAccess(access: Access, user: User = getUser()): boolean {
  if (access === 'free') return true;
  return SUBSCRIPTIONS_ENABLED && user.plan === 'pro';
}

// Public URL of a simulation. Pro sims will later be served by the VPS
// behind an access check at /premium/<id>/ (see docs/subscriptions.md).
export function simUrl(id: string, access: Access): string {
  return u(access === 'pro' ? `/premium/${id}/` : `/sims/free/${id}/`);
}
