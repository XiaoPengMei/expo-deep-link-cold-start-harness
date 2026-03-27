# Release Evidence

## Status

`expo-deep-link-cold-start-harness` is release-ready as a small local proof repo.

## What is included

- minimal Expo Router app with `/` and `/orders/[orderId]`
- locked canonical deep link: `https://proof-harness.example.com/orders/42`
- locked proof outcomes: `warm-success` and `cold-start-home-fallback`
- runnable checks: `npm run lint`, `npm test`, and `npm run build`
- buildable web export in `dist/`

## What this release means

This release is ready for local inspection, local verification, and sharing as a focused reproduction harness for the public demand signal in `https://github.com/expo/expo/issues/37401`.

## What this release does not claim

- no claim of an Expo internal fix
- no claim of broad multi-platform validation
- no claim beyond the exact canonical link, target route, and local proof encoded in this repo

## Scope check

- One canonical deep link only: `https://proof-harness.example.com/orders/42`
- One target route only: `/orders/[orderId]`
- One warm observation and one cold-start observation only
- Local proof repo only; no claim of a generalized Expo Router fix

The scaffold marker file `.github-demand-loop-scaffold.json` must stay removed once these release checks pass.
