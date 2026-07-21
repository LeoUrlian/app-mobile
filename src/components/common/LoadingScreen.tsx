import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { ActivityIndicator } from 'react-native';

export function LoadingScreen({
  message = 'Carregando...',
}: {
  message?: string;
}) {
  return (
    <Box className="flex-1 items-center justify-center bg-background">
      <ActivityIndicator size="large" />
      <Text className="text-sm text-muted-foreground mt-4">{message}</Text>
    </Box>
  );
}
