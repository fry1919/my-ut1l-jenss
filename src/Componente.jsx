import React from 'react'
import './Componente.css'
import { sum } from './utils/sum'
import { multi } from './utils/multi'
import { validateText } from './utils/validateText'
import { isApproved } from './utils/isApproved'
import { compare } from './utils/isAmountBounded'
import { isWorkday } from './utils/isWorkday'

// Comprueba que lo escrito sea un número (ni vacío ni letras)
function esNumero(texto) {
  return texto.trim() !== '' && Number.isFinite(Number(texto))
}

function Componente() {
  const resultsum = sum(2, 3)
  const resultmulti = multi(2, 3)

  // Lo que se escribe en cada campo
  const [value, setValue] = React.useState('')
  const [nota, setNota] = React.useState('')
  const [cantidad, setCantidad] = React.useState('')
  const [dia, setDia] = React.useState('')

  // El resultado que se muestra debajo de cada campo
  const [resultadoTexto, setResultadoTexto] = React.useState('')
  const [resultadoNota, setResultadoNota] = React.useState('')
  const [resultadoCantidad, setResultadoCantidad] = React.useState('')
  const [resultadoDia, setResultadoDia] = React.useState('')

  // Al cambiar un campo se borra su resultado anterior
  const handleChange = (e) => {
    setValue(e.target.value)
    setResultadoTexto('')
  }

  const handleChangeNota = (e) => {
    setNota(e.target.value)
    setResultadoNota('')
  }

  const handleChangeCantidad = (e) => {
    setCantidad(e.target.value)
    setResultadoCantidad('')
  }

  const handleChangeDia = (e) => {
    setDia(e.target.value)
    setResultadoDia('')
  }

  const handleClick = () => {
    if (validateText(value)) {
      setResultadoTexto('El campo es válido')
    } else {
      setResultadoTexto('El campo es inválido')
    }
  }

  const handleClickNota = () => {
    if (!esNumero(nota)) {
      setResultadoNota('Escribe un número')
      return
    }

    const aprobado = isApproved(Number(nota))

    if (aprobado === null) {
      setResultadoNota('Nota inválida')
    } else if (aprobado) {
      setResultadoNota('Has aprobado')
    } else {
      setResultadoNota('Has suspendido')
    }
  }

  const handleClickCantidad = () => {
    if (!esNumero(cantidad)) {
      setResultadoCantidad('Escribe un número')
      return
    }

    if (compare(cantidad)) {
      setResultadoCantidad('Está dentro del rango')
    } else {
      setResultadoCantidad('Está fuera del rango')
    }
  }

  const handleClickDia = () => {
    if (isWorkday(dia.trim().toLowerCase())) {
      setResultadoDia('Es un día laborable')
    } else {
      setResultadoDia('No es un día laborable')
    }
  }

  return (
    <div className="componente">
      <h2>Hola mundo</h2>
      <p>El resultado de 2 + 3 es: {resultsum}</p>
      <p>El resultado de 2 * 3 es: {resultmulti}</p>

      <div className="campo">
        <label htmlFor="campo">Texto (de 6 a 10 letras):</label>
        <input type="text" id="campo" name="campo" value={value} onChange={handleChange} />
        <button type="button" onClick={handleClick}>Validar texto</button>
        <p className="resultado" role="status">{resultadoTexto}</p>
      </div>

      <div className="campo">
        <label htmlFor="nota">Nota (de 0 a 10):</label>
        <input type="text" id="nota" name="nota" value={nota} onChange={handleChangeNota} />
        <button type="button" onClick={handleClickNota}>¿Estoy aprobado?</button>
        <p className="resultado" role="status">{resultadoNota}</p>
      </div>

      <div className="campo">
        <label htmlFor="cantidad">Cantidad (de 0 a 1000):</label>
        <input type="text" id="cantidad" name="cantidad" value={cantidad} onChange={handleChangeCantidad} />
        <button type="button" onClick={handleClickCantidad}>¿Está en el rango?</button>
        <p className="resultado" role="status">{resultadoCantidad}</p>
      </div>

      <div className="campo">
        <label htmlFor="dia">Día de la semana:</label>
        <input type="text" id="dia" name="dia" value={dia} onChange={handleChangeDia} />
        <button type="button" onClick={handleClickDia}>¿Es laborable?</button>
        <p className="resultado" role="status">{resultadoDia}</p>
      </div>
    </div>
  )
}

export default Componente
