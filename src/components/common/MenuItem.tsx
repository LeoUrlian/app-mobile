import { Box } from '@/components/ui/box';
import { HStack } from '@/components/ui/hstack';
import { ChevronRightIcon, Icon } from '@/components/ui/icon';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { MenuItemProps } from '@/types';

export function MenuItem({
  icon,
  label,
  onPress,
  destructive = false,
}: MenuItemProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="active:bg-muted"
    >
      <HStack className="items-center px-4 py-4 gap-4">
        <Box
          className={
            destructive
              ? 'w-10 h-10 rounded-full items-center justify-center bg-destructive/10'
              : 'w-10 h-10 rounded-full items-center justify-center bg-muted'
          }
        >
          {icon}
        </Box>
        <Text
          className={
            destructive
              ? 'flex-1 text-base font-medium text-destructive'
              : 'flex-1 text-base font-medium text-foreground'
          }
        >
          {label}
        </Text>
        {!destructive && (
          <Icon
            as={ChevronRightIcon}
            size="sm"
            className="text-muted-foreground"
          />
        )}
      </HStack>
    </Pressable>
  );
}
