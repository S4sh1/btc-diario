# Diario de operaciones BTC/USDT

Web estática (index.html + operaciones.js) con gráfico 1D en vivo de Binance (Lightweight Charts 4.2.3)
donde se marcan compras y ventas **spot** del usuario. Sin montos: solo porcentajes.

## Cuando el usuario reporta una operación
Frases como "compramos", "vendemos lo comprado", "cerramos", o una captura de la operativa:

1. Agregar un objeto al array `operaciones` en `operaciones.js`:
   `{ tipo: "compra" | "venta", fecha: "<ISO con zona, ej. 2026-12-11T15:30:00-03:00>", precio: <número>, nota: "", captura: "" }`
   - Spot: una `compra` abre posición, una `venta` cierra la abierta. No hay shorts. Si dice "vendemos" sin compra abierta, preguntar.
   - `fecha`: la que diga el usuario o la de la captura; si no dice nada, ahora (zona del usuario: -03:00, confirmar si hay duda).
   - `precio`: el de la captura si lo hay; si no, el precio actual:
     `curl -s "https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT"`
   - Si manda una captura, guardarla en `capturas/AAAA-MM-DD-compra.png` (o venta) y poner esa ruta en `captura`.
2. Al cerrar una venta, decirle el % de la operación (precio venta / precio compra − 1).
3. Commit y push a `main` para actualizar la web pública (GitHub Pages, ~1 min en reflejarse):
   repo https://github.com/S4sh1/btc-diario → https://s4sh1.github.io/btc-diario/
   gh está en `C:\Program Files\GitHub CLI\gh.exe` (puede no estar en el PATH de la sesión).
4. Ofrecer el texto para redes sociales (solo porcentajes y fechas, nunca montos).

## No tocar
- `inicio` en operaciones.js (fecha de arranque del seguimiento) salvo que el usuario lo pida.
- Las páginas de claude.ai (artifacts) no sirven para esto: bloquean la conexión a Binance.
