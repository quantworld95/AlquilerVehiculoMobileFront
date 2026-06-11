import { useState } from 'react';
import { Text, View } from 'react-native';

import { Button, Card, Input, Screen } from '../../../shared/components';
import { useAuthStore } from '../../../store/auth.store';

type LoginScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
    getParent: () => { navigate: (screen: string) => void } | undefined;
  };
};

export function LoginScreen({ navigation }: LoginScreenProps) {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const authError = useAuthStore((state) => state.error);
  const pendingRedirect = useAuthStore((state) => state.pendingRedirect);
  const setPendingRedirect = useAuthStore((state) => state.setPendingRedirect);

  async function handleLogin() {
    setFormError(null);

    if (!correo.trim() || !password.trim()) {
      setFormError('Ingresa correo y contrasena.');
      return;
    }

    try {
      await login(correo.trim(), password);
      setPendingRedirect(null);

      if (pendingRedirect) {
        navigation.navigate(pendingRedirect);
        return;
      }

      navigation.getParent()?.navigate('Perfil');
    } catch {
      // El mensaje se muestra desde el store para mantener una sola fuente del error.
    }
  }

  return (
    <Screen>
      <View className="gap-2">
        <Text className="text-3xl font-black text-primary">Bienvenido de nuevo</Text>
        <Text className="text-base text-muted">
          Ingresa con tu cuenta de cliente registrada.
        </Text>
      </View>

      <Card className="mt-6 gap-5">
        <Input
          autoCapitalize="none"
          keyboardType="email-address"
          label="Correo"
          value={correo}
          onChangeText={setCorreo}
        />
        <Input
          label="Contrasena"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        {formError || authError ? (
          <Text className="text-sm text-danger">{formError ?? authError}</Text>
        ) : null}
        <Button loading={isLoading} onPress={handleLogin}>
          Iniciar sesion
        </Button>
      </Card>
    </Screen>
  );
}
