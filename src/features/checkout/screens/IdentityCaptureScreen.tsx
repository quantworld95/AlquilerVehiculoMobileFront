import { useEffect, useState } from 'react';
import { Image, Text, View } from 'react-native';
import { useMutation } from '@apollo/client/react';
import * as ImagePicker from 'expo-image-picker';
import { Camera, Check, Scan } from 'lucide-react-native';

import { AppHeader, Button, Card, Screen } from '../../../shared/components';
import { useAuthStore } from '../../../store/auth.store';
import { useReservationDraftStore } from '../../../store/reservationDraft.store';
import {
  UPLOAD_RESERVATION_DOCUMENT_MUTATION,
  UploadReservationDocumentMutationData,
} from '../graphql/reservations';

type DocumentType = 'selfie' | 'ci-front' | 'ci-back' | 'license-front' | 'license-back';

type DocumentConfig = {
  title: string;
  instruction: string;
  overlayType: 'face' | 'document';
  nextStep: DocumentType | 'processing';
  stepNumber: number;
  totalSteps: number;
  documentLabel?: string;
};

const documentConfigs: Record<DocumentType, DocumentConfig> = {
  selfie: {
    title: 'Toma una selfie',
    instruction: 'Centra tu rostro y asegurate de que se vea claramente.',
    overlayType: 'face',
    nextStep: 'ci-front',
    stepNumber: 1,
    totalSteps: 5,
  },
  'ci-front': {
    title: 'Carnet de identidad',
    instruction: 'Ahora toma una foto del anverso de tu carnet. Debe verse toda la informacion.',
    overlayType: 'document',
    nextStep: 'ci-back',
    stepNumber: 2,
    totalSteps: 5,
    documentLabel: 'ANVERSO - Carnet de identidad',
  },
  'ci-back': {
    title: 'Carnet de identidad',
    instruction: 'Ahora toma una foto del reverso de tu carnet. Verifica que los datos sean legibles.',
    overlayType: 'document',
    nextStep: 'license-front',
    stepNumber: 3,
    totalSteps: 5,
    documentLabel: 'REVERSO - Carnet de identidad',
  },
  'license-front': {
    title: 'Licencia de Conducir',
    instruction: 'Fotografia el anverso de tu licencia e incluye toda la tarjeta en la foto.',
    overlayType: 'document',
    nextStep: 'license-back',
    stepNumber: 4,
    totalSteps: 5,
    documentLabel: 'ANVERSO - Licencia de Conducir',
  },
  'license-back': {
    title: 'Licencia de Conducir',
    instruction: 'Fotografia el reverso de tu licencia. Evita reflejos y bordes cortados.',
    overlayType: 'document',
    nextStep: 'processing',
    stepNumber: 5,
    totalSteps: 5,
    documentLabel: 'REVERSO - Licencia de Conducir',
  },
};

const backendDocumentTypes: Record<DocumentType, string> = {
  selfie: 'SELFIE_ROSTRO',
  'ci-front': 'DOCUMENTO_ANVERSO',
  'ci-back': 'DOCUMENTO_REVERSO',
  'license-front': 'LICENCIA_ANVERSO',
  'license-back': 'LICENCIA_REVERSO',
};

function getUploadErrorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : '';
  const normalizedMessage = message.toLowerCase();

  if (
    message.includes('413') ||
    normalizedMessage.includes('payload too large') ||
    normalizedMessage.includes('request entity too large')
  ) {
    return 'La foto es demasiado pesada para subirla. Toma la captura nuevamente y espera a que se envie comprimida.';
  }

  if (normalizedMessage.includes('network request failed')) {
    return 'No se pudo conectar con el servidor. Revisa tu conexion e intenta nuevamente.';
  }

  return 'No se pudo subir el documento. Intenta nuevamente.';
}

type IdentityCaptureScreenProps = {
  navigation: {
    navigate: (screen: string, params?: unknown) => void;
    goBack: () => void;
  };
  route: {
    params: {
      documentType: DocumentType;
    };
  };
};

export function IdentityCaptureScreen({ navigation, route }: IdentityCaptureScreenProps) {
  const documentType = route.params.documentType;
  const config = documentConfigs[documentType];
  const [captured, setCaptured] = useState(false);
  const [capturedUri, setCapturedUri] = useState<string | null>(null);
  const [captureError, setCaptureError] = useState<string | null>(null);
  const user = useAuthStore((state) => state.user);
  const vehicle = useReservationDraftStore((state) => state.selectedVehicle);
  const [uploadDocument, { loading: uploading }] =
    useMutation<UploadReservationDocumentMutationData>(UPLOAD_RESERVATION_DOCUMENT_MUTATION);

  useEffect(() => {
    setCaptured(false);
    setCapturedUri(null);
    setCaptureError(null);
  }, [documentType]);

  function handleContinue() {
    if (!captured) {
      void handleTakePhoto();
      return;
    }

    if (config.nextStep === 'processing') {
      navigation.navigate('ValidationProcessing');
      return;
    }

    navigation.navigate('IdentityCapture', { documentType: config.nextStep });
  }

  async function handleTakePhoto() {
    if (!user?.clienteId) {
      setCaptureError('Debes iniciar sesion para subir documentos.');
      return;
    }

    if (!vehicle) {
      setCaptureError('Selecciona un vehiculo antes de validar documentos.');
      return;
    }

    setCaptureError(null);

    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      setCaptureError('Permiso de camara denegado.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      base64: true,
      quality: 0.45,
    });

    if (result.canceled) {
      return;
    }

    const asset = result.assets[0];
    if (!asset?.base64) {
      setCaptureError('No se pudo obtener la imagen en base64.');
      return;
    }

    const tipo = backendDocumentTypes[documentType];
    const contentType = asset.mimeType ?? 'image/jpeg';

    try {
      await uploadDocument({
        variables: {
          input: {
            clienteId: user.clienteId,
            vehiculoId: Number(vehicle.id),
            tipo,
            filename: asset.fileName ?? `${tipo.toLowerCase()}.jpg`,
            contentType,
            fileBase64: asset.base64,
          },
        },
      });

      setCapturedUri(asset.uri);
      setCaptured(true);
    } catch (error) {
      setCaptureError(getUploadErrorMessage(error));
    }
  }

  return (
    <Screen
      footer={
        <Button
          leftIcon={<Camera color="#FFFFFF" size={18} />}
          loading={uploading}
          variant="action"
          onPress={handleContinue}
        >
          {captured
            ? config.nextStep === 'processing'
              ? 'Finalizar validacion'
              : 'Continuar'
            : config.overlayType === 'face'
              ? 'Tomar selfie'
              : 'Escanear documento'}
        </Button>
      }
    >
      <AppHeader
        onBack={navigation.goBack}
        progress={{ current: config.stepNumber, total: config.totalSteps }}
      />

      <View className="flex-1 items-center justify-center py-8">
        <View className="h-20 w-20 items-center justify-center rounded-full bg-blue-50">
          {captured ? <Check color="#16A34A" size={40} /> : <Scan color="#2563EB" size={40} />}
        </View>

        <Text className="mt-6 text-center text-2xl font-light text-primary">{config.title}</Text>

        <View className="mt-6 w-full">
          <Card className="p-3">
            {capturedUri ? (
              <Image
                source={{ uri: capturedUri }}
                className={config.overlayType === 'face' ? 'h-64 rounded-xl bg-slate-100' : 'h-44 rounded-xl bg-slate-100'}
                resizeMode="cover"
              />
            ) : config.documentLabel ? (
              <DocumentPreview type={documentType} />
            ) : (
              <View className="h-64 items-center justify-center rounded-xl bg-slate-100">
                <Text className="text-center text-sm text-muted">La selfie aparecera aqui despues de tomarla.</Text>
              </View>
            )}
          </Card>

          {config.documentLabel ? (
            <View className="mt-3 self-center rounded-full bg-blue-50 px-4 py-2">
              <Text className="text-sm font-medium text-action">{config.documentLabel}</Text>
            </View>
          ) : null}
        </View>

        <Text className="mt-6 text-center text-base text-muted">
          {captured ? 'Documento subido correctamente. Puedes continuar.' : config.instruction}
        </Text>

        {captured ? (
          <Button className="mt-4" size="md" variant="secondary" onPress={handleTakePhoto}>
            Retomar foto
          </Button>
        ) : null}

        {captureError ? (
          <View className="mt-4 w-full rounded-2xl bg-red-50 p-4">
            <Text className="text-sm font-medium text-danger">No se pudo subir la captura</Text>
            <Text className="mt-1 text-sm text-muted">{captureError}</Text>
          </View>
        ) : null}

        <View className="mt-8 w-full rounded-2xl bg-blue-50 p-4">
          <Text className="text-sm font-medium text-text">Consejos</Text>
          <Text className="mt-2 text-sm leading-6 text-muted">Busca buena iluminacion.</Text>
          <Text className="text-sm leading-6 text-muted">Evita reflejos o sombras fuertes.</Text>
          <Text className="text-sm leading-6 text-muted">Asegurate de que todo sea legible.</Text>
        </View>
      </View>
    </Screen>
  );
}

function DocumentPreview({ type }: { type: DocumentType }) {
  const isIdentity = type === 'ci-front' || type === 'ci-back';
  const isBack = type === 'ci-back' || type === 'license-back';

  return (
    <View className="h-44 justify-center rounded-xl bg-slate-100 p-4">
      <View className="flex-1 rounded-xl border border-slate-300 bg-white p-4">
        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-xs font-semibold text-primary">
            {isIdentity ? 'CARNET DE IDENTIDAD' : 'LICENCIA DE CONDUCIR'}
          </Text>
          <Text className="text-xs text-muted">{isBack ? 'REVERSO' : 'ANVERSO'}</Text>
        </View>

        {isBack ? (
          <View className="gap-2">
            <View className="h-4 rounded bg-slate-200" />
            <View className="h-4 w-10/12 rounded bg-slate-200" />
            <View className="h-4 w-8/12 rounded bg-slate-200" />
            <View className="mt-3 h-10 rounded bg-slate-200" />
          </View>
        ) : (
          <View className="flex-row gap-4">
            <View className="h-20 w-16 rounded-lg bg-blue-100" />
            <View className="flex-1 gap-2">
              <View className="h-4 rounded bg-slate-200" />
              <View className="h-4 w-10/12 rounded bg-slate-200" />
              <View className="h-4 w-8/12 rounded bg-slate-200" />
              <View className="h-4 w-6/12 rounded bg-slate-200" />
            </View>
          </View>
        )}
      </View>
    </View>
  );
}
