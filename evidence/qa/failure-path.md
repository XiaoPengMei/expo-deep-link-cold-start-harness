# Failure Path

The failure path in this repo is the cold-start case from the public issue. The proof contract says the same canonical URL falls back to home on cold start.

Tool: Bash

```bash
npm test
node -e "const { runDeepLinkColdStartProof } = require('./src/deepLinkColdStartContract'); console.log(JSON.stringify(runDeepLinkColdStartProof().observations.coldStart, null, 2));"
```

Expected result:

- `npm test` passes
- the cold-start observation prints `{"outcome":"cold-start-home-fallback","resolvedRoute":"/"}`

This is intentional evidence for the local proof. It records the reported fallback. It does not claim a fix.
