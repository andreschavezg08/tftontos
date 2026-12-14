// Datos oficiales de Riot (Data Dragon). Se descargan una sola vez al construir el sitio,
// así no tenemos que guardar imágenes en el repo y siempre usamos la versión más nueva.
// Docs: https://developer.riotgames.com/docs/lol#data-dragon

const DD = 'https://ddragon.leagueoflegends.com';
const IDIOMA = 'es_MX';

export interface CampeonRiot {
  nombre: string;
  coste: number;
  imagen: string; // URL completa de la imagen
}

export interface ItemRiot {
  nombre: string;
  imagen: string;
}

// Convierte "Filo del Infinito" o "DA_InfinityEdge" en "filodelinfinito" / "infinityedge":
// sin acentos, sin espacios, sin mayúsculas. Así no importa cómo lo escribas en el Markdown.
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^(DA|TFT\d*)_/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

let cacheItems: Promise<Map<string, ItemRiot>> | undefined;

// Items: se pueden buscar por su nombre en español ("Filo del Infinito")
// o por su id en inglés ("InfinityEdge").
export function itemsRiot(): Promise<Map<string, ItemRiot>> {
  cacheItems ??= (async () => {
    const mapa = new Map<string, ItemRiot>();
    try {
      const v = await version();
      const json = await (await fetch(`${DD}/cdn/${v}/data/${IDIOMA}/tft-item.json`)).json();
      for (const it of Object.values<any>(json.data)) {
        const item = { nombre: it.name, imagen: `${DD}/cdn/${v}/img/tft-item/${it.image.full}` };
        mapa.set(normalizar(it.name), item);
        mapa.set(normalizar(it.id), item);
      }
    } catch (e) {
      console.warn('[riot] No se pudieron descargar los items:', (e as Error).message);
    }
    return mapa;
  })();
  return cacheItems;
}

let cacheVersion: Promise<string> | undefined;
function version(): Promise<string> {
  cacheVersion ??= fetch(`${DD}/api/versions.json`).then((r) => r.json()).then((v: string[]) => v[0]);
  return cacheVersion;
}

// Guardamos la promesa para que, si varias páginas lo piden, solo se descargue una vez.
let cache: Promise<Map<string, CampeonRiot>> | undefined;

export function campeonesRiot(): Promise<Map<string, CampeonRiot>> {
  cache ??= descargar();
  return cache;
}

async function descargar(): Promise<Map<string, CampeonRiot>> {
  const mapa = new Map<string, CampeonRiot>();
  try {
    const v = await version();
    const json = await (await fetch(`${DD}/cdn/${v}/data/${IDIOMA}/tft-champion.json`)).json();
    for (const c of Object.values<any>(json.data)) {
      // Usamos el nombre en minúsculas como llave, para que "ashe" y "Ashe" funcionen igual.
      mapa.set(c.name.toLowerCase(), {
        nombre: c.name,
        coste: c.tier,
        imagen: `${DD}/cdn/${v}/img/tft-champion/${c.image.full}`,
      });
    }
  } catch (e) {
    // Si no hay internet al construir, el sitio sigue funcionando, solo que sin imágenes.
    console.warn('[riot] No se pudieron descargar los datos de Data Dragon:', (e as Error).message);
  }
  return mapa;
}
