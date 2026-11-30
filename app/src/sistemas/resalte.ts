import { Group, Mesh, MeshStandardMaterial } from 'three'

export function cambiarResalte(objeto: Group | null, activo: boolean) {
  objeto?.traverse((parte) => {
    if (!(parte instanceof Mesh)) return
    const material = parte.material
    if (material instanceof MeshStandardMaterial) {
      material.emissive.set(activo ? '#919191' : '#000000')
      material.emissiveIntensity = activo ? 0.45 : 0
    }
  })
}
