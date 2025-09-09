import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login"
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import GestionVuelos from './pages/GestionDeVuelos';
import CrearVuelo from './pages/CrearVuelo';
import CrearPasajero from './pages/CrearPasajero';
import EditarVuelo from './pages/EditarVuelo';
import VerPasajero from './pages/VerPasajero';
function App() {


  return (
    <>
      <Router>
          <Routes>
              <Route path='/' element={<Login/>} />
              <Route path='/register' element={<Register/>}  />
              <Route path='/panel' element={<GestionVuelos/>}  />
              <Route path='/crear-vuelo' element={<CrearVuelo/>} />
              <Route path='/crear-pasajero' element={<CrearPasajero/>} />
              <Route path='/editar-vuelo/:id' element={<EditarVuelo/>} />
              <Route path='/ver-pasajero/:id' element={<VerPasajero/>} />
              <Route path='*' element={<NotFound/>}/>
              
          </Routes>
      </Router>
    </>
  )
}

export default App
