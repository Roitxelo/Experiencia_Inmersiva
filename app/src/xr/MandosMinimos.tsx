import { useEffect, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { isXRInputSourceState } from '@react-three/xr'
import { Vector3, type Quaternion } from 'three'
import { DISTANCIA_AGARRE_CON_RAYO } from '../datos/cotas'
import { OBJETOS_MINIMOS, type IdentificadorObjeto } from '../datos/objetos'
import { usarEstado } from '../estado/almacen'
import type { PulsarObjeto, ReferenciasObjetos } from '../objetos/ObjetosMinimos'

type Mano = 'left' | 'right'
type Control = {
  mano: Mano
  fuente: XRInputSource
  objeto: IdentificadorObjeto | null
}

export function MandosMinimos({
  referencias,
  pulsarObjeto,
}: {
  referencias: ReferenciasObjetos
  pulsarObjeto: RefObject<PulsarObjeto>
}) {
  const { gl } = useThree()
  const controles = useRef<Control[]>([])
  const cayendo = useRef(new Set<IdentificadorObjeto>())
  const velocidades = useRef<Record<IdentificadorObjeto, number>>({ Acerico: 0, Goma: 0, Clip: 0 })
  const desplazamientoMano = useRef(new Vector3())

  useEffect(() => {
    const gestor = gl.xr
    let sesion: ReturnType<typeof gestor.getSession> = null

    const soltar = (control: Control) => {
      if (!control.objeto) return
      cayendo.current.add(control.objeto)
      velocidades.current[control.objeto] = 0
      control.objeto = null
      usarEstado.getState().registrarAgarre(control.mano, null)
    }

    const sincronizarControles = () => {
      if (!sesion) return
      const entradas = Array.from(sesion.inputSources)
      for (const control of [...controles.current]) {
        if (entradas.includes(control.fuente)) continue
        soltar(control)
        controles.current = controles.current.filter((item) => item !== control)
      }
      entradas.forEach((entrada) => {
        if (entrada.handedness !== 'left' && entrada.handedness !== 'right') return
        if (controles.current.some((item) => item.fuente === entrada)) return
        controles.current.push({ mano: entrada.handedness, fuente: entrada, objeto: null })
      })
    }

    // El puntero XR entrega la fuente exacta que pulsó: no se asocia por índice.
    pulsarObjeto.current = (identificador, evento) => {
      if (!sesion || evento.distance > DISTANCIA_AGARRE_CON_RAYO) return
      const estado = (evento as typeof evento & { pointerState?: unknown }).pointerState
      if (!isXRInputSourceState(estado)) return
      sincronizarControles()
      const control = controles.current.find((item) => item.fuente === estado.inputSource)
      if (!control || control.objeto || controles.current.some((item) => item.objeto === identificador)) return
      const objeto = referencias[identificador].current
      if (!objeto) return

      const puntero = evento as typeof evento & { pointerPosition?: Vector3; pointerQuaternion?: Quaternion }
      if (puntero.pointerPosition && puntero.pointerQuaternion) {
        objeto.position.copy(puntero.pointerPosition)
        objeto.quaternion.copy(puntero.pointerQuaternion)
        objeto.position.add(desplazamientoMano.current.set(0, 0, -0.15).applyQuaternion(objeto.quaternion))
      }
      cayendo.current.delete(identificador)
      control.objeto = identificador
      usarEstado.getState().registrarAgarre(control.mano, identificador)
    }

    const alSoltarGatillo = (evento: XRInputSourceEvent) => {
      const control = controles.current.find((item) => item.fuente === evento.inputSource)
      if (control) soltar(control)
    }

    const iniciarSesion = () => {
      sesion = gestor.getSession()
      if (!sesion) return
      sesion.addEventListener('selectend', alSoltarGatillo)
      sesion.addEventListener('inputsourceschange', sincronizarControles)
      sincronizarControles()
    }
    const terminarSesion = () => {
      if (sesion) {
        sesion.removeEventListener('selectend', alSoltarGatillo)
        sesion.removeEventListener('inputsourceschange', sincronizarControles)
      }
      for (const control of controles.current) {
        soltar(control)
      }
      controles.current = []
      usarEstado.getState().limpiarAgarres()
      sesion = null
    }

    gestor.addEventListener('sessionstart', iniciarSesion)
    gestor.addEventListener('sessionend', terminarSesion)
    if (gestor.getSession()) iniciarSesion()
    return () => {
      gestor.removeEventListener('sessionstart', iniciarSesion)
      gestor.removeEventListener('sessionend', terminarSesion)
      terminarSesion()
      pulsarObjeto.current = () => {}
    }
  }, [gl, referencias, pulsarObjeto])

  useFrame((_, delta, frame) => {
    const referencia = gl.xr.getReferenceSpace()
    if (frame && referencia) {
      for (const control of controles.current) {
        if (!control.objeto) continue
        const objeto = referencias[control.objeto].current
        if (!objeto) continue
        const pose = frame.getPose(control.fuente.gripSpace ?? control.fuente.targetRaySpace, referencia)
        if (!pose) continue
        objeto.position.set(pose.transform.position.x, pose.transform.position.y, pose.transform.position.z)
        objeto.quaternion.set(pose.transform.orientation.x, pose.transform.orientation.y, pose.transform.orientation.z, pose.transform.orientation.w)
        objeto.position.add(desplazamientoMano.current.set(0, 0, -0.15).applyQuaternion(objeto.quaternion))
      }
    }
    for (const { identificador, alturaEnSuelo } of OBJETOS_MINIMOS) {
      if (!cayendo.current.has(identificador)) continue
      const objeto = referencias[identificador].current
      if (!objeto) continue
      velocidades.current[identificador] += 9.8 * delta
      objeto.position.y = Math.max(alturaEnSuelo, objeto.position.y - velocidades.current[identificador] * delta)
      if (objeto.position.y === alturaEnSuelo) {
        cayendo.current.delete(identificador)
        velocidades.current[identificador] = 0
      }
    }
  })

  return null
}
