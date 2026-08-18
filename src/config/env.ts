import { z } from 'zod'

/**
 * Valida las variables de entorno al arrancar la aplicacion.
 *
 * El objetivo es que una variable faltante o mal escrita rompa aqui, con un
 * mensaje claro, y no tres pantallas mas adelante en produccion.
 *
 * Solo las variables con prefijo NEXT_PUBLIC_ llegan al navegador. Nunca pongas
 * un secreto con ese prefijo.
 */
const esquema = z.object({
  NEXT_PUBLIC_API_URL: z.string().min(1, 'NEXT_PUBLIC_API_URL no puede estar vacia'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
})

// Se listan una por una a proposito: Next reemplaza las NEXT_PUBLIC_* en tiempo
// de build por su valor literal, y eso solo funciona con acceso estatico.
// Un `process.env` completo llegaria vacio al cliente.
const resultado = esquema.safeParse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000',
  NODE_ENV: process.env.NODE_ENV,
})

if (!resultado.success) {
  const detalle = resultado.error.issues
    .map((issue) => `  - ${issue.path.join('.') || '(raiz)'}: ${issue.message}`)
    .join('\n')
  throw new Error(
    `Variables de entorno invalidas:\n${detalle}\n\nRevisa tu .env (ver .env.example).`
  )
}

export const env = resultado.data
