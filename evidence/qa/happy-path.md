# Happy Path

The happy path in this repo is the warm deep-link case. The proof contract says the canonical URL resolves to the target route when the app is already active.

Tool: Bash

```bash
npm test
node -e "const { runDeepLinkColdStartProof } = require('./src/deepLinkColdStartContract'); console.log(JSON.stringify(runDeepLinkColdStartProof().observations.warm, null, 2));"
npm run lint
npm run build
```

Expected result:

- `npm test` passes
- the warm observation prints `{"outcome":"warm-success","resolvedRoute":"/orders/[orderId]"}`
- `npm run lint` passes
- `npm run build` exports the proof to `dist/`
