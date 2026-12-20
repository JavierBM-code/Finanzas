# Mis finanzas

App personal de ingresos, gastos, presupuestos, ahorros, deudas, tarjetas con estados de cuenta automáticos,
calendario de pagos con recordatorios, reportes y asistente de registro diario. Funciona como app instalable (PWA).
Los datos se guardan solo en el navegador del dispositivo.

Archivos: index.html, manifest.json, sw.js, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png

Mis tarjetas: cada tarjeta se registra una sola vez (línea, cierre y regla de pago); el crédito utilizado y disponible se calcula solo.
Cada compra se asigna al ciclo según el día de cierre de la tarjeta y el vencimiento se calcula con su
regla de pago (día fijo posterior al cierre o días de plazo). La fecha del banco puede confirmarse a mano.

Avisos: sin servicio externo, los recordatorios salen al abrir la app o en revisiones en segundo plano que decide
Chrome. Con el servicio de avisos (carpeta aparte "servidor-avisos") el recordatorio diario puede llegar con la app cerrada.
