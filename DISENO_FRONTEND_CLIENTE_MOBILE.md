# Diseno Frontend Mobile - Cliente Rent a Car

Este documento describe las instrucciones de diseno para generar en Figma Make AI la experiencia mobile del cliente final de la aplicacion Rent a Car.

## Alcance

Disenar unicamente la experiencia del cliente.

No incluir:

- Panel administrativo.
- Gestion de flota.
- Reportes internos.
- Pantallas para empleados.
- Procesos operativos de entrega o devolucion realizados por personal interno.

La app debe permitir que el cliente pueda:

- Ver una portada inicial.
- Buscar vehiculos por punto de entrega/recogida, punto de devolucion y fechas.
- Ver vehiculos disponibles.
- Filtrar y ordenar vehiculos.
- Ver detalle de vehiculo.
- Iniciar sesion o registrarse solo cuando quiera reservar.
- Completar la reserva.
- Validar perfil y documentos.
- Pagar.
- Firmar contrato digital.
- Ver confirmacion.
- Consultar sus reservas.

## Formato

- Mobile app.
- Tamano base recomendado: 390x844 px.
- Diseno pensado para uso con una mano.
- Priorizar claridad, rapidez y confianza.

## Estilo Visual

La interfaz debe ser moderna, confiable y comercial, inspirada en apps tipo Hertz, Avis, Booking y fintech modernas.

Debe sentirse:

- Profesional.
- Segura.
- Clara.
- Premium pero accesible.
- Facil de usar para usuarios no tecnicos.

## Paleta De Colores

- Primario navy: `#0B1F3A`
- Azul de accion: `#2563EB`
- Verde exito/disponible: `#16A34A`
- Ambar advertencia: `#F59E0B`
- Rojo error: `#DC2626`
- Fondo general: `#F8FAFC`
- Tarjetas: `#FFFFFF`
- Texto principal: `#111827`
- Texto secundario: `#6B7280`
- Bordes: `#E5E7EB`

Uso recomendado:

- Navy para headers, botones principales y elementos de confianza.
- Azul para acciones, links y estados activos.
- Verde para disponibilidad, confirmacion y pagos exitosos.
- Ambar para validaciones pendientes o advertencias.
- Rojo solo para errores importantes, documentos rechazados o licencia vencida.

## Estilo UI

- Tarjetas blancas sobre fondo gris claro.
- Bordes redondeados entre 16px y 20px.
- Sombras suaves.
- Botones grandes y faciles de tocar.
- Iconografia lineal moderna.
- Mucho espacio blanco.
- Jerarquia visual clara.
- Chips horizontales para categorias.
- Bottom sheets para filtros, ordenamiento y seleccion.
- Estados claros: loading, vacio, error, exito y deshabilitado.

## Navegacion

Usar navegacion inferior con 3 tabs:

- Inicio.
- Mis reservas.
- Perfil.

## Regla De Autenticacion

El usuario puede explorar sin iniciar sesion.

Puede acceder sin login a:

- Portada.
- Busqueda de vehiculos.
- Lista de vehiculos disponibles.
- Detalle del vehiculo.

Pedir inicio de sesion o registro recien cuando el usuario toque:

- Reservar.
- Continuar reserva.
- Mis reservas.
- Perfil.

## Flujo Principal

```text
Portada
-> Busqueda de reserva
-> Vehiculos disponibles
-> Detalle del vehiculo
-> Login / Registro si no esta autenticado
-> Checkout
-> Validacion
-> Pago
-> Firma de contrato
-> Confirmacion
-> Mis reservas
```

## 1. Pantalla Portada

La app debe iniciar con una pantalla visual de bienvenida.

Debe incluir:

- Imagen principal grande relacionada con una app Rent a Car, preferiblemente un auto moderno.
- Nombre de la app.
- Frase principal: `Reserva tu auto ideal en minutos`.
- Texto corto: `Busca, compara y reserva desde tu celular`.
- Boton principal grande: `Reservar un auto`.

No debe tener:

- Formularios.
- Filtros.
- Categorias.
- Lista de vehiculos.

Comportamiento:

- Al tocar `Reservar un auto`, navegar a la pantalla de busqueda.

## 2. Pantalla Busqueda De Reserva

Esta pantalla permite ingresar los datos necesarios para buscar vehiculos disponibles.

Debe incluir:

- Selector de punto de entrega o recogida.
- Selector de punto de devolucion.
- Selector de fecha y hora de entrega.
- Selector de fecha y hora de devolucion.
- Opcion tipo switch o checkbox: `Devolver en el mismo punto`.
- Boton principal: `Buscar`.

No mostrar en esta pantalla:

- Vehiculos.
- Filtros.
- Categorias.
- Ordenamiento.

Comportamiento:

- Al tocar `Buscar`, navegar a la pantalla de vehiculos disponibles.

## 3. Pantalla Vehiculos Disponibles

Mostrar una lista de vehiculos disponibles segun la busqueda anterior.

Arriba debe mostrar un resumen compacto con:

- Punto de entrega/recogida.
- Punto de devolucion.
- Fecha y hora de entrega.
- Fecha y hora de devolucion.
- Boton `Editar busqueda`.

Debajo mostrar categorias como chips horizontales:

- Todos.
- Economico.
- Compacto.
- Sedan.
- SUV.
- Camioneta.
- Pickup.
- Minivan.
- Lujo.

Reglas:

- `Todos` debe estar seleccionado por defecto.
- Las categorias sirven como filtros rapidos.
- Los filtros avanzados no deben estar visibles como formulario largo.

Incluir botones:

- `Filtrar`.
- `Ordenar`.

## 4. Ordenamiento

El ordenamiento debe mostrarse como bottom sheet.

Opciones:

- Precio: menor a mayor.
- Precio: mayor a menor.
- Categoria: economico a lujo.
- Categoria: lujo a economico.

Orden recomendado de categorias, de mas accesible a mas premium:

```text
Economico
Compacto
Sedan
SUV
Camioneta
Pickup
Minivan
Lujo
```

## 5. Filtros

El boton `Filtrar` debe abrir un bottom sheet con:

- Categoria.
- Rango de precio por dia.
- Marca.
- Modelo.
- Ano.
- Transmision: Automatico o Manual.
- Capacidad de pasajeros.
- Capacidad de maletas.
- Tipo de combustible.

Filtros visibles recomendados en la lista:

- Categoria.
- Precio.
- Marca.

Los demas deben ir dentro de `Mas filtros` o el bottom sheet de filtros.

## 6. Tarjeta De Vehiculo

Cada tarjeta debe permitir comparar rapidamente sin entrar al detalle.

Debe mostrar:

- Imagen del vehiculo.
- Marca y modelo.
- Ano.
- Categoria.
- Badge `Disponible`.
- Precio por dia.
- Precio total estimado segun los dias seleccionados.
- Capacidad de pasajeros.
- Capacidad de maletas.
- Transmision: Automatico o Manual.
- Combustible, si aplica.
- Boton principal: `Reservar`.

La informacion rapida debe verse con iconos pequenos.

Ejemplo:

```text
5 pasajeros · 2 maletas · Automatico
```

Nota tecnica:

Aunque estos atributos son muy importantes para UX, el backend debe exponer los campos de pasajeros, maletas, transmision y combustible para que el frontend pueda consumirlos realmente.

## 7. Detalle Del Vehiculo

Mostrar:

- Imagen grande del vehiculo.
- Marca, modelo, ano y categoria.
- Precio por dia.
- Precio total estimado.
- Pasajeros.
- Maletas.
- Transmision.
- Combustible.
- Color.
- Punto de entrega/recogida.
- Punto de devolucion.
- Fecha y hora de entrega.
- Fecha y hora de devolucion.
- Beneficios visuales: `Disponible`, `Pago seguro`, `Contrato digital`.
- Boton fijo inferior: `Continuar reserva`.

Comportamiento:

- Si el usuario no inicio sesion, al tocar `Continuar reserva` mostrar pantalla de login/registro.
- Si el usuario ya inicio sesion, continuar al checkout.

## 8. Login / Registro Para Continuar

Mostrar solo cuando el usuario quiera reservar.

Debe incluir:

- Titulo: `Inicia sesion para continuar`.
- Texto: `Crea una cuenta o inicia sesion para completar tu reserva`.
- Boton: `Continuar con correo`.
- Boton: `Continuar con Google`.
- Link: `Ya tengo cuenta`.
- Link: `Crear cuenta`.
- Mensaje de confianza: `Tus datos se usan solo para validar y proteger tu reserva`.

## 9. Checkout De Reserva

Disenar como wizard mobile por pasos cortos:

1. Resumen.
2. Validacion.
3. Pago.
4. Contrato.
5. Confirmacion.

En todas las pantallas del checkout mostrar una card compacta con:

- Vehiculo seleccionado.
- Fechas.
- Dias de alquiler.
- Monto base.
- Estado actual.

## 10. Validacion Del Cliente

La validacion ocurre antes del pago.

### Estado Correcto

Mostrar:

- `Perfil y documentos validados`.
- Boton: `Continuar al pago`.

### Perfil Incompleto

Mostrar:

- Alerta ambar.
- Titulo: `Completa tu perfil para continuar`.
- Lista de campos faltantes.
- Boton: `Completar perfil`.

### Documentos Pendientes

Mostrar:

- Alerta ambar.
- Titulo: `Validacion documental pendiente`.
- Texto: `Estamos revisando tus documentos`.
- Boton: `Ver estado`.

### Documentos Rechazados

Mostrar:

- Alerta roja suave.
- Titulo: `No pudimos validar tus documentos`.
- Boton: `Subir documentos nuevamente`.

### Licencia Vencida

Mostrar:

- Alerta roja suave.
- Titulo: `Tu licencia parece estar vencida`.
- Boton: `Actualizar licencia`.

## 11. Carga Documental

Disenar una pantalla de carga documental con:

- Selfie del rostro.
- Documento anverso.
- Documento reverso.
- Licencia anverso.
- Licencia reverso.

Cada documento debe tener estado:

- Pendiente.
- Cargado.
- Error.

Accion principal:

- Boton `Enviar documentos`.

## 12. Pago

Disenar pantalla con:

- Resumen del vehiculo.
- Dias de alquiler.
- Monto base.
- Metodo de pago.
- Mensaje: `Pago seguro`.
- Boton principal: `Confirmar y pagar`.

Despues del pago mostrar:

- `Pago confirmado`.
- ID de pago o comprobante.
- Boton: `Continuar a firma`.

## 13. Firma De Contrato Digital

El contrato debe verse como una vista HTML legible, no como PDF.

Debe incluir:

- Resumen de reserva.
- Datos del vehiculo.
- Fechas.
- Punto de entrega/recogida.
- Punto de devolucion.
- Monto pagado.
- Condiciones principales.
- Checkbox: `He leido y acepto las condiciones del contrato`.
- Area de firma digital manual.
- Boton principal: `Firmar contrato`.

Despues de firmar:

- Mostrar `Contrato firmado correctamente`.
- Estado: `Reserva lista para entrega`.

## 14. Confirmacion Final

Mostrar pantalla de exito con:

- Mensaje: `Tu reserva esta confirmada`.
- Numero de reserva.
- Vehiculo.
- Fechas.
- Punto de entrega/recogida.
- Punto de devolucion.
- Monto pagado.
- Estado de pago.
- Estado de contrato.
- Proximo paso: `Presentate en el punto de entrega en la fecha indicada`.
- Boton principal: `Ver mis reservas`.
- Boton secundario: `Ver comprobante`.

## 15. Mis Reservas

Listado de reservas del cliente.

Cada reserva debe mostrar:

- Vehiculo.
- Fecha de entrega.
- Fecha de devolucion.
- Estado de reserva.
- Estado de firma.
- Monto.
- Boton: `Ver detalle`.

Estados:

- Pendiente.
- Confirmada.
- Lista para entrega.
- Cancelada.
- Vencida.

## 16. Detalle De Reserva

Mostrar:

- Estado general.
- Vehiculo reservado.
- Punto de entrega/recogida.
- Punto de devolucion.
- Fecha y hora de entrega.
- Fecha y hora de devolucion.
- Monto pagado.
- Estado de pago.
- Estado del contrato.
- Acciones disponibles segun estado.

## 17. Estados Vacios Y Errores

### Sin Vehiculos Disponibles

Mensaje:

```text
No encontramos vehiculos disponibles para estas fechas
```

Acciones:

- Cambiar fechas.
- Cambiar punto de entrega.
- Quitar filtros.

### Sin Reservas

Mensaje:

```text
Aun no tienes reservas
```

Accion:

- Boton `Reservar un auto`.

### Error De Disponibilidad

Mensaje:

```text
Este vehiculo ya no esta disponible para las fechas seleccionadas
```

Accion:

- Boton `Ver otros vehiculos`.

### Error De Pago

Mensaje:

```text
No pudimos confirmar el pago
```

Accion:

- Boton `Intentar nuevamente`.

## Reglas UX

- La portada solo vende la experiencia y lleva a buscar.
- La busqueda solo pide punto de entrega, punto de devolucion y fechas.
- Los filtros aparecen recien en la lista de vehiculos.
- El login aparece recien cuando el usuario decide reservar.
- El usuario siempre debe saber en que paso esta.
- No usar formularios largos.
- Usar pasos cortos.
- Los bloqueos deben explicar el motivo y dar una accion clara.
- La accion principal debe ser evidente.
- Todo debe ser facil de usar en mobile.
- El diseno debe ayudar a comparar vehiculos rapido.
- La reserva debe transmitir seguridad antes del pago y la firma.

## Prompt Resumido Para Figma Make AI

```text
Disena una aplicacion mobile para cliente final de Rent a Car. Solo cliente, sin panel administrativo. La app inicia con una portada visual con imagen de auto y boton "Reservar un auto". Luego navega a una pantalla de busqueda con punto de entrega/recogida, punto de devolucion, fecha/hora de entrega, fecha/hora de devolucion, opcion "Devolver en el mismo punto" y boton "Buscar". Despues muestra vehiculos disponibles con resumen de busqueda, chips de categorias, filtros, ordenamiento y tarjetas de vehiculos.

Usar estilo moderno, confiable y profesional tipo Hertz/Avis/Booking/fintech. Mobile 390x844. Paleta: navy #0B1F3A, azul #2563EB, verde #16A34A, ambar #F59E0B, rojo #DC2626, fondo #F8FAFC, tarjetas blancas, texto #111827.

Categorias: Todos, Economico, Compacto, Sedan, SUV, Camioneta, Pickup, Minivan, Lujo. Ordenamiento: precio menor a mayor, precio mayor a menor, categoria economico a lujo, categoria lujo a economico. Filtros: categoria, precio, marca, modelo, ano, transmision, pasajeros, maletas, combustible.

Cada tarjeta debe mostrar imagen, marca/modelo, ano, categoria, disponible, precio por dia, total estimado, pasajeros, maletas, transmision y boton Reservar. Permitir explorar sin login. Pedir login solo al reservar. Luego checkout por pasos: resumen, validacion, pago, contrato y confirmacion. Incluir estados de perfil incompleto, documentos pendientes, documentos rechazados, licencia vencida, carga documental, pago seguro, firma de contrato digital y reserva confirmada.
```
