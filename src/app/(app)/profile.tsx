import { DeleteAccountAlertDialog } from '@/components/common/DeleteAccountAlertDialog';
import { LogoutAlertDialog } from '@/components/common/LogoutAlertDialog';
import { MenuItem } from '@/components/common/MenuItem';
import {
  Avatar,
  AvatarFallbackText,
  AvatarImage,
} from '@/components/ui/avatar';
import { Badge, BadgeText } from '@/components/ui/badge';
import { Box } from '@/components/ui/box';
import { Divider } from '@/components/ui/divider';
import { HStack } from '@/components/ui/hstack';
import { Icon } from '@/components/ui/icon';
import { Pressable } from '@/components/ui/pressable';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { MOCK_PROFILE } from '@/data/mockProfile';
import {
  BellIcon,
  CreditCard,
  Database,
  Download,
  FileText,
  HelpCircle,
  Lock,
  LogOut,
  MoonIcon,
  Pencil,
  Shield,
  Trash,
} from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const { isDark, toggleTheme } = useTheme();
  const insets = useSafeAreaInsets();
  const { logout } = useAuth();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const [isDeletingAccount, setIsDeletingAccount] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await logout();
    } catch (error) {
      console.error('Erro ao sair:', error);
    } finally {
      setIsLoggingOut(false);
      setShowLogoutDialog(false);
    }
  }

  async function handleDeleteAccount() {
    setIsDeletingAccount(true);
    try {
      // Simular chamada à API
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await logout();
    } catch (error) {
      console.error('Erro ao excluir conta:', error);
    } finally {
      setIsDeletingAccount(false);
      setShowDeleteDialog(false);
    }
  }

  function handleEditProfile() {}
  function handleChangePassword() {}
  function handleMyData() {}
  function handleExportData() {}
  function handleNotifications() {}
  function handleHelp() {}
  function handleTerms() {}
  function handlePrivacy() {}
  function handleSubscription() {}

  return (
    <Box className="flex-1 bg-background">
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <VStack className="items-center px-6 pt-10 pb-8">
          <Box className="relative mb-4">
            <Avatar className="w-24 h-24">
              <AvatarImage source={{ uri: MOCK_PROFILE.avatar }} />
              <AvatarFallbackText>{MOCK_PROFILE.name}</AvatarFallbackText>
            </Avatar>
            <Pressable
              onPress={handleEditProfile}
              accessibilityLabel="Editar foto de perfil"
              className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full items-center justify-center border-2 border-background"
            >
              <Icon as={Pencil} size="xs" className="text-primary-foreground" />
            </Pressable>
          </Box>

          <Text className="text-2xl font-bold text-foreground mb-1">
            {MOCK_PROFILE.name}
          </Text>

          <Text className="text-sm text-muted-foreground mb-3">
            {MOCK_PROFILE.email}
          </Text>

          <Badge variant="secondary">
            <BadgeText>Plano {MOCK_PROFILE.plan}</BadgeText>
          </Badge>
        </VStack>
        <HStack className="px-4 gap-3 mb-6">
          <Box className="flex-1 bg-card rounded-2xl p-4 border border-border items-center">
            <Text className="text-2xl font-bold text-foreground">
              {MOCK_PROFILE.registros}
            </Text>
            <Text className="text-xs text-muted-foreground mt-1">
              Registros
            </Text>
            <Text className="text-[10px] text-muted-foreground">
              último mês
            </Text>
          </Box>

          <Box className="flex-1 bg-card rounded-2xl p-4 border border-border items-center">
            <Text className="text-2xl font-bold text-foreground">
              {MOCK_PROFILE.diasSeguidos}
            </Text>
            <Text className="text-xs text-muted-foreground mt-1">
              Dias seguidos
            </Text>
            <Text className="text-[10px] text-muted-foreground">sequência</Text>
          </Box>

          <Box className="flex-1 bg-card rounded-2xl p-4 border border-border items-center">
            <Text className="text-2xl font-bold text-foreground">
              {MOCK_PROFILE.metaAlcancada}
            </Text>
            <Text className="text-xs text-muted-foreground mt-1">Meta dor</Text>
            <Text className="text-[10px] text-muted-foreground">alcançada</Text>
          </Box>
        </HStack>
        <Text className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-8 mb-2">
          Conta
        </Text>
        <Box className="mx-4 bg-card rounded-2xl overflow-hidden border border-border mb-6">
          <MenuItem
            icon={<Icon as={Pencil} size="sm" className="text-primary" />}
            label="Editar perfil"
            onPress={handleEditProfile}
          />
          <Divider />
          <MenuItem
            icon={<Icon as={Lock} size="sm" className="text-primary" />}
            label="Alterar senha"
            onPress={handleChangePassword}
          />
          <Divider />
          <MenuItem
            icon={<Icon as={Database} size="sm" className="text-primary" />}
            label="Meus dados"
            onPress={handleMyData}
          />
          <Divider />
          <MenuItem
            icon={<Icon as={Download} size="sm" className="text-primary" />}
            label="Exportar dados"
            onPress={handleExportData}
          />
        </Box>
        <Text className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-8 mb-2">
          Preferências
        </Text>
        <Box className="mx-4 bg-card rounded-2xl overflow-hidden border border-border mb-6">
          <HStack className="items-center px-4 gap-4 h-18">
            <Box className="w-10 h-10 rounded-full items-center justify-center bg-muted">
              <Icon as={MoonIcon} size="sm" className="text-primary" />
            </Box>
            <Text className="flex-1 text-base font-medium text-foreground">
              Tema escuro
            </Text>
            <Switch
              value={isDark}
              onToggle={toggleTheme}
              accessibilityLabel="Alternar tema escuro"
            />
          </HStack>
          <Divider />
          <MenuItem
            icon={<Icon as={BellIcon} size="sm" className="text-primary" />}
            label="Notificações"
            onPress={handleNotifications}
          />
          <Divider />
          <MenuItem
            icon={<Icon as={CreditCard} size="sm" className="text-primary" />}
            label="Gerenciar assinatura"
            onPress={handleSubscription}
          />
        </Box>
        <Text className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-8 mb-2">
          Suporte
        </Text>
        <Box className="mx-4 bg-card rounded-2xl overflow-hidden border border-border mb-6">
          <MenuItem
            icon={<Icon as={HelpCircle} size="sm" className="text-primary" />}
            label="Ajuda e suporte"
            onPress={handleHelp}
          />
          <Divider />
          <MenuItem
            icon={<Icon as={FileText} size="sm" className="text-primary" />}
            label="Termos de uso"
            onPress={handleTerms}
          />
          <Divider />
          <MenuItem
            icon={<Icon as={Shield} size="sm" className="text-primary" />}
            label="Política de privacidade"
            onPress={handlePrivacy}
          />
        </Box>
        <Text className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-8 mb-2">
          Zona de perigo
        </Text>
        <Box className="mx-4 bg-card rounded-2xl overflow-hidden border border-border mb-6">
          <Pressable
            onPress={() => setShowDeleteDialog(true)}
            accessibilityRole="button"
            accessibilityLabel="Excluir conta"
            className="active:bg-muted"
          >
            <HStack className="items-center px-4 py-4 gap-4">
              <Box className="w-10 h-10 rounded-full items-center justify-center bg-destructive/10">
                <Icon as={Trash} size="sm" className="text-destructive" />
              </Box>
              <Text className="flex-1 text-base font-medium text-destructive">
                Excluir conta
              </Text>
            </HStack>
          </Pressable>
        </Box>
        <Box className="mx-4 bg-card rounded-2xl overflow-hidden border border-border mb-6">
          <Pressable
            onPress={() => setShowLogoutDialog(true)}
            accessibilityRole="button"
            accessibilityLabel="Sair da conta"
            disabled={isLoggingOut}
            className="active:bg-muted"
          >
            <HStack className="items-center px-4 py-4 gap-4">
              <Box className="w-10 h-10 rounded-full items-center justify-center bg-destructive/10">
                {isLoggingOut ? (
                  <ActivityIndicator size="small" color="#E7000B" />
                ) : (
                  <Icon as={LogOut} size="sm" className="text-destructive" />
                )}
              </Box>
              <Text className="flex-1 text-base font-medium text-destructive">
                {isLoggingOut ? 'Saindo...' : 'Sair da conta'}
              </Text>
            </HStack>
          </Pressable>
        </Box>
        <VStack className="items-center gap-2">
          <Text className="text-xs text-muted-foreground">Versão 1.0.0</Text>
          <Badge className="bg-[#3B82F6]/10">
            <BadgeText className="text-[#3B82F6]">
              Atualização disponível
            </BadgeText>
          </Badge>
        </VStack>
      </ScrollView>
      <LogoutAlertDialog
        isOpen={showLogoutDialog}
        onClose={() => setShowLogoutDialog(false)}
        onConfirm={handleLogout}
        isLoading={isLoggingOut}
      />
      <DeleteAccountAlertDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteAccount}
        isLoading={isDeletingAccount}
      />
    </Box>
  );
}
