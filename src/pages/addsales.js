import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const documentEndpoint = 'http://localhost:8000/api/documents'
const clientEndpoint = 'http://localhost:8000/api/clients'
const productEndpoint = 'http://localhost:8000/api/products'

const AddSales = () => {
    const [clients, setClients] = useState([])
    const [products, setProducts] = useState([])

    const [idcliente, setIdcliente] = useState('')
    const [cliente, setCliente] = useState(null)

    const [items, setItems] = useState([{ idmaterial: '', cantidad: 1 }])
    const [subtotal, setSubtotal] = useState(0)
    const [iva, setIva] = useState(0)
    const [total, setTotal] = useState(0)

    const navigate = useNavigate()

    // 🔹 Cargar clientes y productos
    useEffect(() => {
        axios.get(clientEndpoint).then(res => setClients(res.data))
        axios.get(productEndpoint).then(res => setProducts(res.data))
    }, [])

    // 🔹 Seleccionar cliente
    const handleClientChange = (e) => {
        const id = e.target.value
        setIdcliente(id)
        const selected = clients.find(c => c.idcliente == id)
        setCliente(selected)
    }

    // 🔹 Actualizar subtotal, IVA y total automáticamente
    useEffect(() => {
        let sub = 0
        items.forEach(item => {
            const product = products.find(p => p.idmaterial === item.idmaterial)
            if (product) sub += product.precio1 * item.cantidad
        })
        const ivaCalc = sub * 0.16
        setSubtotal(sub)
        setIva(ivaCalc)
        setTotal(sub + ivaCalc)
    }, [items, products])

    // 🔹 Guardar venta
    const store = async (e) => {
        e.preventDefault()

        if (!cliente) {
            alert('Seleccione un cliente')
            return
        }

        const detalle = items
            .filter(item => item.idmaterial)
            .map(item => {
                const product = products.find(p => p.idmaterial === item.idmaterial)

                return {
                    idmaterial: item.idmaterial,
                    unidad_medida: product.unidadmedida,
                    cantidad: Number(item.cantidad),
                    precio1: Number(product.precio1)
                }
            })

        if (detalle.length === 0) {
            alert('Debe agregar al menos un material')
            return
        }

        try {
            await axios.post(documentEndpoint, {
                idcliente: cliente.idcliente,
                subtotal,
                iva,
                total,
                detalle
            })

            navigate('/sales')
        } catch (error) {
            console.error(error)
            alert('Error al guardar la venta')
        }
    }

    return (
        <div>
            <h2>Agregar Venta</h2>
            <form onSubmit={store}>

                {/* CLIENTE */}
                <div className="mb-3">
                    <h5>Cliente</h5>
                    <select className="form-control" value={idcliente} onChange={handleClientChange} required>
                        <option value="">-- Seleccione cliente --</option>
                        {clients.map(c => (
                            <option key={c.idcliente} value={c.idcliente}>
                                {c.razon_social}
                            </option>
                        ))}
                    </select>
                </div>

                {cliente && (
                    <>
                        <label>RAZON SOCIAL:</label>
                        <input className="form-control mb-2" value={cliente.razon_social} disabled />
                        <label>RFC:</label>
                        <input className="form-control mb-3" value={cliente.rfc} disabled />
                    </>
                )}

                {/* PRODUCTOS */}
                <h5>Materiales</h5>
                {items.map((item, index) => {
                    const product = products.find(p => p.idmaterial === item.idmaterial)

                    return (
                        <div key={index} className="border p-3 mb-3 rounded">
                            <label>Material:</label>
                            <select
                                className="form-control mb-2"
                                value={item.idmaterial}
                                onChange={(e) => {
                                    const newItems = [...items]
                                    newItems[index].idmaterial = e.target.value
                                    setItems(newItems)
                                }}
                                required
                            >
                                <option value="">-- Seleccione material --</option>
                                {products.map(p => (
                                    <option key={p.idmaterial} value={p.idmaterial}>
                                        {p.descripcion}
                                    </option>
                                ))}
                            </select>

                            <label>Cantidad:</label>
                            <input
                                type="number"
                                className="form-control mb-2"
                                min="1"
                                value={item.cantidad}
                                onChange={(e) => {
                                    const newItems = [...items]
                                    newItems[index].cantidad = parseFloat(e.target.value)
                                    setItems(newItems)
                                }}
                                required
                            />

                            {/* {product && (
                                <small className="text-muted">
                                    Precio: ${product.precio1} | Unidad: {product.unidadmedida} | ID: {product.idmaterial}
                                </small>
                            )} */}
                        </div>
                    )
                })}

                <button
                    type="button"
                    className="btn btn-secondary mb-3"
                    onClick={() => setItems([...items, { idmaterial: '', cantidad: 1 }])}
                >
                    + Agregar material
                </button>

                <div className="mb-3">
                    <label>Subtotal:</label>
                    <input className="form-control" value={subtotal} disabled />
                </div>
                <div className="mb-3">
                    <label>IVA (16%):</label>
                    <input className="form-control" value={iva} disabled />
                </div>
                <div className="mb-3">
                    <label>Total:</label>
                    <input className="form-control" value={total} disabled />
                </div>

                <button className="btn btn-primary" type="submit">Guardar</button>
            </form>
        </div>
    )
}

export default AddSales;