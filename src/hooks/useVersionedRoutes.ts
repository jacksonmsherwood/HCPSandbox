import { useLocation } from 'react-router-dom';
import { V1_ROUTES, V2_ROUTES } from '../constants';

export type AppVersion = 'v1' | 'v2' | 'legacy';

interface DashboardRouteOptions {
  tab?: 'overview' | 'options';
}

interface PresentationRouteOptions {
  optionId?: string;
}

interface RoomConfigurationRouteOptions {
  optionId: string;
}

interface CustomerProfileRouteOptions {
  tab?: 'overview' | 'options' | 'notes' | 'attachments';
  customerId?: string;
}

/**
 * Hook to get version-aware routes based on current URL path
 *
 * Usage:
 *   const { routes, version, buildEstimateOptionRoute, buildEstimateDashboardRoute } = useVersionedRoutes();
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

  /**
   * Build version-aware EstimateOption route with optionId query param
   */
  const buildEstimateOptionRoute = (optionId: string): string => {
    return `${routes.ESTIMATE_OPTION}?optionId=${encodeURIComponent(optionId)}`;
  };

  /**
   * Build version-aware EstimateDashboard route with optional tab query param
   */
  const buildEstimateDashboardRoute = (
    estimateId: string,
    opts?: DashboardRouteOptions
  ): string => {
    const basePath = routes.ESTIMATE(estimateId);
    if (opts?.tab) {
      return `${basePath}?tab=${opts.tab}`;
    }
    return basePath;
  };

  /**
   * Build version-aware EstimatePresentation route with estimateId and optional optionId
   */
  const buildEstimatePresentationRoute = (
    estimateId: string,
    opts?: PresentationRouteOptions
  ): string => {
    const params = new URLSearchParams();
    params.set('estimateId', estimateId);
    if (opts?.optionId) {
      params.set('optionId', opts.optionId);
    }
    return `${routes.ESTIMATE_PRESENTATION}?${params.toString()}`;
  };

  /**
   * Build version-aware RoomConfiguration route with roomId and optionId query param
   */
  const buildRoomConfigurationRoute = (
    roomId: string,
    opts: RoomConfigurationRouteOptions
  ): string => {
    return `${routes.ROOM_CONFIG(roomId)}?optionId=${encodeURIComponent(opts.optionId)}`;
  };

  /**
   * Build version-aware CustomerProfile route with estimateId and optional params
   */
  const buildCustomerProfileRoute = (
    estimateId: string,
    opts?: CustomerProfileRouteOptions
  ): string => {
    const prefix = version === 'v1' ? '/v1' : version === 'v2' ? '/v2' : '';
    const params = new URLSearchParams();
    params.set('estimateId', estimateId);
    if (opts?.tab) params.set('tab', opts.tab);
    if (opts?.customerId) params.set('customerId', opts.customerId);
    return `${prefix}/customer-profile?${params.toString()}`;
  };

  return {
    routes,
    version,
    buildEstimateOptionRoute,
    buildEstimateDashboardRoute,
    buildEstimatePresentationRoute,
    buildRoomConfigurationRoute,
    buildCustomerProfileRoute,
  };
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
