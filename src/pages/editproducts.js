import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const endpoint = 'http://localhost:8000/api/products/'

const EditProducts = () => {
  const [idmaterial, setIdmaterial] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [unidadmedida, setUnidadmedida] = useState('')
  const [precio1, setPrecio1] = useState(0)
  const navigate = useNavigate()
  const { id } = useParams();

  const update = async (e) => {
    e.preventDefault()
    await axios.put(`${endpoint}${id}`, {
      idmaterial:idmaterial,
      descripcion: descripcion,
      unidadmedida: unidadmedida,
      precio1: precio1
    })

    navigate('/products')
  }

  useEffect(() => {
    const getProductById = async () => {
        const response = await axios.get(`${endpoint}${id}`)
        setIdmaterial(response.data.idmaterial)
        setDescripcion(response.data.descripcion)
        setUnidadmedida(response.data.unidadmedida)
        setPrecio1(response.data.precio1)
    }

    getProductById()
  }, [])

  return (
    <div>
      <h2>Editar Producto</h2>

      <form onSubmit={update}>
        <div className="mb-3">
          <label>ID Material</label>
          <input className="form-control" value={idmaterial} onChange={(e) => setIdmaterial(e.target.value)} type="text" />
        </div>

        <div className="mb-3">
            <label>Descripción</label>
            <input className="form-control" value={descripcion} onChange={ (e) => setDescripcion(e.target.value) } type="text" />
        </div>

        <div className="mb-3">
            <label>Unidad de Medida</label>
            <input className="form-control" value={unidadmedida} onChange={ (e) => setUnidadmedida(e.target.value) } type="text" />
        </div>

        <div className="mb-3">
            <label>Precio</label>
            <input className="form-control" value={precio1} onChange={ (e) => setPrecio1(e.target.value) } type="number" />
        </div>

        <button className="btn btn-primary" type='submit'>Guardar</button>
      </form>
    </div>
  )
}

export default EditProducts;