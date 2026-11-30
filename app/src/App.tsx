import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { XR } from '@react-three/xr'
import { Minimo } from './escenas/Minimo'
import { Inicio } from './interfaz/Inicio'
import { almacenXR } from './xr/almacen'

export function App() {
  const [sesionActiva, establecerSesionActiva] = useState(false)
  const escena = new URLSearchParams(location.search).get('escena')

  useEffect(() => {
    const quitarInicio = almacenXR.subscribe((estado) => establecerSesionActiva(Boolean(estado.session)))
    return quitarInicio
  }, [])

  return <main className="aplicacion">
    <Canvas camera={{ position: [0, 1.65, 0], fov: 75 }} gl={{ antialias: true }}>
      <XR store={almacenXR}>
        {(escena === null || escena === 'minimo') && <Minimo />}
      </XR>
    </Canvas>
    <Inicio sesionActiva={sesionActiva} />
  </main>
}
