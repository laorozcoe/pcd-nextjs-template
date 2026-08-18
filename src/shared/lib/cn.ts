import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Combina clases de Tailwind resolviendo conflictos: gana la ultima.
 *
 *   cn('p-4', activo && 'p-6')  ->  'p-6'
 *
 * Sin twMerge, ambas clases quedarian en el HTML y el resultado dependeria del
 * orden en que Tailwind las emitio, no del orden en que las escribiste. Importa
 * sobre todo al pasar `className` a un componente del design system.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
