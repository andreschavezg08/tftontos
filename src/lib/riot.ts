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

// Guardamos la promesa para que, si varias páginas lo piden, solo se descargue una vez.
let cache: Promise<Map<string, CampeonRiot>> | undefined;

export function campeonesRiot(): Promise<Map<string, CampeonRiot>> {
  cache ??= descargar();
  return cache;
}

async function descargar(): Promise<Map<string, CampeonRiot>> {
  const mapa = new Map<string, CampeonRiot>();
  try {
    const versiones: string[] = await (await fetch(`${DD}/api/versions.json`)).json();
    const v = versiones[0];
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
