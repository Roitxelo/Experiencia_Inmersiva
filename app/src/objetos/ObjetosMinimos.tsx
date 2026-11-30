import { useMemo, type RefObject } from 'react'
import type { ThreeEvent } from '@react-three/fiber'
import { CatmullRomCurve3, Group, Vector3 } from 'three'
import { ANCHO_CLIP_CERRADO_GRIS, DIAMETRO_ACERICO_GRIS, ESCALA_VISUAL_MINIMO, LONGITUD_GOMA } from '../datos/cotas'
import { OBJETOS_MINIMOS, type IdentificadorObjeto } from '../datos/objetos'
import { cambiarResalte } from '../sistemas/resalte'

export type ReferenciasObjetos = Record<IdentificadorObjeto, RefObject<Group | null>>
export type PulsarObjeto = (identificador: IdentificadorObjeto, evento: ThreeEvent<PointerEvent>) => void

function FormaClip() {
  const curva = useMemo(() => new CatmullRomCurve3([
    new Vector3(-0.25, -0.10, 0), new Vector3(-0.30, 0.10, 0),
    new Vector3(-0.23, 0.19, 0), new Vector3(0.23, 0.19, 0),
    new Vector3(0.30, 0.10, 0), new Vector3(0.25, -0.11, 0),
    new Vector3(-0.10, -0.11, 0), new Vector3(-0.17, 0.06, 0),
    new Vector3(0.16, 0.06, 0),
  ]), [])
  return (
    <mesh>
      <tubeGeometry args={[curva, 80, ANCHO_CLIP_CERRADO_GRIS / 32, 8, false]} />
      <meshStandardMaterial color="#a6a6a6" metalness={0.45} roughness={0.55} />
    </mesh>
  )
}

function FormaGoma() {
  return (
    <mesh scale={[1, 0.7, 1]}>
      <torusGeometry args={[LONGITUD_GOMA / Math.PI, 0.04, 10, 44]} />
      <meshStandardMaterial color="#929292" roughness={0.9} />
    </mesh>
  )
}

function FormaAcerico() {
  return (
    <>
      <mesh>
        <cylinderGeometry args={[DIAMETRO_ACERICO_GRIS / 2, DIAMETRO_ACERICO_GRIS / 2, 0.22, 24]} />
        <meshStandardMaterial color="#858585" roughness={1} />
      </mesh>
      {[-0.13, 0, 0.13].map((x) => (
        <mesh key={x} position={[x, 0.18, 0]} rotation={[0, 0, x * 0.8]}>
          <cylinderGeometry args={[0.008, 0.008, 0.22, 6]} />
          <meshStandardMaterial color="#bdbdbd" metalness={0.3} roughness={0.6} />
        </mesh>
      ))}
    </>
  )
}

export function ObjetosMinimos({ referencias, alPulsar }: { referencias: ReferenciasObjetos, alPulsar: PulsarObjeto }) {
  return <>{OBJETOS_MINIMOS.map(({ identificador, posicion }) => (
    <group
      key={identificador}
      ref={referencias[identificador]}
      name={identificador}
      position={[...posicion]}
      scale={ESCALA_VISUAL_MINIMO}
      userData={{ identificador }}
      onPointerOver={(evento) => {
        evento.stopPropagation()
        cambiarResalte(referencias[identificador].current, true)
      }}
      onPointerOut={() => cambiarResalte(referencias[identificador].current, false)}
      onPointerDown={(evento) => {
        evento.stopPropagation()
        alPulsar(identificador, evento)
      }}
    >
      {identificador === 'Acerico' ? <FormaAcerico /> : identificador === 'Goma' ? <FormaGoma /> : <FormaClip />}
    </group>
  ))}</>
}
