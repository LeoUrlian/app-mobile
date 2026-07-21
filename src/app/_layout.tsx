import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { useAuth } from '@/context/AuthContext';
import '@/global.css';
import { AppProviders } from '@/providers/AppProviders';
import { Slot, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useLayoutEffect } from 'react';

SplashScreen.preventAutoHideAsync();

function AppContent() {
  const { isAuthenticated } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useLayoutEffect(() => {
    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (isAuthenticated && inAuthGroup) {
      router.replace('/(app)');
    }

    SplashScreen.hideAsync();
  }, [isAuthenticated, segments, router]);

  return (
    <ErrorBoundary>
      <GluestackUIProvider>
        <Slot />
      </GluestackUIProvider>
    </ErrorBoundary>
  );
}

export default function RootLayout() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  );
}
