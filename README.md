# Mis finanzas

App personal de ingresos, gastos, presupuestos, ahorros, deudas, tarjetas con estados de cuenta automáticos,
calendario de pagos con recordatorios, reportes y asistente de registro diario. Funciona como app instalable (PWA).
Los datos se guardan solo en el navegador del dispositivo.

Archivos: index.html, manifest.json, sw.js, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png

Mis tarjetas (más › Mis tarjetas): botón "Agregar tarjeta" (nombre, entidad, tipo, día de cierre, día de pago, línea total, moneda).
Nunca se piden número completo, CVV ni claves. Cada tarjeta se muestra como tarjeta visual (línea, utilizado, disponible, próximo cierre,
próximo pago, deuda del periodo y barra de uso). Al tocarla se abre su panel con cuatro pestañas: Ciclo (periodo actual, cierre, pago,
compras, cuotas, pagos y saldo pendiente), Cuotas (cronograma por compra), Historial (con filtros por fecha, tipo y estado) y Opciones.
La pestaña "Resumen" muestra deuda total, crédito utilizado/disponible, próximos pagos, cuotas pendientes, intereses y gastos por tarjeta y categoría.
Cada compra se asigna al ciclo según el cierre; una compra posterior al cierre pasa al siguiente periodo. Los meses cortos se ajustan al último día.

Registrar movimiento: Compra (una cuota, cuotas sin intereses o cuotas con intereses), Pago de tarjeta y Devolución/ajuste.
- Sin intereses: el importe se reparte y se corrige el centavo en la última cuota (100 en 3 = 33.33 + 33.33 + 33.34).
- Con intereses: se ingresa tasa y tipo (TEM, TEA o mensual simple); TEM/TEA calculan cuota fija (sistema francés). Si el banco informa su
  cuota o su total, esas cifras mandan sobre la tasa. Se muestran capital, intereses, cuota, total y costo adicional.
- Pago: reduce deuda y libera crédito sin crear un gasto nuevo. Admite pagos parciales y totales; con fecha futura queda programado y se aplica al llegar el día.
- Devolución/ajuste: reduce la deuda sin mover ninguna cuenta.
El monto de la compra cuenta como gasto una sola vez; los intereses no. Una compra con cuotas ya pagadas no se puede borrar ni cambiar de importe
(solo descripción y categoría); para corregirla se registra una devolución o ajuste.

Cuentas (más › Cuentas): cuentas con saldo inicial (banco o efectivo). Los ingresos y gastos con cuenta, y los pagos de tarjeta, mueven su saldo;
las compras con tarjeta no lo mueven hasta que se pagan.

Datos: la versión de datos es 3. Al abrir por primera vez con datos antiguos se guarda una copia automática (clave finanzas-prev-v2 del navegador),
las cuotas antiguas (q/ti) se convierten a cronograma con el mismo total y las tarjetas reciben moneda PEN. Por ahora solo soles; el campo de moneda ya existe.


Calendario: además de los vencimientos, se marca con ◆ la fecha de cierre de cada tarjeta activa. Con los recordatorios
activados y las opciones "1 día antes" / "El mismo día", también se avisa del cierre.

Respaldo: "Exportar copia" guarda todo. "Importar copia" valida los datos, no duplica movimientos ni pagos, conserva las
fechas de pago confirmadas por el banco y, en un dispositivo vacío, restaura también la configuración de avisos.

Pruebas: tests/verificar-tarjetas.js (requiere `npm i jsdom`; ejecutar con `TZ=America/Lima node tests/verificar-tarjetas.js`).

Avisos: sin servicio externo, los recordatorios salen al abrir la app o en revisiones en segundo plano que decide
Chrome. Con el servicio de avisos (carpeta aparte "servidor-avisos") el recordatorio diario puede llegar con la app cerrada.
