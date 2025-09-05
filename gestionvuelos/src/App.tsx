import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login"
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import GestionVuelos from './pages/GestionDeVuelos';
function App() {


  return (
    <>
      <Router>
          <Routes>
              <Route path='/' element={<Login/>} />
              <Route path='/register' element={<Register/>}  />
              <Route path='/panel' element={<GestionVuelos/>}  />
              <Route path='*' element={<NotFound/>}/>
          </Routes>
      </Router>
    </>
  )
}

export default App
