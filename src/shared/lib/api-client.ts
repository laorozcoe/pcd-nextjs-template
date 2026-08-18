import { env } from '@/config/env'

/** Error de la API con el status y el cuerpo de la respuesta ya parseado. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly body: unknown,
    message?: string
  ) {
    super(message ?? `La API respondio ${status}`)
    this.name = 'ApiError'
  }
}

type Opciones = Omit<RequestInit, 'body'> & { body?: unknown }

/**
 * Cliente HTTP unico del proyecto: base URL, headers y manejo de errores en un
 * solo lugar. Ningun feature deberia volver a escribir un `fetch` a mano.
 *
 * Uso tipico, dentro de features/<dominio>/api/:
 *
 *   export const getEmpleados = () => apiFetch<Empleado[]>('/empleados')
 */
export async function apiFetch<T>(path: string, opciones: Opciones = {}): Promise<T> {
  const { body, headers, ...resto } = opciones

  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}${path}`, {
    ...resto,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  // Se lee como texto primero: un 204 o un error de gateway pueden venir
  // vacios o en HTML, y JSON.parse directo reventaria con un error inutil.
  const texto = await res.text()
  let datos: unknown = null
  if (texto) {
    try {
      datos = JSON.parse(texto)
    } catch {
      datos = texto
    }
  }

  if (!res.ok) throw new ApiError(res.status, datos)

  return datos as T
}
