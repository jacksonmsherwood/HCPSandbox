import { useLocation } from 'react-router-dom';
import { V1_ROUTES, V2_ROUTES } from '../constants';

export type AppVersion = 'v1' | 'v2' | 'legacy';

/**
 * Hook to get version-aware routes based on current URL path
 *
 * Usage:
 *   const { routes, version } = useVersionedRoutes();
 *   navigate(routes.ROOM_SELECTION);  // Preserves /v1 or /v2 prefix
 */
export function useVersionedRoutes() {
  const location = useLocation();

  const version: AppVersion = location.pathname.startsWith('/v1')
    ? 'v1'
    : location.pathname.startsWith('/v2')
    ? 'v2'
    : 'legacy';

  // Legacy routes map to V2 (Modern Flow)
  const routes = version === 'v1' ? V1_ROUTES : V2_ROUTES;

  return { routes, version };
}

/**
 * Utility to detect version from a pathname (for non-hook contexts)
 */
export function getVersionFromPath(pathname: string): AppVersion {
  if (pathname.startsWith('/v1')) return 'v1';
  if (pathname.startsWith('/v2')) return 'v2';
  return 'legacy';
}

/**
 * Get routes object for a given version
 */
export function getRoutesForVersion(version: AppVersion) {
  return version === 'v1' ? V1_ROUTES : V2_ROUTES;
}
