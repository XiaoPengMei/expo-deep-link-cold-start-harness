# Demand Evidence

## Public source

- Canonical source: `https://github.com/expo/expo/issues/37401`

## Demand signal

The public issue describes a narrow but useful reproduction target: a deep link to a nested Expo Router route works when the app is already warm, but a cold start in a production-style build lands on home instead of the nested route.

This repo answers that demand with the smallest proof I could keep honest:

- canonical deep link: `https://proof-harness.example.com/orders/42`
- target route: `/orders/[orderId]`
- warm outcome locked as `warm-success`
- cold-start outcome locked as `cold-start-home-fallback`

## Why this repo exists

The goal is not to claim a framework fix. The goal is to provide a release-ready local proof that makes the reported split concrete, testable, and easy to inspect with real repo commands.
