# Plan De Desarrollo Frontend Mobile - Rent a Car Cliente

Este documento define la propuesta tecnica para implementar el frontend mobile del cliente en React Native, considerando el flujo de reserva definido en `DISENO_FRONTEND_CLIENTE_MOBILE.md`.

## Objetivo

Construir una aplicacion mobile para cliente final de Rent a Car, enfocada en:

- Explorar vehiculos sin iniciar sesion.
- Buscar disponibilidad por puntos y fechas.
- Comparar vehiculos.
- Reservar solo despues de autenticarse.
- Validar perfil y documentos.
- Pagar.
- Firmar contrato digital.
- Consultar reservas.

## Stack Recomendado

Stack principal:

```text
Expo
React Native
TypeScript
React Navigation
NativeWind
React Native Reusables
Apollo Client
GraphQL
Zustand
React Hook Form
Zod
```

## Por Que Este Stack

### Expo

Recomendado para acelerar desarrollo mobile, pruebas, builds y despliegue.

Ventajas:

- Configuracion inicial mas simple.
- Buen soporte para Android e iOS.
- Facil integracion con librerias comunes.
- Ideal para prototipos avanzados y demos academicas/profesionales.

### React Native + TypeScript

React Native permite construir la app mobile y TypeScript ayuda a mantener contratos claros.

Ventajas:

- Menos errores en componentes, props y datos.
- Mejor autocompletado.
- Escalabilidad para pantallas y features.

### React Navigation

Libreria recomendada para navegacion mobile.

Se usara para:

- Stack publico.
- Tabs inferiores.
- Stack de checkout.
- Navegacion protegida despues del login.

### NativeWind

Permite usar un estilo similar a Tailwind CSS en React Native.

Ventajas:

- Rapido para construir UI.
- Facil de mantener.
- Compatible con un sistema visual basado en clases.

### React Native Reusables

Es la opcion mas parecida a `shadcn/ui` para React Native cuando se usa con NativeWind.

Se recomienda usarlo como base para:

- Button.
- Card.
- Input.
- Badge.
- Separator.
- Dialog o Sheet, si aplica.

No se recomienda depender completamente del kit. La app debe tener identidad propia.

### Apollo Client

El backend de alquiler usa GraphQL, por eso Apollo Client es la mejor opcion para consumir datos remotos.

Se usara para:

- Consultar puntos de entrega.
- Consultar categorias.
- Consultar vehiculos disponibles.
- Consultar detalle de vehiculo.
- Preparar checkout de reserva.
- Confirmar reserva por pago.
- Registrar contrato firmado.
- Consultar reservas del cliente.

Apollo maneja:

- `loading`
- `error`
- `data`
- cache
- queries
- mutations

### Zustand

Se recomienda para estado local simple.

Se usara para:

- Usuario autenticado.
- Busqueda actual.
- Vehiculo seleccionado.
- Draft de reserva.
- Estado temporal del checkout.

Apollo debe manejar datos del backend. Zustand debe manejar estado local de UI y flujo.

### React Hook Form + Zod

Recomendado para formularios y validaciones.

Se usara para:

- Busqueda por puntos y fechas.
- Login.
- Registro.
- Perfil del cliente.
- Carga documental.
- Pago, si se simula o se integra luego.

## Librerias Complementarias Recomendadas

```text
@react-navigation/native
@react-navigation/native-stack
@react-navigation/bottom-tabs
@apollo/client
graphql
zustand
react-hook-form
zod
@hookform/resolvers
nativewind
react-native-reanimated
react-native-safe-area-context
react-native-screens
react-native-gesture-handler
@gorhom/bottom-sheet
expo-image
expo-linear-gradient
```

Para fecha/hora:

```text
@react-native-community/datetimepicker
```

Para firma digital:

```text
react-native-signature-canvas
```

Nota: validar compatibilidad con Expo antes de instalar librerias nativas.

## Estrategia De Componentes

No conviene hacer todo desde cero, pero tampoco conviene usar un UI kit cerrado.

Recomendacion:

```text
Usar NativeWind + React Native Reusables como base.
Crear componentes propios para el negocio.
```

Componentes base:

- `Button`
- `Card`
- `Input`
- `Chip`
- `Badge`
- `Screen`
- `BottomSheet`
- `EmptyState`
- `LoadingState`
- `ErrorState`

Componentes del negocio:

- `VehicleCard`
- `CategoryChips`
- `VehicleFiltersSheet`
- `VehicleSortSheet`
- `ReservationSummaryCard`
- `CheckoutStepIndicator`
- `DocumentUploadCard`
- `ReservationCard`

## Organizacion Recomendada

Estructura por features:

```text
src/
  app/
    AppNavigator.tsx
    RootNavigator.tsx
    navigation.types.ts

  features/
    onboarding/
      screens/
        WelcomeScreen.tsx

    search/
      screens/
        SearchReservationScreen.tsx
      components/
        LocationSelector.tsx
        DateTimeSelector.tsx

    vehicles/
      screens/
        VehicleListScreen.tsx
        VehicleDetailScreen.tsx
      components/
        VehicleCard.tsx
        CategoryChips.tsx
        VehicleFiltersSheet.tsx
        VehicleSortSheet.tsx

    auth/
      screens/
        LoginRequiredScreen.tsx
        LoginScreen.tsx
        RegisterScreen.tsx

    checkout/
      screens/
        CheckoutSummaryScreen.tsx
        CustomerValidationScreen.tsx
        PaymentScreen.tsx
        ContractSignatureScreen.tsx
        ReservationSuccessScreen.tsx
      components/
        CheckoutStepIndicator.tsx
        ReservationSummaryCard.tsx
        DocumentUploadCard.tsx

    reservations/
      screens/
        MyReservationsScreen.tsx
        ReservationDetailScreen.tsx
      components/
        ReservationCard.tsx

    profile/
      screens/
        ProfileScreen.tsx

  shared/
    components/
      Button.tsx
      Card.tsx
      Chip.tsx
      Input.tsx
      Badge.tsx
      BottomSheet.tsx
      EmptyState.tsx
      ErrorState.tsx
      LoadingState.tsx
      Screen.tsx

    theme/
      colors.ts
      spacing.ts
      typography.ts
      radius.ts
      shadows.ts

    utils/
      formatCurrency.ts
      formatDate.ts
      calculateRentalDays.ts

  services/
    graphql/
      client.ts
      queries/
        vehicles.queries.ts
        reservations.queries.ts
        catalogs.queries.ts
      mutations/
        reservations.mutations.ts

  store/
    auth.store.ts
    reservationDraft.store.ts

  types/
    vehicle.ts
    reservation.ts
    checkout.ts
    user.ts
    navigation.ts
```

## Navegacion Propuesta

```text
RootNavigator
  PublicStack
    Welcome
    SearchReservation
    VehicleList
    VehicleDetail
    LoginRequired
    Login
    Register

  AppTabs
    InicioStack
      SearchReservation
      VehicleList
      VehicleDetail

    ReservationsStack
      MyReservations
      ReservationDetail

    ProfileStack
      Profile

  CheckoutStack
    CheckoutSummary
    CustomerValidation
    Payment
    ContractSignature
    ReservationSuccess
```

Regla principal:

```text
El usuario puede explorar sin login.
El login se exige solo al tocar Reservar o Continuar reserva.
```

## Estado Local Recomendado

### Auth Store

Responsabilidad:

- Saber si el usuario esta autenticado.
- Guardar datos basicos del usuario.
- Cerrar sesion.

Estado sugerido:

```text
isAuthenticated
user
token
```

### Reservation Draft Store

Responsabilidad:

- Guardar la busqueda actual.
- Guardar vehiculo seleccionado.
- Guardar datos temporales del checkout.

Estado sugerido:

```text
pickupPointId
returnPointId
startDate
endDate
selectedVehicle
rentalDays
estimatedAmount
checkoutStatus
```

## Integracion Con Backend GraphQL

Operaciones esperadas del backend:

Queries:

- `puntosEntrega`
- `categoriasVehiculo`
- `vehiculosDisponibles`
- `vehiculo`
- `reservasPorCliente`
- `reserva`

Mutations:

- `prepararCheckoutReserva`
- `confirmarReservaPorPago`
- `registrarContratoFirmado`

Nota importante:

La UI recomienda mostrar pasajeros, maletas, transmision y combustible. Si el backend todavia no expone esos campos en `Vehiculo`, deben agregarse luego al contrato GraphQL o manejarse temporalmente con datos mock.

## Plan De Desarrollo Por Fases

### Fase 1: Preparacion Del Proyecto

Objetivo:

Dejar el proyecto listo para desarrollo ordenado.

Tareas:

- Confirmar uso de Expo + React Native + TypeScript.
- Instalar dependencias base.
- Configurar NativeWind.
- Configurar estructura de carpetas.
- Crear tema visual base.
- Configurar alias de imports si aplica.

Resultado:

- Proyecto inicial organizado.
- Base tecnica lista.

### Fase 2: Sistema De Diseno

Objetivo:

Crear los componentes visuales reutilizables.

Tareas:

- Crear `colors.ts`.
- Crear `spacing.ts`.
- Crear `typography.ts`.
- Crear `radius.ts`.
- Crear `shadows.ts`.
- Crear componentes base: `Screen`, `Button`, `Card`, `Input`, `Chip`, `Badge`.
- Crear estados base: `LoadingState`, `ErrorState`, `EmptyState`.

Resultado:

- UI consistente para todas las pantallas.

### Fase 3: Navegacion

Objetivo:

Definir el flujo principal de la app.

Tareas:

- Configurar React Navigation.
- Crear stack publico.
- Crear tabs inferiores.
- Crear stack de checkout.
- Crear navegacion hacia login cuando el usuario quiera reservar.

Resultado:

- App navegable con pantallas vacias o placeholders.

### Fase 4: Flujo Publico Sin Login

Objetivo:

Permitir que el usuario explore sin autenticarse.

Pantallas:

- `WelcomeScreen`
- `SearchReservationScreen`
- `VehicleListScreen`
- `VehicleDetailScreen`

Tareas:

- Implementar portada.
- Implementar busqueda con puntos y fechas.
- Implementar lista de vehiculos con datos mock.
- Implementar detalle de vehiculo.
- Guardar busqueda y vehiculo seleccionado en `reservationDraft.store`.

Resultado:

- Flujo publico completo.

### Fase 5: Filtros Y Ordenamiento

Objetivo:

Permitir comparar vehiculos correctamente.

Tareas:

- Crear chips de categorias.
- Crear bottom sheet de filtros.
- Crear bottom sheet de ordenamiento.
- Filtrar por categoria.
- Filtrar por precio, marca, modelo, ano, transmision, pasajeros y maletas.
- Ordenar por precio.
- Ordenar por categoria.

Resultado:

- Lista de vehiculos usable y cercana a una app real.

### Fase 6: Auth Gate

Objetivo:

Pedir login solo cuando el usuario decida reservar.

Pantallas:

- `LoginRequiredScreen`
- `LoginScreen`
- `RegisterScreen`

Tareas:

- Crear pantalla `Inicia sesion para continuar`.
- Crear login.
- Crear registro.
- Simular autenticacion inicialmente.
- Redirigir al checkout despues de autenticarse.

Resultado:

- Flujo de autenticacion sin friccion inicial.

### Fase 7: Checkout De Reserva

Objetivo:

Construir el flujo transaccional principal.

Pantallas:

- `CheckoutSummaryScreen`
- `CustomerValidationScreen`
- `PaymentScreen`
- `ContractSignatureScreen`
- `ReservationSuccessScreen`

Tareas:

- Crear step indicator.
- Crear card resumen de reserva.
- Calcular dias de alquiler.
- Mostrar monto base.
- Mantener estado del checkout.

Resultado:

- Checkout mobile completo con datos mock.

### Fase 8: Validacion Documental

Objetivo:

Representar los bloqueos reales antes del pago.

Estados:

- Perfil completo.
- Perfil incompleto.
- Documentos pendientes.
- Documentos rechazados.
- Licencia vencida.
- Carga documental requerida.

Tareas:

- Crear componentes de alerta.
- Crear `DocumentUploadCard`.
- Crear pantalla de carga documental.
- Mostrar acciones claras para cada bloqueo.

Resultado:

- UX lista para reglas reales del backend.

### Fase 9: Pago Y Firma

Objetivo:

Completar el proceso de reserva.

Tareas:

- Crear pantalla de pago.
- Mostrar pago seguro.
- Simular pago confirmado.
- Crear vista de contrato digital.
- Crear checkbox de aceptacion.
- Crear area de firma digital.
- Mostrar contrato firmado.

Resultado:

- Flujo de reserva cerrado visualmente.

### Fase 10: Mis Reservas

Objetivo:

Permitir al cliente consultar reservas.

Pantallas:

- `MyReservationsScreen`
- `ReservationDetailScreen`

Tareas:

- Crear listado de reservas.
- Crear detalle de reserva.
- Mostrar estados de reserva.
- Mostrar empty state.

Resultado:

- Cliente puede revisar sus reservas.

### Fase 11: Integracion GraphQL

Objetivo:

Conectar pantallas al backend real.

Tareas:

- Configurar Apollo Client.
- Crear queries.
- Crear mutations.
- Reemplazar datos mock por datos reales.
- Manejar loading/error/empty.
- Revisar compatibilidad de campos del backend con la UI.

Resultado:

- App conectada al microservicio.

### Fase 12: QA Y Pulido

Objetivo:

Preparar la app para demo o entrega.

Tareas:

- Revisar errores visuales.
- Probar en Android.
- Probar flujo completo.
- Revisar validaciones.
- Revisar accesibilidad basica.
- Ajustar textos y espaciados.
- Revisar estados sin datos y errores.

Resultado:

- App lista para presentacion.

## Orden Recomendado De Ejecucion

```text
1. Base visual
2. Navegacion
3. Portada y busqueda
4. Lista y detalle de vehiculos
5. Filtros y ordenamiento
6. Login y registro
7. Checkout
8. Validacion documental
9. Pago y firma
10. Mis reservas
11. Integracion backend
12. QA visual y funcional
```

## Recomendacion Senior

Primero construir todo el flujo con datos mock.

Motivo:

- Permite validar rapidamente la UX.
- Evita bloquear el frontend por detalles del backend.
- Ayuda a detectar campos faltantes antes de integrar GraphQL.
- Facilita presentar una demo funcional mas temprano.

Despues de aprobar el flujo visual, conectar Apollo Client con GraphQL.

## Riesgos A Considerar

- El backend actual puede no tener todos los campos visuales necesarios para la tarjeta del vehiculo.
- La firma digital puede requerir una libreria compatible con Expo.
- El pago puede ser simulado si no existe todavia integracion real.
- La autenticacion puede depender del microservicio de usuarios y seguridad.

## Campos Que Conviene Confirmar En Vehiculo

Para una buena UX de Rent a Car, el vehiculo deberia exponer:

- Marca.
- Modelo.
- Ano.
- Color.
- Imagen.
- Precio por dia.
- Categoria.
- Estado.
- Capacidad de pasajeros.
- Capacidad de maletas.
- Transmision.
- Combustible.

Si algunos campos no existen aun, pueden usarse mocks temporalmente, pero deben agregarse luego al contrato del backend.
