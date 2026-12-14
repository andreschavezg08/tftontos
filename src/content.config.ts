// Aquí definimos las "colecciones" de contenido. Una colección es una carpeta de archivos
// Markdown que comparten el mismo formato. Astro revisa que cada archivo cumpla el esquema
// y si falta algo te avisa al correr `npm run dev` o `npm run build`.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const comps = defineCollection({
  // Lee todos los .md de src/content/comps, menos los que empiezan con "_" (como la plantilla).
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/comps' }),
  schema: z.object({
    nombre: z.string(),
    tier: z.enum(['S', 'A', 'B', 'C']),
    estilo: z.string(), // Fast 8, Reroll, Lose streak...
    // Tendencia en el parche actual (opcional): aparece como etiqueta en la tier list.
    estado: z.enum(['subiendo', 'bajando', 'nueva']).optional(),
    set: z.string(), // ej. "TFTSet19"
    codigo: z.string().optional(), // código del planificador de equipos del juego
    campeones: z.array(
      z.object({
        nombre: z.string(),
        coste: z.number().int().min(1).max(5).optional(),
        carry: z.boolean().default(false),
        items: z.array(z.string()).default([]),
        // Lugar en el tablero: [fila, columna]. Fila 1 = primera línea (frente), 4 = última.
        // Columna 1 a 7, de izquierda a derecha. Si no la pones, el campeón queda en la banca.
        // Nivel en el que se agrega este campeón. Si es mayor a 8 sale en "Después de nivel 8"
        // en lugar del tablero principal. Si no lo pones, es parte de la comp base.
        nivel: z.number().int().min(9).max(10).optional(),
        posicion: z.tuple([z.number().int().min(1).max(4), z.number().int().min(1).max(7)]).optional(),
      }),
    ),
    aumentos: z.array(z.string()).default([]),
    orden: z.number().default(0), // para ordenar dentro del mismo tier (menor = primero)
    actualizado: z.coerce.date(),
  }),
});

export const collections = { comps };
