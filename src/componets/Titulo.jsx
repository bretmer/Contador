import React from 'react'
import './Titulo.css'
function Titulo({text, color}) {
  return (
    <p className={`titulo-principal ${color}`}>
      {text}
    </p>
  )
}

export default Titulo
