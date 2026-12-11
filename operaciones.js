// =====================================================================
//  DIARIO DE OPERACIONES BTC/USDT (spot, sin montos)
//  Este archivo lo actualiza Claude cuando le contás una operación.
//
//  Cada operación:
//    tipo:    "compra" | "venta"   (spot: una compra abre, una venta cierra)
//    fecha:   fecha y hora en que SE EJECUTÓ, con zona horaria,
//             ej. "2026-12-11T10:00:00-03:00"
//    precio:  precio BTC/USDT de ejecución (se muestra como comprobante y
//             calcula el %). Si falta, se usa el cierre de la vela de ese día.
//    nota:    texto opcional
//    captura: ruta opcional a una imagen en /capturas
//    publicaciones: opcional, posts en redes hechos sobre esta operación:
//      [{ red: "X", url: "https://x.com/usuario/status/123...", captura: "capturas/..." }]
//      En X la fecha de publicación se calcula sola desde el ID del enlace.
//      Para otras redes se puede agregar fecha: "2026-12-11T10:05:00-03:00".
// =====================================================================

window.DIARIO = {
  // Día desde el que se cuentan los meses y la comparación contra BTC
  inicio: "2026-12-11",

  // Zona horaria en que se muestran las horas de publicación de X (UTC−3)
  zonaHoraria: -3,

  operaciones: [
    // { tipo: "compra", fecha: "2026-12-11T10:00:00-03:00", precio: 0, nota: "", captura: "",
    //   publicaciones: [{ red: "X", url: "", captura: "" }] },
  ],
};
