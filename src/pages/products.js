import React, { useState, useEffect } from "react";
import axios from 'axios'
import { Link } from 'react-router-dom'

const endpoint = 'http://localhost:8000/api'

const Products = () => {
    const [ products, setProducts ] = useState([]);

    useEffect( () => {
        getAllProducts()
    }, [])

    const getAllProducts = async () => {
        const response = await axios.get(`${endpoint}/products`)
        setProducts(response.data)
        // console.log(response.data)
    }

    const deleteProducts = async (id) => {
        await axios.delete(`${endpoint}/products/${id}`)
        getAllProducts()
    }
    
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h2>Productos</h2>
                    <p>Seccion para productos, donde se pueda dar de alta, baja y modificar los productos.</p>
                </div>

                {/* BOTÓN AGREGAR */}
                <Link className="btn btn-success" to="/products/create">
                    + Agregar Producto
                </Link>
            </div>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>DESCRIPCIÓN</th>
                        <th>UNIDAD MEDIDA</th>
                        <th>PRECIO</th>
                        <th className="text-center" width="180">ACCIÓN</th>
                    </tr>
                </thead>

                <tbody>
                    {products.length > 0 ? (
                        products.map((product) => (
                            <tr key={product.idmaterial}>
                                <td>{product.idmaterial}</td>
                                <td>{product.descripcion}</td>
                                <td>{product.unidadmedida}</td>
                                <td>${product.precio1}</td>
                                <td className="text-center">
                                    <Link to={`/products/edit/${product.idmaterial}`} className="btn btn-warning btn-sm me-2">Editar</Link>
                                    <button onClick={ () => deleteProducts(product.idmaterial) } className="btn btn-danger btn-sm">Eliminar</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center text-muted">
                                No hay productos registrados
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default Products;