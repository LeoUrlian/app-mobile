import { Badge, BadgeText } from '@/components/ui/badge';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { brandColors } from '@/theme';
import { HomeHeaderProps } from '@/types';
import { LinearGradient } from 'expo-linear-gradient';
import { Star } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function HomeHeader({ userName, date, points }: HomeHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={[brandColors.pink, brandColors.pinkDark]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        paddingTop: insets.top + 16,
        paddingBottom: 32,
        paddingHorizontal: 24,
      }}
    >
      <VStack className="gap-2">
        <Text className="text-sm text-white/80">{date}</Text>

        <Text className="text-3xl font-bold text-white">Olá, {userName}</Text>

        <Badge className="self-start bg-white/20 mt-2">
          <Icon as={Star} size="sm" className="text-white" />
          <BadgeText className="text-white ml-1">{points} pontos</BadgeText>
        </Badge>
      </VStack>
    </LinearGradient>
  );
}
