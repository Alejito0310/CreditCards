import {supabase} from '../../../supabase.js'
import React, { useState } from 'react'

function Data(){
const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '',
    email: '',
    age: '',
  });

  const [loading, setLoading] = useState (false)
  const [message, setMessage] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true);
    setMessage("")

    const { error } = await supabase
    .from ("Clients")
    .insert([
      {
        full_name: formData.full_name,
        phone_number: formData.phone_number,
        email: formData.email,
        age: formData.age,
      }
    ])

    if(error){
      setMessage("Error al guardar los datos")
      console.log(error)
    }else{
      setMessage("Cliente registrado correctamente")
      setFormData({
        full_name: "",
        phone_number: "",
        email: "",
        age: "",
      })
    }
    setLoading(false)
  }

  return(
    <form onSubmit={handleSubmit}>
      <h2>Registrar Cliente</h2>

      <input
        type="text"
        name="full_name"
        placeholder="Nombre"
        value={formData.full_name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Correo"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="phone_number"
        placeholder="Teléfono"
        value={formData.phone_number}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="age"
        placeholder="Edad"
        value={formData.age}
        onChange={handleChange}
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "Guardando..." : "Guardar"}
      </button>

      {message && <p>{message}</p>}
    </form>
  )

}


export default Data