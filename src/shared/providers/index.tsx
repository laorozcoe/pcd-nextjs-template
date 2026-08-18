'use client'

import type { ReactNode } from 'react'
import { QueryProvider } from './query-provider'

/**
 * Punto de entrada unico de providers, montado una sola vez en
 * src/app/layout.tsx. Cualquier provider nuevo se agrega aqui dentro, para que
 * el orden de anidamiento se lea de un vistazo.
 */
export function Providers({ children }: { children: ReactNode }) {
  return <QueryProvider>{children}</QueryProvider>
}
