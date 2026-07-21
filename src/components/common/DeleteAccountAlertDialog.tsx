import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogBody,
  AlertDialogCloseButton,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
} from '@/components/ui/alert-dialog';
import { Box } from '@/components/ui/box';
import { Button, ButtonSpinner, ButtonText } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { DeleteAccountAlertDialogProps } from '@/types';
import { AlertTriangle } from 'lucide-react-native';

export function DeleteAccountAlertDialog({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
}: DeleteAccountAlertDialogProps) {
  return (
    <AlertDialog isOpen={isOpen} onClose={onClose}>
      <AlertDialogBackdrop />
      <AlertDialogContent>
        <AlertDialogHeader className="pb-3">
          <Text className="text-lg font-bold text-foreground">
            Excluir conta
          </Text>
          <AlertDialogCloseButton />
        </AlertDialogHeader>

        <AlertDialogBody className="gap-4 pt-2 pb-4">
          <Box className="w-12 h-12 rounded-full items-center justify-center bg-destructive/10 self-center">
            <Icon as={AlertTriangle} size="md" className="text-destructive" />
          </Box>
          <Text className="text-center text-muted-foreground">
            Esta ação é irreversível. Todos os seus dados serão permanentemente
            removidos.
          </Text>
        </AlertDialogBody>

        <AlertDialogFooter className="gap-3 pt-4 border-t border-border">
          <Button variant="outline" onPress={onClose} disabled={isLoading}>
            <ButtonText>Cancelar</ButtonText>
          </Button>
          <Button
            variant="destructive"
            onPress={onConfirm}
            disabled={isLoading}
          >
            {isLoading && <ButtonSpinner size="small" />}
            <ButtonText>{isLoading ? 'Excluindo...' : 'Excluir'}</ButtonText>
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
