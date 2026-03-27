const test = require('node:test');
const assert = require('node:assert/strict');

const {
  CANONICAL_PRODUCTION_DEEP_LINK,
  TARGET_ROUTE,
  PROOF_OUTCOMES,
  EXPECTED_PROOF_SUMMARY,
  runDeepLinkColdStartProof,
} = require('../src/deepLinkColdStartContract');

test('locks the minimal deep-link cold-start proof contract', () => {
  assert.equal(
    CANONICAL_PRODUCTION_DEEP_LINK,
    'https://proof-harness.example.com/orders/42',
  );
  assert.equal(TARGET_ROUTE, '/orders/[orderId]');
  assert.deepEqual(PROOF_OUTCOMES, {
    warmSuccess: 'warm-success',
    coldStartHomeFallback: 'cold-start-home-fallback',
  });
  assert.deepEqual(EXPECTED_PROOF_SUMMARY, {
    canonicalDeepLink: CANONICAL_PRODUCTION_DEEP_LINK,
    targetRoute: TARGET_ROUTE,
    observations: {
      warm: {
        outcome: PROOF_OUTCOMES.warmSuccess,
        resolvedRoute: TARGET_ROUTE,
      },
      coldStart: {
        outcome: PROOF_OUTCOMES.coldStartHomeFallback,
        resolvedRoute: '/',
      },
    },
  });
});

test(
  'requires an implementation that proves warm success and cold-start fallback',
  () => {
    assert.deepEqual(runDeepLinkColdStartProof(), EXPECTED_PROOF_SUMMARY);
  },
);
