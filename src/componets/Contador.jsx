import { useState } from 'react'
import React from 'react'
import './contador.css'
function contador() {
    const [numero, actualizarNumero] = useState(0)

    const aumentar = () => {
        actualizarNumero(numero + 1)
    }

    const disminuir = () => {
        actualizarNumero(numero - 1)
    }

  return (
    <>
    <div className="contador">
      <button onClick={disminuir}>-</button>
      <p>{numero}</p>
      <button onClick={aumentar}>+</button>
    </div>
    </>
  )
}

export default contador
