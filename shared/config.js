// ⚠️ ÚNICO ARCHIVO QUE NECESITAS EDITAR PARA EMPEZAR
export const SUPABASE_URL = "https://sfwlrpwamioiazmqfpmp.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_cuEqC1dZ27unkGPivAcV3A_a73_avUF";



// Video para pantalla de publicidad (alta definición)
export const VIDEO_URL_PUBLICIDAD =
  "https://sfwlrpwamioiazmqfpmp.supabase.co/storage/v1/object/public/media-parada/exte.mp4";

export const LISTA_VIDEOS_PUBLICIDAD = [
  VIDEO_URL_PUBLICIDAD,
];

// Video para el panel de la parada (optimizado, liviano y fluido para el Smart TV)
export const VIDEO_URL_PANEL =
  "https://sfwlrpwamioiazmqfpmp.supabase.co/storage/v1/object/public/media-parada/exte_panel.mp4";

// Audio de fondo para el panel de la parada (rotan cada 5 minutos)
export const AUDIO_URL_FONDO =
  "https://sfwlrpwamioiazmqfpmp.supabase.co/storage/v1/object/public/media-parada/fondo.mp3?v=2";
export const AUDIO_URL_FONDO_2 =
  "https://sfwlrpwamioiazmqfpmp.supabase.co/storage/v1/object/public/media-parada/fondo_2.mp3";

export const LISTA_AUDIOS_FONDO = [
  AUDIO_URL_FONDO,
  AUDIO_URL_FONDO_2,
];

// Música de ambiente que suena en los espacios de 5 minutos entre avisos
export const AUDIO_URL_AMBIENTE =
  "https://sfwlrpwamioiazmqfpmp.supabase.co/storage/v1/object/public/media-parada/Gaitasmix.mp3";

// Compatibilidad general
export const VIDEO_URL = VIDEO_URL_PUBLICIDAD;

// Punto de referencia para el cálculo de sincronización.
// No hace falta tocar esto: es el epoch de Unix (1 enero 1970),
// funciona como "hora cero" común para que ambas pantallas
// calculen la misma posición del video sin hablarse entre sí.
export const T0 = 0;

// Descarga el archivo completo una sola vez (status 200) y lo guarda en caché
// local para evitar descargas repetidas (206 Partial Content) desde Supabase.
const blobUrlMemory = new Map();

export async function mediaLocal(url) {
  if (!url) return url;
  if (blobUrlMemory.has(url)) return blobUrlMemory.get(url);
  try {
    if (!("caches" in window)) return url;
    const cache = await caches.open("parada-tv-media-v1");
    let res = await cache.match(url);
    if (!res) {
      res = await fetch(url, { mode: "cors" });
      if (!res.ok) return url;
      await cache.put(url, res.clone());
    }
    const blobUrl = URL.createObjectURL(await res.blob());
    blobUrlMemory.set(url, blobUrl);
    return blobUrl;
  } catch (e) {
    console.warn("No se pudo cachear localmente, usando URL directa:", url, e);
    return url;
  }
}
