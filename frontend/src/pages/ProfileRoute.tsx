import { useParams } from 'react-router-dom';
import { ProfilePage } from './ProfilePage';

/**
 * Resolves the `:username` route param (e.g. /profile/alex-chen) and
 * passes the slug down to ProfilePage, which fetches from the real API.
 */
export function ProfileRoute() {
  const { username } = useParams<{ username: string }>();

  if (!username) {
    // Lazily import to avoid circular — handled inside ProfilePage already
    return null;
  }

  return <ProfilePage slug={username} />;
}
