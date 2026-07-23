import { Box } from '@/components/ui/box';
import { Button, ButtonSpinner, ButtonText } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { Icon } from '@/components/ui/icon';
import { Input, InputField, InputSlot } from '@/components/ui/input';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useAuth } from '@/context/AuthContext';
import { brandColors } from '@/theme';
import { LoginFormData } from '@/types/forms';
import { loginSchema } from '@/types/forms/loginSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { Activity, Eye, EyeOff, Lock, Mail } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Animated,
  Keyboard,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';

export default function LoginScreen() {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [fadeAnim] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function handleLogin() {
    setIsLoading(true);
    try {
      await login();
    } catch (error) {
      console.error('Erro no login:', error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Box className="flex-1 bg-background">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View style={{ opacity: fadeAnim }}>
            <VStack className="justify-center px-8 py-12 gap-8">
              <VStack className="items-center gap-4">
                <Box
                  className="w-16 h-16 rounded-full items-center justify-center"
                  style={{ backgroundColor: brandColors.pink + '20' }}
                >
                  <Icon
                    as={Activity}
                    size="xl"
                    style={{ color: brandColors.pink }}
                  />
                </Box>

                <VStack className="items-center gap-1">
                  <Text className="text-3xl font-bold text-foreground">
                    Bem-vindo de volta
                  </Text>
                  <Text className="text-base text-muted-foreground">
                    Entre para continuar
                  </Text>
                </VStack>
              </VStack>

              <VStack className="gap-4">
                <VStack className="gap-1">
                  <Text className="text-sm font-medium text-foreground">
                    E-mail
                  </Text>
                  <Controller
                    control={control}
                    name="email"
                    render={({ field: { onChange, onBlur, value } }) => (
                      <>
                        <Input
                          isInvalid={!!errors.email}
                          isDisabled={isLoading}
                        >
                          <Icon
                            as={Mail}
                            size="sm"
                            className="text-muted-foreground"
                          />
                          <InputField
                            placeholder="seu@email.com"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            keyboardType="email-address"
                            autoCapitalize="none"
                          />
                        </Input>
                        {errors.email && (
                          <Text className="text-destructive text-xs">
                            {errors.email.message}
                          </Text>
                        )}
                      </>
                    )}
                  />
                </VStack>

                <VStack className="gap-1">
                  <Text className="text-sm font-medium text-foreground">
                    Senha
                  </Text>
                  <Controller
                    control={control}
                    name="password"
                    render={({ field: { onChange, onBlur, value } }) => (
                      <>
                        <Input
                          isInvalid={!!errors.password}
                          isDisabled={isLoading}
                        >
                          <Icon
                            as={Lock}
                            size="sm"
                            className="text-muted-foreground"
                          />
                          <InputField
                            placeholder="Sua senha"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            secureTextEntry={!showPassword}
                          />
                          <InputSlot
                            onPress={() => setShowPassword(!showPassword)}
                          >
                            <Icon
                              as={showPassword ? EyeOff : Eye}
                              size="sm"
                              className="text-muted-foreground"
                            />
                          </InputSlot>
                        </Input>
                        {errors.password && (
                          <Text className="text-destructive text-xs">
                            {errors.password.message}
                          </Text>
                        )}
                      </>
                    )}
                  />
                </VStack>

                <Pressable
                  onPress={() => console.log('Esqueceu a senha')}
                  className="self-end"
                >
                  <Text className="text-sm text-primary font-medium">
                    Esqueceu a senha?
                  </Text>
                </Pressable>

                <Button
                  onPress={handleSubmit(handleLogin)}
                  disabled={isLoading}
                  size="lg"
                  className="w-full"
                >
                  {isLoading && <ButtonSpinner className="mr-2" />}
                  <ButtonText>
                    {isLoading ? 'Entrando...' : 'Entrar'}
                  </ButtonText>
                </Button>
              </VStack>

              <HStack className="justify-center gap-1">
                <Text className="text-sm text-muted-foreground">
                  Não tem conta?
                </Text>
                <Pressable onPress={() => console.log('Criar conta')}>
                  <Text className="text-sm font-semibold text-primary">
                    Criar conta
                  </Text>
                </Pressable>
              </HStack>
            </VStack>
          </Animated.View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </Box>
  );
}
