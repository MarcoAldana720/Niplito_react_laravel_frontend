import React, { useState, useEffect } from "react";
import axios from 'axios'
import { Link } from 'react-router-dom'

const endpoint = 'http://localhost:8000/api'

const Clients = () => {
    const [ clients, setClients ] = useState([]);

    useEffect( () => {
        getAllClients()
    }, [])

    const getAllClients = async () => {
        const response = await axios.get(`${endpoint}/clients`)
        setClients(response.data)
        // console.log(response.data)
    }

    const deleteClients = async (id) => {
        await axios.delete(`${endpoint}/clients/${id}`)
        getAllClients()
    }
    
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h2>Clientes</h2>
                    <p>Seccion para clientes, donde se pueda dar de alta, baja y modificar los clientes.</p>
                </div>

                {/* BOTÓN AGREGAR */}
                <Link className="btn btn-success" to="/clients/create">
                    + Agregar Cliente
                </Link>
            </div>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>RAZON SOCIAL</th>
                        <th>RFC</th>
                        <th className="text-center" width="180">ACCIÓN</th>
                    </tr>
                </thead>

                <tbody>
                    {clients.length > 0 ? (
                        clients.map((client) => (
                            <tr key={client.idcliente}>
                                <td>{client.idcliente}</td>
                                <td>{client.razon_social}</td>
                                <td>{client.rfc}</td>
                                <td className="text-center">
                                    <Link to={`/clients/edit/${client.idcliente}`} className="btn btn-warning btn-sm me-2">Editar</Link>
                                    <button onClick={ () => deleteClients(client.idcliente) } className="btn btn-danger btn-sm">Eliminar</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center text-muted">
                                No hay cliente registrados
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default Clients;