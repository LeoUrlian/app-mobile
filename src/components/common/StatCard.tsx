import { Box } from '@/components/ui/box';
import { HStack } from '@/components/ui/hstack';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { StatCardProps } from '@/types';
import { TrendingDown, TrendingUp } from 'lucide-react-native';

export function StatCard({ label, value, trend = null }: StatCardProps) {
  return (
    <Box className="flex-1 bg-card rounded-2xl p-4 border border-border">
      <Text className="text-sm text-muted-foreground mb-1">{label}</Text>

      <HStack className="items-center gap-2">
        <Text className="text-2xl font-bold text-foreground">{value}</Text>

        {trend === 'down' && (
          <Icon as={TrendingDown} size="sm" className="text-green-500" />
        )}
        {trend === 'up' && (
          <Icon as={TrendingUp} size="sm" className="text-red-500" />
        )}
      </HStack>
    </Box>
  );
}
