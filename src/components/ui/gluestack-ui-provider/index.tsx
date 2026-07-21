import React from 'react';
import { View } from 'react-native';

import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { ToastProvider } from '@gluestack-ui/core/toast/creator';

type Props = {
  children: React.ReactNode;
};

export function GluestackUIProvider({ children }: Props) {
  return (
    <View className="flex-1 bg-background">
      <OverlayProvider>
        <ToastProvider>{children}</ToastProvider>
      </OverlayProvider>
    </View>
  );
}
