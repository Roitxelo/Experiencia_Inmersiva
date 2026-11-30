import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { BufferGeometry, Group, Line, LineBasicMaterial, Raycaster, Vector3 } from 'three'
import { DISTANCIA_AGARRE_CON_RAYO } from '../datos/cotas'
import { OBJETOS_MINIMOS, type IdentificadorObjeto } from '../datos/objetos'
import { usarEstado } from '../estado/almacen'
import type { ReferenciasObjetos } from '../objetos/ObjetosMinimos'
import { cambiarResalte } from '../sistemas/resalte'

type Mano = 'left' | 'right'
type Control = {
  mano: Mano
  indice: number
  rayo: Group
  grip: Group
  linea: Line
  gatillo: boolean
  apuntado: IdentificadorObjeto | null
  objeto: IdentificadorObjeto | null
}

export function MandosMinimos({ referencias }: { referencias: ReferenciasObjetos }) {
  const { gl, scene } = useThree()
  const controles = useRef<Control[]>([])
  const seleccionados = useRef(new Set<IdentificadorObjeto>())
  const cayendo = useRef(new Set<IdentificadorObjeto>())
  const velocidades = useRef<Record<IdentificadorObjeto, number>>({ Acerico: 0, Goma: 0, Clip: 0 })
  const raycaster = useRef(new Raycaster())
  const origen = useRef(new Vector3())
  const direccion = useRef(new Vector3())

  useEffect(() => {
    const gestor = gl.xr
    const referenciasLocales = referencias
    let sesion: ReturnType<typeof gestor.getSession> = null

    const quitarResalte = () => {
      for (const id of seleccionados.current) cambiarResalte(referenciasLocales[id].current, false)
      seleccionados.current.clear()
    }

    const soltar = (control: Control) => {
      if (!control.objeto) return
      const objeto = referenciasLocales[control.objeto].current
      if (objeto) scene.attach(objeto)
      cayendo.current.add(control.objeto)
      velocidades.current[control.objeto] = 0
      control.objeto = null
      usarEstado.getState().registrarAgarre(control.mano, null)
    }

    const alSeleccionar = (evento: XRInputSourceEvent) => {
      const control = controles.current.find((item) => item.indice === Array.from(sesion?.inputSources ?? []).indexOf(evento.inputSource))
      if (!control) return
      control.gatillo = true
      if (controles.current.some((otro) => otro.objeto)) return

      control.rayo.updateWorldMatrix(true, false)
      control.rayo.getWorldPosition(origen.current)
      direccion.current.set(0, 0, -1).transformDirection(control.rayo.matrixWorld)
      raycaster.current.set(origen.current, direccion.current)
      raycaster.current.far = DISTANCIA_AGARRE_CON_RAYO
      const grupos = OBJETOS_MINIMOS.map(({ identificador }) => referenciasLocales[identificador].current)
        .filter((objeto): objeto is Group => !!objeto)
      const impacto = raycaster.current.intersectObjects(grupos, true)[0]
      const grupo = impacto && grupos.find((objeto) => objeto === impacto.object || objeto.getObjectById(impacto.object.id))
      const candidato = (grupo?.userData.identificador ?? control.apuntado) as IdentificadorObjeto | null
      if (!candidato) return
      const objeto = referenciasLocales[candidato].current
      if (!objeto) return
      control.grip.attach(objeto)
      objeto.position.set(0, 0, -0.12)
      objeto.rotation.set(0, 0, 0)
      cayendo.current.delete(candidato)
      control.objeto = candidato
      usarEstado.getState().registrarAgarre(control.mano, candidato)
    }
    const alDejarDeSeleccionar = (evento: XRInputSourceEvent) => {
      const control = controles.current.find((item) => item.indice === Array.from(sesion?.inputSources ?? []).indexOf(evento.inputSource))
      if (!control) return
      control.gatillo = false
      soltar(control)
    }

    const sincronizarControles = () => {
      if (!sesion) return
      const entradas = Array.from(sesion.inputSources)
      for (const control of [...controles.current]) {
        if (entradas[control.indice]?.handedness === control.mano) continue
        soltar(control)
        control.rayo.remove(control.linea)
        scene.remove(control.rayo, control.grip)
        control.linea.geometry.dispose()
        ;(control.linea.material as LineBasicMaterial).dispose()
        controles.current = controles.current.filter((item) => item !== control)
      }
      entradas.forEach((entrada, indice) => {
        if (entrada.handedness !== 'left' && entrada.handedness !== 'right') return
        if (controles.current.some((item) => item.indice === indice)) return
        const rayo = gestor.getController(indice)
        const grip = gestor.getControllerGrip(indice)
        const linea = new Line(
          new BufferGeometry().setFromPoints([new Vector3(), new Vector3(0, 0, -DISTANCIA_AGARRE_CON_RAYO)]),
          new LineBasicMaterial({ color: '#dddddd', transparent: true, opacity: 0.55 }),
        )
        linea.visible = true
        rayo.add(linea)
        scene.add(rayo, grip)
        controles.current.push({ mano: entrada.handedness, indice, rayo, grip, linea, gatillo: false, apuntado: null, objeto: null })
      })
    }

    const iniciarSesion = () => {
      sesion = gestor.getSession()
      if (!sesion) return
      sesion.addEventListener('selectstart', alSeleccionar)
      sesion.addEventListener('selectend', alDejarDeSeleccionar)
      sesion.addEventListener('inputsourceschange', sincronizarControles)
      sincronizarControles()
    }
    const terminarSesion = () => {
      if (sesion) {
        sesion.removeEventListener('selectstart', alSeleccionar)
        sesion.removeEventListener('selectend', alDejarDeSeleccionar)
        sesion.removeEventListener('inputsourceschange', sincronizarControles)
      }
      for (const control of controles.current) {
        soltar(control)
        control.rayo.remove(control.linea)
        scene.remove(control.rayo, control.grip)
        control.linea.geometry.dispose()
        ;(control.linea.material as LineBasicMaterial).dispose()
      }
      controles.current = []
      quitarResalte()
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
    }
  }, [gl, scene, referencias])

  useFrame((_, delta) => {
    const actuales = new Set<IdentificadorObjeto>()
    const grupos = OBJETOS_MINIMOS.map(({ identificador }) => referencias[identificador].current).filter((objeto): objeto is Group => !!objeto)
    for (const control of controles.current) {
      control.linea.visible = !control.objeto
      control.apuntado = null
      if (controles.current.some((otro) => otro.objeto)) continue
      control.rayo.getWorldPosition(origen.current)
      direccion.current.set(0, 0, -1).transformDirection(control.rayo.matrixWorld)
      raycaster.current.set(origen.current, direccion.current)
      raycaster.current.far = DISTANCIA_AGARRE_CON_RAYO
      const impactos = raycaster.current.intersectObjects(grupos, true)
      for (const impacto of impactos) {
        const grupo = grupos.find((objeto) => objeto === impacto.object || objeto.getObjectById(impacto.object.id))
        const id = grupo?.userData.identificador as IdentificadorObjeto | undefined
        if (id && !controles.current.some((otro) => otro.objeto === id)) {
          actuales.add(id)
          control.apuntado = id
          break
        }
      }
    }
    for (const id of seleccionados.current) if (!actuales.has(id)) cambiarResalte(referencias[id].current, false)
    for (const id of actuales) if (!seleccionados.current.has(id)) cambiarResalte(referencias[id].current, true)
    seleccionados.current = actuales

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
