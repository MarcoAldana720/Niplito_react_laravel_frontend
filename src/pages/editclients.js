import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const endpoint = 'http://localhost:8000/api/clients/'

const EditClients = () => {
  const [razon_social, setRazon_social] = useState('')
  const [rfc, setRfc] = useState('')
  const navigate = useNavigate()
  const { id } = useParams();

  const update = async (e) => {
    e.preventDefault()
    await axios.put(`${endpoint}${id}`, {
        razon_social: razon_social,
        rfc: rfc
    })

    navigate('/clients')
  }

  useEffect(() => {
    const getProductById = async () => {
        const response = await axios.get(`${endpoint}${id}`)
        setRazon_social(response.data.razon_social)
        setRfc(response.data.rfc)
    }

    getProductById()
  }, [])

  return (
    <div>
        <h2>Editar Cliente</h2>

        <form onSubmit={update}>
            <div className="mb-3">
                    <label>RAZON SOCIAL:</label>
                    <input className="form-control" value={razon_social} onChange={ (e) =>setRazon_social(e.target.value) } type="text" required />
                </div>

                <div className="mb-3">
                    <label>RFC:</label>
                    <input className="form-control" value={rfc} onChange={ (e) =>setRfc(e.target.value) } type="text" required maxLength={13}  />
                </div>

                <button className="btn btn-primary" type='submit'>Guardar</button>
        </form>
    </div>
  )
}

export default EditClients;