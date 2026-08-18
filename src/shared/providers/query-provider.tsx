'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'

/**
 * Cliente de TanStack Query con los defaults del proyecto.
 *
 * El cliente se crea dentro de useState y no a nivel de modulo: en el servidor,
 * un cliente compartido entre peticiones filtraria datos cacheados de un
 * usuario a otro.
 */
export function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Un minuto sin refetch: suficiente para una app operativa sin
            // castigar al backend con peticiones repetidas.
            staleTime: 60_000,
            gcTime: 5 * 60_000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  )

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}
