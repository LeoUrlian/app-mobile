import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { ErrorBoundaryProps, ErrorBoundaryState } from '@/types';
import { Component, ErrorInfo } from 'react';

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box className="flex-1 items-center justify-center bg-background p-6">
          <Text className="text-xl font-bold text-foreground mb-2">
            Algo deu errado
          </Text>
          <Text className="text-sm text-muted-foreground mb-6 text-center">
            Ocorreu um erro inesperado. Tente novamente.
          </Text>
          <Button onPress={() => this.setState({ hasError: false })}>
            <ButtonText>Tentar novamente</ButtonText>
          </Button>
        </Box>
      );
    }
    return this.props.children;
  }
}
