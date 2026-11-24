import { Button } from '@/components/ui/button';
import { Text, View } from 'react-native';
// Placeholder route so the app has something to render. Replace with the Home screen.
export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-canvas">
      <Text className="font-sans text-fg">OneRide</Text>
      <Button label='Hello'></Button>
    </View>
  );
}
