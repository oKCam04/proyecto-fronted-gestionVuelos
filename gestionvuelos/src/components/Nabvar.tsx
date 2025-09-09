import  Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container"
import  Button  from "react-bootstrap/Button";
import {api} from '../api'
import { useNavigate } from "react-router-dom";

export default function Navbare(){
    const navigate=useNavigate()
    const logout=async()=>{
            try{
                await api.get("/dorado/logout")
                navigate('/')
    
            }catch{
                alert("Error intenta nuevamente")
            }
        }

    return(
        <div>
            <Navbar className="bg-info mb-3">
                <Container>
                    <Navbar.Brand>Panel de administración</Navbar.Brand>
                    <Button className="btn btn-dark" onClick={logout}>Cerrar Sesión</Button>
                </Container>
            </Navbar>
        </div>
    )
}