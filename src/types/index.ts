import { AppColors } from '@/theme';

// ── Theme ──────────────────────────────────────────────

export type ThemeMode = 'light' | 'dark';

export type ThemeContextData = {
  mode: ThemeMode;
  isDark: boolean;
  colors: AppColors;
  toggleTheme: () => Promise<void>;
};

// ── API ────────────────────────────────────────────────

export type ApiResponse<T> = {
  data: T;
  success: boolean;
  message?: string;
};

// ── Auth ───────────────────────────────────────────────

export type AuthContextData = {
  isAuthenticated: boolean | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
};

// ── Component Props ────────────────────────────────────

export type StatCardProps = {
  label: string;
  value: string;
  trend?: 'up' | 'down' | null;
};

export type HomeHeaderProps = {
  userName: string;
  date: string;
  points: number;
};

export type SimpleBarChartProps = {
  data: number[];
  barColor?: string;
  height?: number;
  barWidth?: number;
  barRadius?: number;
  gap?: number;
};

export type MenuItemProps = {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  destructive?: boolean;
};

export type LogoutAlertDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
};

export type ErrorBoundaryProps = {
  children: React.ReactNode;
};

export type ErrorBoundaryState = {
  hasError: boolean;
};

// ── Mock Data ──────────────────────────────────────────

export type MockHomeData = {
  userName: string;
  date: string;
  points: number;
  registros: string;
  peso: string;
  weeklyPerformance: number[];
  painAverage: string;
  painTrend: 'up' | 'down';
  painEvolution: number[];
  painGoal: string;
  painGoalStatus: string;
};

export type LoginScreenProps = {
  onForgotPassword?: () => void;
  onCreateAccount?: () => void;
};

// ── Profile ───────────────────────────────────────────

export type UserProfileData = {
  name: string;
  email: string;
  plan: string;
  avatar: string;
  registros: string;
  diasSeguidos: string;
  metaAlcancada: string;
};

export type DeleteAccountAlertDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
};
