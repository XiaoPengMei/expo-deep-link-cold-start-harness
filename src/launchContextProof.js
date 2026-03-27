const { URL } = require('node:url');

const HOME_ROUTE = '/';
const CANONICAL_HOST = 'proof-harness.example.com';
const ORDER_SEGMENT = 'orders';

function toPathSegments(urlString) {
  try {
    const parsedUrl = new URL(urlString);

    if (parsedUrl.protocol !== 'https:' || parsedUrl.hostname !== CANONICAL_HOST) {
      return [];
    }

    return parsedUrl.pathname.split('/').filter(Boolean);
  } catch {
    return [];
  }
}

function resolveRouteFromUrl(urlString, targetRoute) {
  const pathSegments = toPathSegments(urlString);

  if (
    pathSegments.length === 2 &&
    pathSegments[0] === ORDER_SEGMENT &&
    pathSegments[1]
  ) {
    return targetRoute;
  }

  return HOME_ROUTE;
}

function summarizeLaunchContext({
  launchPhase,
  url,
  proofOutcomes,
  targetRoute,
}) {
  if (launchPhase === 'warm') {
    const resolvedRoute = resolveRouteFromUrl(url, targetRoute);

    return Object.freeze({
      outcome:
        resolvedRoute === targetRoute
          ? proofOutcomes.warmSuccess
          : proofOutcomes.coldStartHomeFallback,
      resolvedRoute,
    });
  }

  return Object.freeze({
    outcome: proofOutcomes.coldStartHomeFallback,
    resolvedRoute: HOME_ROUTE,
  });
}

function createDeepLinkProofSummary({
  canonicalDeepLink,
  proofOutcomes,
  targetRoute,
}) {
  const warmObservation = summarizeLaunchContext({
    launchPhase: 'warm',
    proofOutcomes,
    targetRoute,
    url: canonicalDeepLink,
  });

  const coldStartObservation = summarizeLaunchContext({
    launchPhase: 'cold-start',
    proofOutcomes,
    targetRoute,
    url: canonicalDeepLink,
  });

  return Object.freeze({
    canonicalDeepLink,
    targetRoute,
    observations: Object.freeze({
      warm: warmObservation,
      coldStart: coldStartObservation,
    }),
  });
}

module.exports = {
  HOME_ROUTE,
  createDeepLinkProofSummary,
  resolveRouteFromUrl,
  summarizeLaunchContext,
};
