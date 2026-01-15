import './App.css';
import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import { Routes, Route, Link } from "react-router-dom";

import Products from './pages/products'
import AddProducts from './pages/addproducts'
import EditProducts from './pages/editproducts'
import Clients from './pages/clients'
import AddClients from './pages/addclients'
import EditClients from './pages/editclients'
import Sales from './pages/sales'
import AddSales from './pages/addsales'
import EditSales from './pages/editsales'

function App() {
  return (
    <div>
      <nav className="navbar navbar-expand navbar-dark bg-dark">
        <div className="navbar-nav mr-auto">
          <li className="nav-item">
            <Link to={"/products"} className="nav-link">Productos</Link>
          </li>
          <li className="nav-item">
            <Link to={"/clients"} className="nav-link">Clientes</Link>
          </li>
          <li className="nav-item">
            <Link to={"/sales"} className="nav-link">Ventas</Link>
          </li>

          {/* EXPORTACION PDF */}
          <li className="nav-item dropdown">
            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">Reportes</a>

            <ul className="dropdown-menu">
              <li>
                <a className="dropdown-item" href="http://localhost:8000/api/reports/sales-by-product/pdf" target="_blank" rel="noopener noreferrer">Ventas por Producto</a>
              </li>
              <li>
                <a className="dropdown-item" href="http://localhost:8000/api/reports/sales-by-client/pdf" target="_blank" rel="noopener noreferrer">Ventas por Cliente</a>
              </li>
            </ul>
          </li>
        </div>
      </nav>

      <div className='container'>
        <Routes>
          <Route path='/products' element={ <Products />} />
          <Route path='/products/create' element={ <AddProducts />} />
          <Route path='/products/edit/:id' element={ <EditProducts />} />

          <Route path='/clients' element={ <Clients />} />
          <Route path='/clients/create' element={ <AddClients />} />
          <Route path='/clients/edit/:id' element={ <EditClients />} />
          
          <Route path='/sales' element={ <Sales />} />
          <Route path='/sales/create' element={ <AddSales />} />
          <Route path='/sales/edit/:id' element={ <EditSales />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;