import { useRef, useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { useMutation } from '@apollo/client/react';
import * as Print from 'expo-print';
import { Check, CheckCircle, FileText, RotateCcw, X } from 'lucide-react-native';
import SignatureCanvas, { SignatureViewRef } from 'react-native-signature-canvas';

import { AppHeader, Button, Screen } from '../../../shared/components';
import { calculateRentalDays, formatCurrency, formatDate } from '../../../shared/utils';
import { useReservationDraftStore } from '../../../store/reservationDraft.store';
import { REGISTER_SIGNED_CONTRACT_PDF_MUTATION } from '../graphql/reservations';

type ContractSignatureScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
    goBack: () => void;
  };
};

export function ContractSignatureScreen({ navigation }: ContractSignatureScreenProps) {
  const signatureRef = useRef<SignatureViewRef>(null);
  const [accepted, setAccepted] = useState(false);
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);
  const [signatureError, setSignatureError] = useState<string | null>(null);
  const [signed, setSigned] = useState(false);
  const [generatingPdf, setGeneratingPdf] = useState(false);
  const search = useReservationDraftStore((state) => state.search);
  const vehicle = useReservationDraftStore((state) => state.selectedVehicle);
  const reservationId = useReservationDraftStore((state) => state.reservationId);
  const rentalDays = search ? calculateRentalDays(search.startDate, search.endDate) : 3;
  const amount = vehicle ? vehicle.pricePerDay * rentalDays : 0;
  const canSign = accepted && Boolean(signatureDataUrl) && Boolean(reservationId);
  const [registerContract, { error, loading }] = useMutation(REGISTER_SIGNED_CONTRACT_PDF_MUTATION);

  function handleSignatureOk(signature: string) {
    setSignatureDataUrl(signature);
    setSignatureError(null);
  }

  function handleSignatureEmpty() {
    setSignatureError('Dibuja tu firma antes de guardarla.');
  }

  function handleClearSignature() {
    signatureRef.current?.clearSignature();
    setSignatureDataUrl(null);
    setSignatureError(null);
  }

  async function handleSign() {
    if (!canSign || !reservationId || !signatureDataUrl) {
      return;
    }

    setGeneratingPdf(true);
    setSignatureError(null);

    try {
      const html = buildContractHtml({
        reservationId,
        vehicleLabel: vehicle ? `${vehicle.brand} ${vehicle.model}` : 'Vehiculo seleccionado',
        pickupLabel: search ? `${search.pickupPoint} - ${formatDate(search.startDate)}` : 'Punto de entrega',
        returnLabel: search ? `${search.returnPoint} - ${formatDate(search.endDate)}` : 'Punto de devolucion',
        rentalDays,
        amountLabel: formatCurrency(amount),
        signatureDataUrl,
      });
      const pdf = await Print.printToFileAsync({ html, base64: true });

      if (!pdf.base64) {
        throw new Error('No se pudo generar el PDF en base64.');
      }

      await registerContract({
        variables: {
          input: {
            reservaId: reservationId,
            pdfBase64: pdf.base64,
          },
        },
      });

      setSigned(true);
      navigation.navigate('ReservationSuccess');
    } catch (signError) {
      setSignatureError(
        signError instanceof Error
          ? signError.message
          : 'No se pudo generar o enviar el contrato.',
      );
    } finally {
      setGeneratingPdf(false);
    }
  }

  if (signed) {
    return (
      <Screen scroll={false} className="px-6" contentClassName="items-center justify-center">
        <View className="h-20 w-20 items-center justify-center rounded-full bg-green-50">
          <CheckCircle color="#16A34A" size={42} />
        </View>
        <Text className="mt-6 text-center text-2xl font-light text-primary">Contrato firmado</Text>
        <Text className="mt-2 text-center text-sm text-muted">Tu reserva esta lista para entrega</Text>
      </Screen>
    );
  }

  return (
    <Screen
      className="px-0"
      contentClassName="pt-0"
      footer={
        <View className="flex-row gap-3">
          <Button className="flex-1" size="md" variant="secondary" onPress={navigation.goBack}>
            Cerrar
          </Button>
          <Button
            className="flex-[2]"
            disabled={!canSign || generatingPdf}
            loading={loading || generatingPdf}
            size="md"
            onPress={handleSign}
          >
            {canSign ? 'Firmar y enviar' : 'Firma requerida'}
          </Button>
        </View>
      }
    >
      <AppHeader
        title="Contrato de renta"
        onBack={navigation.goBack}
        rightSlot={
          <Pressable className="h-10 w-10 items-center justify-center rounded-full" onPress={navigation.goBack}>
            <X color="#111827" size={20} />
          </Pressable>
        }
      />

      <View className="bg-white px-6 py-6">
        <View className="items-center border-b border-border pb-6">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-blue-50">
            <FileText color="#2563EB" size={32} />
          </View>
          <Text className="mt-4 text-center text-2xl font-light text-primary">
            Contrato de arrendamiento
          </Text>
          <Text className="mt-2 text-center text-sm text-muted">
            Lee el documento, firma y acepta los terminos para finalizar tu reserva.
          </Text>
        </View>

        <View className="border-b border-border py-6">
          <Text className="mb-4 text-sm font-medium text-primary">Datos de la reserva</Text>
          <View className="gap-3">
            <ContractDataRow
              label="Vehiculo"
              value={vehicle ? `${vehicle.brand} ${vehicle.model}` : 'Vehiculo seleccionado'}
            />
            <ContractDataRow label="Dias" value={`${rentalDays}`} />
            <ContractDataRow
              label="Entrega"
              value={search ? `${search.pickupPoint} - ${formatDate(search.startDate)}` : 'Punto de entrega'}
            />
            <ContractDataRow
              label="Devolucion"
              value={search ? `${search.returnPoint} - ${formatDate(search.endDate)}` : 'Punto de devolucion'}
            />
            <View className="h-px bg-border" />
            <ContractDataRow label="Monto total" strong value={formatCurrency(amount)} />
          </View>
        </View>

        <View className="gap-4 border-b border-border py-6">
          <Text className="text-base font-medium text-primary">Condiciones del contrato</Text>
          <ContractClause
            title="1. Objeto del contrato"
            text="El arrendador cede en arrendamiento al arrendatario el vehiculo descrito en la reserva por el periodo y condiciones establecidas."
          />
          <ContractClause
            title="2. Obligaciones del cliente"
            text="El cliente acepta devolver el vehiculo en las mismas condiciones, mantener el nivel de combustible y reportar inmediatamente cualquier dano o desperfecto."
          />
          <ContractClause
            title="3. Uso del vehiculo"
            text="El vehiculo debe utilizarse dentro del territorio permitido y no puede ser conducido por terceros no autorizados."
          />
          <ContractClause
            title="4. Multas, danos y devolucion tardia"
            text="Las multas, danos por negligencia y cargos por devolucion tardia seran responsabilidad del arrendatario durante el periodo de renta."
          />
          <Text className="text-sm leading-6 text-muted">
            Al continuar, el cliente declara haber leido el contrato completo y acepta que la firma
            digital tiene validez para confirmar la reserva.
          </Text>
        </View>

        <View className="gap-4 py-6">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-medium text-primary">Firma digital</Text>
            <Pressable
              className="flex-row items-center gap-1 rounded-xl border border-border px-3 py-2"
              onPress={handleClearSignature}
            >
              <RotateCcw color="#0B1F3A" size={14} />
              <Text className="text-xs font-medium text-primary">Limpiar</Text>
            </Pressable>
          </View>

          {signatureDataUrl ? (
            <View className="rounded-2xl border border-border bg-slate-50 p-3">
              <Image
                source={{ uri: signatureDataUrl }}
                className="h-32 rounded-xl bg-white"
                resizeMode="contain"
              />
              <Text className="mt-2 text-center text-sm text-success">Firma guardada</Text>
            </View>
          ) : (
            <View className="h-64 overflow-hidden rounded-2xl border border-border bg-white">
              <SignatureCanvas
                ref={signatureRef}
                autoClear={false}
                backgroundColor="#FFFFFF"
                descriptionText="Dibuja tu firma aqui"
                imageType="image/png"
                penColor="#0B1F3A"
                webStyle={signatureCanvasStyle}
                onEmpty={handleSignatureEmpty}
                onOK={handleSignatureOk}
              />
            </View>
          )}

          {!signatureDataUrl ? (
            <Button size="md" variant="secondary" onPress={() => signatureRef.current?.readSignature()}>
              Guardar firma
            </Button>
          ) : null}

          <Text className="text-center text-xs text-muted">
            Dibuja con el dedo en el recuadro. Puedes limpiar y volver a firmar antes de enviar.
          </Text>
        </View>

        <Pressable
          className="mb-2 flex-row items-start gap-3 rounded-2xl bg-slate-50 p-4"
          onPress={() => setAccepted((value) => !value)}
        >
          <View
            className={`mt-0.5 h-5 w-5 items-center justify-center rounded-md border ${
              accepted ? 'border-action bg-action' : 'border-border bg-white'
            }`}
          >
            {accepted ? <Check color="#FFFFFF" size={14} /> : null}
          </View>
          <Text className="flex-1 text-sm leading-6 text-text">
            He leido el contrato completo y acepto los terminos y condiciones de la renta.
          </Text>
        </Pressable>

        {!reservationId ? (
          <View className="rounded-2xl bg-amber-50 p-4">
            <Text className="text-sm font-medium text-warning">Reserva pendiente de pago</Text>
            <Text className="mt-1 text-sm text-muted">
              Primero confirma el pago para generar la reserva antes de firmar.
            </Text>
          </View>
        ) : null}

        {signatureError || error ? (
          <View className="rounded-2xl bg-red-50 p-4">
            <Text className="text-sm font-medium text-danger">No se pudo registrar el contrato</Text>
            <Text className="mt-1 text-sm text-muted">{signatureError ?? error?.message}</Text>
          </View>
        ) : null}
      </View>
    </Screen>
  );
}

function ContractDataRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <View className="flex-row items-start justify-between gap-4">
      <Text className="text-sm text-muted">{label}</Text>
      <Text className={`flex-1 text-right text-sm ${strong ? 'font-semibold text-primary' : 'text-text'}`}>
        {value}
      </Text>
    </View>
  );
}

function ContractClause({ title, text }: { title: string; text: string }) {
  return (
    <View>
      <Text className="text-sm font-medium text-text">{title}</Text>
      <Text className="mt-1 text-sm leading-6 text-muted">{text}</Text>
    </View>
  );
}

function buildContractHtml(input: {
  reservationId: number;
  vehicleLabel: string;
  pickupLabel: string;
  returnLabel: string;
  rentalDays: number;
  amountLabel: string;
  signatureDataUrl: string;
}) {
  return `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          body { font-family: Arial, sans-serif; color: #111827; padding: 32px; }
          h1 { color: #0B1F3A; font-size: 24px; margin-bottom: 8px; }
          h2 { color: #0B1F3A; font-size: 16px; margin-top: 24px; }
          p, li { font-size: 12px; line-height: 1.5; }
          .row { display: flex; justify-content: space-between; border-bottom: 1px solid #E5E7EB; padding: 8px 0; }
          .label { color: #6B7280; }
          .signature { margin-top: 32px; border-top: 1px solid #E5E7EB; padding-top: 16px; }
          .signature img { width: 280px; height: 120px; object-fit: contain; border: 1px solid #E5E7EB; }
        </style>
      </head>
      <body>
        <h1>Contrato de arrendamiento de vehiculo</h1>
        <p>Reserva #${input.reservationId}</p>

        <h2>Datos de la reserva</h2>
        <div class="row"><span class="label">Vehiculo</span><strong>${escapeHtml(input.vehicleLabel)}</strong></div>
        <div class="row"><span class="label">Dias</span><strong>${input.rentalDays}</strong></div>
        <div class="row"><span class="label">Entrega</span><strong>${escapeHtml(input.pickupLabel)}</strong></div>
        <div class="row"><span class="label">Devolucion</span><strong>${escapeHtml(input.returnLabel)}</strong></div>
        <div class="row"><span class="label">Monto total</span><strong>${escapeHtml(input.amountLabel)}</strong></div>

        <h2>Condiciones</h2>
        <ol>
          <li>El arrendador cede en arrendamiento el vehiculo descrito por el periodo indicado.</li>
          <li>El cliente acepta devolver el vehiculo en las mismas condiciones de entrega.</li>
          <li>El cliente debe reportar inmediatamente cualquier dano, desperfecto o incidente.</li>
          <li>Multas, danos por negligencia y cargos por devolucion tardia son responsabilidad del cliente.</li>
        </ol>

        <div class="signature">
          <h2>Firma digital del cliente</h2>
          <img src="${input.signatureDataUrl}" />
          <p>El cliente declara haber leido y aceptado los terminos del contrato.</p>
        </div>
      </body>
    </html>
  `;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

const signatureCanvasStyle = `
  .m-signature-pad {
    box-shadow: none;
    border: 0;
    margin: 0;
  }
  .m-signature-pad--body {
    border: 0;
  }
  .m-signature-pad--footer {
    display: none;
  }
  body, html {
    width: 100%;
    height: 100%;
  }
`;
