# Diario de operaciones BTC/USDT

Web estática (index.html + operaciones.js) con gráfico 1D en vivo de Binance (Lightweight Charts 4.2.3)
donde se marcan compras y ventas **spot** del usuario. Sin montos: solo porcentajes.

## Cuando el usuario reporta una operación
Frases como "compramos", "vendemos lo comprado", "cerramos", o una captura de la operativa:

1. Agregar un objeto al array `operaciones` en `operaciones.js`:
   `{ tipo: "compra" | "venta", fecha: "<ISO con zona, ej. 2026-12-11T15:30:00-03:00>", precio: <número>, nota: "", captura: "" }`
   - Spot: una `compra` abre posición, una `venta` cierra la abierta. No hay shorts. Si dice "vendemos" sin compra abierta, preguntar.
   - `fecha`: el momento en que SE EJECUTÓ la operación, no el momento en que el usuario la reporta
     (ej. compró a las 10:00 y escribe a las 14:00 → va 10:00). Sacarla de la captura o de lo que diga;
     si no hay ninguna de las dos, preguntar. Zona del usuario: -03:00 (confirmar si hay duda).
     La web muestra la hora tal cual está escrita, con su zona.
   - `precio`: el de ejecución que figura en la captura o el que diga el usuario. Se muestra en la web
     (es el comprobante). Solo si no hay dato, usar el precio actual y avisarle:
     `curl -s "https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT"`
   - Captura: las imágenes que manda en el chat llegan con una ruta de archivo temporal (source: ...).
     Copiarla a `capturas/AAAA-MM-DD-HHMM-compra.png` (o -venta, con su extensión real) y poner esa
     ruta relativa en `captura`. Si la captura muestra montos o datos de cuenta que el usuario no quiera
     publicar, avisarle antes de subirla: el repo y la web son públicos.
   - Leer de la captura precio, fecha y hora, y confirmarle al usuario lo que se entendió antes de publicar.
   - Publicaciones en redes (X u otras) sobre esa operación: agregarlas a `publicaciones` de la
     compra o venta correspondiente: `{ red: "X", url: "https://x.com/.../status/ID", captura: "capturas/AAAA-MM-DD-HHMM-x.png" }`.
     Pueden llegar después que la operación: buscar la operación y sumarle la publicación.
     En X la web calcula la fecha de publicación desde el ID del enlace (no hace falta `fecha`);
     para otras redes agregar `fecha` con la hora de publicación. Solo URLs https.
     Sirven como prueba pública: nunca editar ni borrar operaciones ya publicadas salvo que el usuario
     lo pida explícitamente (y entonces dejar constancia en `nota`).
2. Al cerrar una venta, decirle el % de la operación (precio venta / precio compra − 1).
3. Commit y push a `main` para actualizar la web pública (GitHub Pages, ~1 min en reflejarse):
   repo https://github.com/S4sh1/btc-diario → https://s4sh1.github.io/btc-diario/
   gh está en `C:\Program Files\GitHub CLI\gh.exe` (puede no estar en el PATH de la sesión).
4. Ofrecer el texto para redes sociales (solo porcentajes y fechas, nunca montos).

## No tocar
- `inicio` en operaciones.js (fecha de arranque del seguimiento) salvo que el usuario lo pida.
- Las páginas de claude.ai (artifacts) no sirven para esto: bloquean la conexión a Binance.
