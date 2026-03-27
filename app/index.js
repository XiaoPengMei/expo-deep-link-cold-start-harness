import { Text, View } from 'react-native';

import {
  CANONICAL_PRODUCTION_DEEP_LINK,
  runDeepLinkColdStartProof,
} from '../src/deepLinkColdStartContract';

const proofSummary = runDeepLinkColdStartProof();

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: '600' }}>
        Expo deep-link cold-start harness
      </Text>
      <Text>Canonical deep link: {CANONICAL_PRODUCTION_DEEP_LINK}</Text>
      <Text>Warm observation: {proofSummary.observations.warm.outcome}</Text>
      <Text>
        Cold-start observation: {proofSummary.observations.coldStart.outcome}
      </Text>
    </View>
  );
}
