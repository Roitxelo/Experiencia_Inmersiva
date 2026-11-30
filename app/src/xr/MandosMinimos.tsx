import { useEffect, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { isXRInputSourceState } from '@react-three/xr'
import { Group } from 'three'
import { DISTANCIA_AGARRE_CON_RAYO } from '../datos/cotas'
import { OBJETOS_MINIMOS, type IdentificadorObjeto } from '../datos/objetos'
import { usarEstado } from '../estado/almacen'
import type { PulsarObjeto, ReferenciasObjetos } from '../objetos/ObjetosMinimos'

type Mano = 'left' | 'right'
type Control = {
  mano: Mano
  indice: number
  grip: Group
  objeto: IdentificadorObjeto | null
}

export function MandosMinimos({
  referencias,
  pulsarObjeto,
}: {
  referencias: ReferenciasObjetos
  pulsarObjeto: RefObject<PulsarObjeto>
}) {
  const { gl, scene } = useThree()
  const controles = useRef<Control[]>([])
  const cayendo = useRef(new Set<IdentificadorObjeto>())
  const velocidades = useRef<Record<IdentificadorObjeto, number>>({ Acerico: 0, Goma: 0, Clip: 0 })

  useEffect(() => {
    const gestor = gl.xr
    let sesion: ReturnType<typeof gestor.getSession> = null

    const soltar = (control: Control) => {
      if (!control.objeto) return
      const objeto = referencias[control.objeto].current
      if (objeto) scene.attach(objeto)
      cayendo.current.add(control.objeto)
      velocidades.current[control.objeto] = 0
      control.objeto = null
      usarEstado.getState().registrarAgarre(control.mano, null)
    }

    const sincronizarControles = () => {
      if (!sesion) return
      const entradas = Array.from(sesion.inputSources)
      for (const control of [...controles.current]) {
        if (entradas[control.indice]?.handedness === control.mano) continue
        soltar(control)
        scene.remove(control.grip)
        controles.current = controles.current.filter((item) => item !== control)
      }
      entradas.forEach((entrada, indice) => {
        if (entrada.handedness !== 'left' && entrada.handedness !== 'right') return
        if (controles.current.some((item) => item.indice === indice)) return
        const grip = gestor.getControllerGrip(indice)
        scene.add(grip)
        controles.current.push({ mano: entrada.handedness, indice, grip, objeto: null })
      })
    }

    // El puntero XR de @react-three/xr entrega el objeto exacto bajo el gatillo.
    // La sesión WebXR solo vincula ese puntero con el grip de la misma mano.
    pulsarObjeto.current = (identificador, evento) => {
      if (!sesion || evento.distance > DISTANCIA_AGARRE_CON_RAYO) return
      const estado = (evento as typeof evento & { pointerState?: unknown }).pointerState
      if (!isXRInputSourceState(estado)) return
      sincronizarControles()
      const indice = Array.from(sesion.inputSources).indexOf(estado.inputSource)
      const control = controles.current.find((item) => item.indice === indice)
      if (!control || controles.current.some((item) => item.objeto)) return
      const objeto = referencias[identificador].current
      if (!objeto) return

      control.grip.attach(objeto)
      objeto.position.set(0, 0, -0.12)
      objeto.rotation.set(0, 0, 0)
      cayendo.current.delete(identificador)
      control.objeto = identificador
      usarEstado.getState().registrarAgarre(control.mano, identificador)
    }

    const alSoltarGatillo = (evento: XRInputSourceEvent) => {
      const indice = Array.from(sesion?.inputSources ?? []).indexOf(evento.inputSource)
      const control = controles.current.find((item) => item.indice === indice)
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
        scene.remove(control.grip)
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
  }, [gl, scene, referencias, pulsarObjeto])

  useFrame((_, delta) => {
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
