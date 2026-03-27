import { Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { CANONICAL_PRODUCTION_DEEP_LINK } from '../../src/deepLinkColdStartContract';

export default function OrderRouteScreen() {
  const { orderId } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: '600' }}>Order route target</Text>
      <Text>Order ID: {orderId}</Text>
      <Text>Canonical deep link: {CANONICAL_PRODUCTION_DEEP_LINK}</Text>
    </View>
  );
}
