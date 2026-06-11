import { useState } from 'react';
import { Text, View } from 'react-native';

import { Button, Card, Input, Screen } from '../../../shared/components';
import { RegisterClientInput } from '../graphql/auth';
import { useAuthStore } from '../../../store/auth.store';

type RegisterScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
    getParent: () => { navigate: (screen: string) => void } | undefined;
  };
};

export function RegisterScreen({ navigation }: RegisterScreenProps) {
  const [form, setForm] = useState<RegisterClientInput>({
    nombre: '',
    apellido: '',
    correo: '',
    telefono: '',
    fechaNacimiento: '',
    direccion: '',
    tipoDocumentoIdentidad: '',
    numeroDocumentoIdentidad: '',
    password: '',
    numeroLicencia: '',
    categoriaLicencia: '',
    fechaVencimientoLicencia: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const registerCliente = useAuthStore((state) => state.registerCliente);
  const isLoading = useAuthStore((state) => state.isLoading);
  const authError = useAuthStore((state) => state.error);
  const pendingRedirect = useAuthStore((state) => state.pendingRedirect);
  const setPendingRedirect = useAuthStore((state) => state.setPendingRedirect);

  async function handleRegister() {
    setFormError(null);

    if (!isFormValid(form)) {
      setFormError('Completa los campos obligatorios del registro.');
      return;
    }

    try {
      await registerCliente(normalizeForm(form));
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

  function updateField<K extends keyof RegisterClientInput>(field: K, value: RegisterClientInput[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <Screen>
      <View className="gap-2">
        <Text className="text-3xl font-black text-primary">Crea tu cuenta</Text>
        <Text className="text-base text-muted">
          Registra tus datos de cliente para reservar vehiculos.
        </Text>
      </View>

      <Card className="mt-6 gap-5">
        <Input label="Nombre" value={form.nombre} onChangeText={(value) => updateField('nombre', value)} />
        <Input label="Apellido" value={form.apellido} onChangeText={(value) => updateField('apellido', value)} />
        <Input
          autoCapitalize="none"
          keyboardType="email-address"
          label="Correo"
          value={form.correo}
          onChangeText={(value) => updateField('correo', value)}
        />
        <Input
          label="Contrasena"
          secureTextEntry
          value={form.password}
          onChangeText={(value) => updateField('password', value)}
        />
        <Input
          keyboardType="phone-pad"
          label="Telefono"
          value={form.telefono}
          onChangeText={(value) => updateField('telefono', value)}
        />
        <Input
          label="Fecha nacimiento"
          placeholder="YYYY-MM-DD"
          value={form.fechaNacimiento}
          onChangeText={(value) => updateField('fechaNacimiento', value)}
        />
        <Input label="Direccion" value={form.direccion} onChangeText={(value) => updateField('direccion', value)} />
        <Input
          label="Tipo documento"
          value={form.tipoDocumentoIdentidad}
          onChangeText={(value) => updateField('tipoDocumentoIdentidad', value)}
        />
        <Input
          label="Numero documento"
          value={form.numeroDocumentoIdentidad}
          onChangeText={(value) => updateField('numeroDocumentoIdentidad', value)}
        />
        <Input
          label="Numero licencia"
          value={form.numeroLicencia}
          onChangeText={(value) => updateField('numeroLicencia', value)}
        />
        <Input
          label="Categoria licencia"
          value={form.categoriaLicencia}
          onChangeText={(value) => updateField('categoriaLicencia', value)}
        />
        <Input
          label="Vencimiento licencia"
          placeholder="YYYY-MM-DD"
          value={form.fechaVencimientoLicencia}
          onChangeText={(value) => updateField('fechaVencimientoLicencia', value)}
        />
        {formError || authError ? (
          <Text className="text-sm text-danger">{formError ?? authError}</Text>
        ) : null}
        <Button loading={isLoading} onPress={handleRegister}>
          Crear cuenta y continuar
        </Button>
      </Card>
    </Screen>
  );
}

function isFormValid(form: RegisterClientInput): boolean {
  return Boolean(
    form.nombre.trim() &&
      form.apellido.trim() &&
      form.correo.trim() &&
      form.password.trim() &&
      form.tipoDocumentoIdentidad.trim() &&
      form.numeroDocumentoIdentidad.trim() &&
      form.numeroLicencia.trim() &&
      form.categoriaLicencia.trim() &&
      form.fechaVencimientoLicencia.trim(),
  );
}

function normalizeForm(form: RegisterClientInput): RegisterClientInput {
  return {
    ...form,
    nombre: form.nombre.trim(),
    apellido: form.apellido.trim(),
    correo: form.correo.trim(),
    telefono: form.telefono?.trim(),
    fechaNacimiento: form.fechaNacimiento?.trim(),
    direccion: form.direccion?.trim(),
    tipoDocumentoIdentidad: form.tipoDocumentoIdentidad.trim(),
    numeroDocumentoIdentidad: form.numeroDocumentoIdentidad.trim(),
    numeroLicencia: form.numeroLicencia.trim(),
    categoriaLicencia: form.categoriaLicencia.trim(),
    fechaVencimientoLicencia: form.fechaVencimientoLicencia.trim(),
  };
}
