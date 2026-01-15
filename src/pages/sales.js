import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const endpoint = "http://localhost:8000/api";

const Sales = () => {
    const [sales, setSales] = useState([]);

    useEffect(() => {
        getAllSales();
    }, []);

    const getAllSales = async () => {
        const response = await axios.get(`${endpoint}/documents`);
        setSales(response.data);
    };

    const deleteSale = async (id) => {
        if (!window.confirm("¿Deseas eliminar esta venta?")) return;
        await axios.delete(`${endpoint}/documents/${id}`);
        getAllSales();
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h2>Ventas</h2>
                    <p>Sección de ventas donde se pueda generar una venta.</p>
                </div>

                <Link className="btn btn-success" to="/sales/create">
                    + Agregar Venta
                </Link>
            </div>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID VENTA</th>
                        <th>CLIENTE</th>
                        <th>RFC</th>
                        <th>SUBTOTAL</th>
                        <th>IVA</th>
                        <th>TOTAL</th>
                        <th className="text-center" width="180">ACCIÓN</th>
                    </tr>
                </thead>

                <tbody>
                    {sales.length > 0 ? (
                        sales.map((sale) => (
                            <tr key={sale.idcodigo}>
                                <td>{sale.idcodigo}</td>
                                <td>{sale.razon_social}</td>
                                <td>{sale.rfc}</td>
                                <td>${sale.subtotal}</td>
                                <td>${sale.iva}</td>
                                <td>${sale.total}</td>
                                <td className="text-center">
                                    <Link to={`/sales/edit/${sale.idcodigo}`} className="btn btn-warning btn-sm me-2">Editar</Link>
                                    <button onClick={() => deleteSale(sale.idcodigo)} className="btn btn-danger btn-sm">Eliminar</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center text-muted">
                                No hay ventas registradas
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Sales;