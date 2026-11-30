import { createXRStore } from '@react-three/xr'

export const almacenXR = createXRStore({
  emulate: 'metaQuest3',
  controller: { grabPointer: false },
})
