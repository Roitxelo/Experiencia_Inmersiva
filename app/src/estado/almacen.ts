import { create } from 'zustand'
import type { IdentificadorObjeto } from '../datos/objetos'

type Mano = 'left' | 'right'

interface EstadoDiscreto {
  agarrados: Record<Mano, IdentificadorObjeto | null>
  registrarAgarre: (mano: Mano, objeto: IdentificadorObjeto | null) => void
  limpiarAgarres: () => void
}

export const usarEstado = create<EstadoDiscreto>((set) => ({
  agarrados: { left: null, right: null },
  registrarAgarre: (mano, objeto) =>
    set((estado) => ({ agarrados: { ...estado.agarrados, [mano]: objeto } })),
  limpiarAgarres: () => set({ agarrados: { left: null, right: null } }),
}))
