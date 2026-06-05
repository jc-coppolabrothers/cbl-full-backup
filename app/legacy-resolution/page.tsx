import { redirect } from 'next/navigation';

/**
 * Redirect from old Legacy Resolution route to new Owner's Representation.
 */
export default function LegacyResolutionRedirect() {
  redirect('/owners-representation');
}
