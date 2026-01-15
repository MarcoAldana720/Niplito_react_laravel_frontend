import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const endpoint = 'http://localhost:8000/api/clients'

const AddClients = () => {
  const [razon_social, setRazon_social] = useState('')
  const [rfc, setRfc] = useState('')
  const navigate = useNavigate()

  const store = async (e) => {
    e.preventDefault();
    await axios.post(endpoint, { razon_social:razon_social, rfc:rfc })
    navigate('/clients')
  }

    return (
        <div>
            <h2>Agregar Producto</h2>

            <form onSubmit={store}>
                <div className="mb-3">
                    <label>RAZON SOCIAL:</label>
                    <input className="form-control" value={razon_social} onChange={ (e) =>setRazon_social(e.target.value) } type="text" required />
                </div>

                <div className="mb-3">
                    <label>RFC:</label>
                    <input className="form-control" value={rfc} onChange={ (e) =>setRfc(e.target.value) } type="text" required maxLength={13} />
                </div>

                <button className="btn btn-primary" type='submit'>Guardar</button>
            </form>
        </div>
    )
}

export default AddClients;