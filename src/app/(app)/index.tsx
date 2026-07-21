import { HomeHeader } from '@/components/common/HomeHeader';
import { SimpleBarChart } from '@/components/common/SimpleBarChart';
import { StatCard } from '@/components/common/StatCard';
import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { MOCK_HOME } from '@/data/mockHome';
import { brandColors } from '@/theme';
import { TrendingDown } from 'lucide-react-native';
import { ScrollView } from 'react-native';

export default function HomeScreen() {
  return (
    <Box className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        <HomeHeader
          userName={MOCK_HOME.userName}
          date={MOCK_HOME.date}
          points={MOCK_HOME.points}
        />

        <VStack className="px-4 gap-4 mt-4">
          <HStack className="gap-3">
            <StatCard label="Registros" value={MOCK_HOME.registros} />
            <StatCard label="Peso atual" value={MOCK_HOME.peso} />
          </HStack>

          <Box className="bg-card rounded-2xl p-4 border border-border">
            <Text className="text-sm text-muted-foreground mb-4">
              Performance semanal
            </Text>
            <SimpleBarChart
              data={MOCK_HOME.weeklyPerformance}
              barColor={brandColors.pink}
              height={140}
              barWidth={24}
              gap={8}
            />
          </Box>

          <Box className="bg-card rounded-2xl p-4 border border-border">
            <Text className="text-sm text-muted-foreground mb-1">
              Dor média · últimos 30 dias
            </Text>
            <HStack className="items-center gap-2">
              <Text className="text-3xl font-bold text-foreground">
                {MOCK_HOME.painAverage}
              </Text>
              <Icon as={TrendingDown} size="md" className="text-green-500" />
            </HStack>
          </Box>

          <Box className="bg-card rounded-2xl p-4 border border-border">
            <Text className="text-sm text-muted-foreground mb-4">
              Evolução da dor
            </Text>
            <SimpleBarChart
              data={MOCK_HOME.painEvolution}
              barColor={brandColors.pinkLight}
              height={120}
              barWidth={24}
              gap={8}
            />
          </Box>

          <Box className="bg-card rounded-2xl p-4 border border-border">
            <Text className="text-sm text-muted-foreground mb-1">
              Meta de dor
            </Text>
            <Text className="text-2xl font-bold text-foreground">
              {MOCK_HOME.painGoal} · {MOCK_HOME.painGoalStatus}
            </Text>
          </Box>

          <Button
            className="w-full"
            style={{ backgroundColor: brandColors.blue }}
            size="lg"
          >
            <ButtonText className="text-white">
              Fazer registro de hoje
            </ButtonText>
          </Button>

          <Box className="h-4" />
        </VStack>
      </ScrollView>
    </Box>
  );
}
