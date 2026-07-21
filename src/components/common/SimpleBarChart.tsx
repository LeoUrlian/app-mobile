import { brandColors } from '@/theme';
import { SimpleBarChartProps } from '@/types';
import { useWindowDimensions } from 'react-native';
import { Rect, Svg } from 'react-native-svg';

export function SimpleBarChart({
  data,
  barColor = brandColors.pink,
  height = 140,
  barWidth = 24,
  barRadius = 6,
  gap = 8,
}: SimpleBarChartProps) {
  const { width: screenWidth } = useWindowDimensions();
  const padding = 32;
  const chartWidth = screenWidth - padding;

  const maxVal = Math.max(...data);

  return (
    <Svg width={chartWidth} height={height}>
      {data.map((value, index) => {
        const barHeight = (value / maxVal) * (height - 8);
        const x = index * (barWidth + gap);
        const y = height - barHeight;

        return (
          <Rect
            key={index}
            x={x}
            y={y}
            width={barWidth}
            height={barHeight}
            rx={barRadius}
            fill={barColor}
          />
        );
      })}
    </Svg>
  );
}
