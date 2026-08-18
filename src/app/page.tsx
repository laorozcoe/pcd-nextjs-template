'use client'

import { Button } from '@laorozcoe/pcd-ui-components'

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-6 p-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
          PCD - plantilla oficial
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Proyecto listo para trabajar
        </h1>
        <p className="text-slate-600">
          Este proyecto ya consume el design system central{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">@laorozcoe/pcd-ui-components</code>. El boton
          de abajo viene del core, no de este repositorio.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button variant="primary">Boton del core</Button>
        <Button variant="secondary">Secundario</Button>
        <Button variant="ghost">Ghost</Button>
      </div>

      <p className="text-sm text-slate-500">
        Antes de crear componentes, lee <strong>ONBOARDING_Y_REGLAS_IA.md</strong>.
      </p>
    </main>
  )
}