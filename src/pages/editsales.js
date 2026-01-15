import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const documentEndpoint = 'http://localhost:8000/api/documents'
const clientEndpoint = 'http://localhost:8000/api/clients'
const productEndpoint = 'http://localhost:8000/api/products'

const EditSales = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const [clients, setClients] = useState([])
    const [products, setProducts] = useState([])

    const [idcliente, setIdcliente] = useState('')
    const [cliente, setCliente] = useState(null)

    const [items, setItems] = useState([])
    const [subtotal, setSubtotal] = useState(0)
    const [iva, setIva] = useState(0)
    const [total, setTotal] = useState(0)

    // 🔹 Cargar clientes, productos y venta
    useEffect(() => {
        axios.get(clientEndpoint).then(res => setClients(res.data))
        axios.get(productEndpoint).then(res => setProducts(res.data))
        axios.get(`${documentEndpoint}/${id}`).then(res => {
            const data = res.data
            setIdcliente(data.idcliente)
            setCliente(data.cliente)
            setItems(
                data.detalle.map(item => ({
                    idmaterial: item.idmaterial,
                    cantidad: Number(item.cantidad)
                }))
            )
            setSubtotal(data.subtotal)
            setIva(data.iva)
            setTotal(data.total)
        })
    }, [id])

    // 🔹 Actualizar cliente seleccionado
    useEffect(() => {
        const selected = clients.find(c => c.idcliente == idcliente)
        setCliente(selected)
    }, [idcliente, clients])

    // 🔹 Recalcular totales automáticamente
    useEffect(() => {
        let sub = 0
        items.forEach(item => {
            const product = products.find(p => p.idmaterial == item.idmaterial)
            if (product) sub += Number(product.precio1) * Number(item.cantidad)
        })
        const ivaCalc = sub * 0.16
        setSubtotal(sub)
        setIva(ivaCalc)
        setTotal(sub + ivaCalc)
    }, [items, products])

    // 🔹 Actualizar venta
    const update = async (e) => {
        e.preventDefault()

        // Validar que todos los items tengan un producto seleccionado
        if (items.some(i => !i.idmaterial)) {
            alert('Por favor seleccione un material para todos los items.')
            return
        }

        const detalle = items.map(item => {
            const product = products.find(p => p.idmaterial == item.idmaterial)
            return {
                idmaterial: item.idmaterial,
                unidad_medida: product.unidadmedida,
                cantidad: Number(item.cantidad),
                precio1: Number(product.precio1)
            }
        })

        try {
            await axios.put(`${documentEndpoint}/${id}`, {
                idcliente,
                subtotal,
                iva,
                total,
                detalle
            })
            navigate('/sales')
        } catch (error) {
            console.error(error)
            alert('Error al actualizar la venta')
        }
    }

    // 🔹 Agregar un nuevo material inicializando con el primero disponible
    const addItem = () => {
        if (products.length === 0) return
        setItems([
            ...items,
            { idmaterial: products[0].idmaterial, cantidad: 1 }
        ])
    }

    return (
        <div>
            <h2>Editar Venta</h2>

            <form onSubmit={update}>
                {/* CLIENTE */}
                <h5>Cliente</h5>
                <select
                    className="form-control mb-3"
                    value={idcliente}
                    onChange={e => setIdcliente(e.target.value)}
                >
                    <option value="">Seleccione cliente</option>
                    {clients.map(c => (
                        <option key={c.idcliente} value={c.idcliente}>
                            {c.razon_social}
                        </option>
                    ))}
                </select>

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
                {items.map((item, index) => (
                    <div key={index} className="border p-3 mb-3">
                        <label>Material:</label>
                        <select
                            className="form-control mb-2"
                            value={item.idmaterial}
                            onChange={e => {
                                const newItems = [...items]
                                newItems[index].idmaterial = e.target.value
                                setItems(newItems)
                            }}
                        >
                            {products.map(p => (
                                <option key={p.idmaterial} value={p.idmaterial}>
                                    {p.descripcion}
                                </option>
                            ))}
                        </select>

                        <label>Cantidad:</label>
                        <input
                            type="number"
                            className="form-control"
                            value={item.cantidad}
                            min="1"
                            onChange={e => {
                                const newItems = [...items]
                                newItems[index].cantidad = Number(e.target.value)
                                setItems(newItems)
                            }}
                        />
                    </div>
                ))}

                <button
                    type="button"
                    className="btn btn-secondary mb-3"
                    onClick={addItem}
                >
                    + Agregar material
                </button>

                <div className="mb-3">
                    <label>Subtotal:</label>
                    <input className="form-control mb-2" value={subtotal} disabled />
                </div>

                <div className="mb-3">
                    <label>IVA (16%):</label>
                    <input className="form-control mb-2" value={iva} disabled />
                </div>

                <div className="mb-3">
                    <label>Total:</label>
                    <input className="form-control mb-3" value={total} disabled />
                </div>

                <button className="btn btn-primary" disabled={items.some(i => !i.idmaterial)}>
                    Guardar
                </button>
            </form>
        </div>
    )
}

export default EditSales;