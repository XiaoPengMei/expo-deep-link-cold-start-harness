const CANONICAL_PRODUCTION_DEEP_LINK =
  'https://proof-harness.example.com/orders/42';

const TARGET_ROUTE = '/orders/[orderId]';

const { createDeepLinkProofSummary } = require('./launchContextProof');

const PROOF_OUTCOMES = Object.freeze({
  warmSuccess: 'warm-success',
  coldStartHomeFallback: 'cold-start-home-fallback',
});

const EXPECTED_PROOF_SUMMARY = Object.freeze({
  canonicalDeepLink: CANONICAL_PRODUCTION_DEEP_LINK,
  targetRoute: TARGET_ROUTE,
  observations: Object.freeze({
    warm: Object.freeze({
      outcome: PROOF_OUTCOMES.warmSuccess,
      resolvedRoute: TARGET_ROUTE,
    }),
    coldStart: Object.freeze({
      outcome: PROOF_OUTCOMES.coldStartHomeFallback,
      resolvedRoute: '/',
    }),
  }),
});

function runDeepLinkColdStartProof() {
  return createDeepLinkProofSummary({
    canonicalDeepLink: CANONICAL_PRODUCTION_DEEP_LINK,
    proofOutcomes: PROOF_OUTCOMES,
    targetRoute: TARGET_ROUTE,
  });
}

module.exports = {
  CANONICAL_PRODUCTION_DEEP_LINK,
  TARGET_ROUTE,
  PROOF_OUTCOMES,
  EXPECTED_PROOF_SUMMARY,
  runDeepLinkColdStartProof,
};
