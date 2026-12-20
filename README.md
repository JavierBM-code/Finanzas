# Mis finanzas

App personal de ingresos, gastos, presupuestos, ahorros, deudas, tarjetas con estados de cuenta automáticos,
calendario de pagos con recordatorios, reportes y asistente de registro diario. Funciona como app instalable (PWA).
Los datos se guardan solo en el navegador del dispositivo.

Archivos: index.html, manifest.json, sw.js, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png

Mis tarjetas: cada tarjeta se registra una sola vez (línea, cierre y regla de pago); el crédito utilizado y disponible se calcula solo.
Cada compra se asigna al ciclo según el día de cierre de la tarjeta y el vencimiento se calcula con su
regla de pago (día fijo posterior al cierre o días de plazo). La fecha del banco puede confirmarse a mano.

Cuotas e intereses: al registrar una compra con tarjeta puedes indicar el número de cuotas y los intereses totales (opcional).
El monto de la compra cuenta como gasto; los intereses no. El crédito utilizado incluye compra + intereses. Cada cuota se
factura en un estado de cuenta distinto (la primera en el ciclo de la compra, las demás en los siguientes); las futuras
aparecen como "Cuotas por facturar" y en el calendario del mes en que vencen.

Calendario: además de los vencimientos, se marca con ◆ la fecha de cierre de cada tarjeta activa. Con los recordatorios
activados y las opciones "1 día antes" / "El mismo día", también se avisa del cierre.

Respaldo: "Exportar copia" guarda todo. "Importar copia" valida los datos, no duplica movimientos ni pagos, conserva las
fechas de pago confirmadas por el banco y, en un dispositivo vacío, restaura también la configuración de avisos.

Pruebas: tests/verificar-tarjetas.js (requiere `npm i jsdom`; ejecutar con `TZ=America/Lima node tests/verificar-tarjetas.js`).

Avisos: sin servicio externo, los recordatorios salen al abrir la app o en revisiones en segundo plano que decide
Chrome. Con el servicio de avisos (carpeta aparte "servidor-avisos") el recordatorio diario puede llegar con la app cerrada.
