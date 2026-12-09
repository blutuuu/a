/* Blutu — Punto de Entrada Principal de Arquitectura Modular */
import "./storefront.js";
import("./firebase-sync.js").catch((err) => {
  console.error("Error cargando sincronización Firebase:", err);
});
