import { useMemo, useRef } from 'react'
import { Group } from 'three'
import { ObjetosMinimos, type PulsarObjeto, type ReferenciasObjetos } from '../objetos/ObjetosMinimos'
import { MandosMinimos } from '../xr/MandosMinimos'

export function Minimo() {
  const acerico = useRef<Group>(null)
  const goma = useRef<Group>(null)
  const clip = useRef<Group>(null)
  const referencias: ReferenciasObjetos = useMemo(() => ({ Acerico: acerico, Goma: goma, Clip: clip }), [])
  const pulsarObjeto = useRef<PulsarObjeto>(() => {})

  return <>
    <ambientLight intensity={1.4} />
    <directionalLight position={[2, 4, 1]} intensity={2} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.015, 0]}>
      <planeGeometry args={[8, 8]} />
      <meshStandardMaterial color="#4a4a4a" roughness={1} />
    </mesh>
    <ObjetosMinimos referencias={referencias} alPulsar={(identificador, evento) => pulsarObjeto.current(identificador, evento)} />
    <MandosMinimos referencias={referencias} pulsarObjeto={pulsarObjeto} />
  </>
}
