export type IdentificadorObjeto = 'Acerico' | 'Goma' | 'Clip'

export const OBJETOS_MINIMOS: ReadonlyArray<{
  identificador: IdentificadorObjeto
  posicion: readonly [number, number, number]
  alturaEnSuelo: number
}> = [
  { identificador: 'Acerico', posicion: [-0.65, 1.08, -1.05], alturaEnSuelo: 0.12 },
  { identificador: 'Goma', posicion: [0, 1.08, -1.05], alturaEnSuelo: 0.05 },
  { identificador: 'Clip', posicion: [0.65, 1.08, -1.05], alturaEnSuelo: 0.04 },
]
