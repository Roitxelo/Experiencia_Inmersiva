import { useEffect, useState } from 'react'
import { almacenXR } from '../xr/almacen'

type Compatibilidad = 'comprobando' | 'disponible' | 'no-disponible'

export function Inicio({ sesionActiva }: { sesionActiva: boolean }) {
  const [compatibilidad, establecerCompatibilidad] = useState<Compatibilidad>('comprobando')
  const [error, establecerError] = useState('')

  useEffect(() => {
    let vigente = true
    if (!navigator.xr) {
      establecerCompatibilidad('no-disponible')
      return
    }
    navigator.xr.isSessionSupported('immersive-vr').then((disponible) => {
      if (vigente) establecerCompatibilidad(disponible ? 'disponible' : 'no-disponible')
    }).catch(() => {
      if (vigente) establecerCompatibilidad('no-disponible')
    })
    return () => { vigente = false }
  }, [])

  if (sesionActiva) return null
  return <section className="inicio">
    <h1>Experiencia inmersiva · escena mínima</h1>
    <p>{compatibilidad === 'comprobando' ? 'Comprobando VR…' : compatibilidad === 'disponible' ? 'VR disponible.' : 'VR no disponible en este navegador.'}</p>
    <p>Apunta con cualquiera de los dos mandos. Mantén pulsado el gatillo para agarrar un objeto; suéltalo para dejarlo. Solo puedes llevar uno a la vez.</p>
    <button disabled={compatibilidad !== 'disponible'} onClick={() => {
      establecerError('')
      void almacenXR.enterVR().catch(() => establecerError('No se pudo iniciar la sesión VR.'))
    }}>Entrar en VR</button>
    {error && <p className="error">{error}</p>}
  </section>
}
