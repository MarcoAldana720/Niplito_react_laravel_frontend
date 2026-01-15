import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const endpoint = 'http://localhost:8000/api/products'

const AddProducts = () => {
  const [idmaterial, setIdmaterial] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [unidadmedida, setUnidadmedida] = useState('')
  const [precio1, setPrecio1] = useState(0)
  const navigate = useNavigate()

  const store = async (e) => {
    e.preventDefault();
    await axios.post(endpoint, { idmaterial:idmaterial, descripcion: descripcion, unidadmedida:unidadmedida, precio1:precio1 })
    navigate('/products')
  }

  return (
    <div>
        <h2>Agregar Producto</h2>

        <form onSubmit={store}>
          <div className="mb-3">
            <label>ID Material</label>
            <input className="form-control" value={idmaterial} onChange={(e) => setIdmaterial(e.target.value)} type="text" />
          </div>

            <div className="mb-3">
                <label>Descripción</label>
                <input className="form-control" value={descripcion} onChange={ (e) =>setDescripcion(e.target.value) } type="text" />
            </div>

            <div className="mb-3">
                <label>Unidad de Medida</label>
                <input className="form-control" value={unidadmedida} onChange={ (e) => setUnidadmedida(e.target.value) } type="text" />
            </div>

            <div className="mb-3">
                <label>Precio</label>
                <input className="form-control" value={precio1} onChange={ (e) =>setPrecio1(e.target.value) } type="number" />
            </div>

            <button className="btn btn-primary" type='submit'>Guardar</button>
        </form>
    </div>
  )
}

export default AddProducts;