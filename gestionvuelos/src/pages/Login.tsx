import Container from "react-bootstrap/Container"
import Form from "react-bootstrap/Form"
import Button from "react-bootstrap/Button"
import Alert from "react-bootstrap/Alert"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {api} from "../api"

export default function Login(){
    const [username, setUsername]=useState("")
    const [password, setPassword]=useState("")
    const [success, setSucess]=useState(false)
    const [error, setError]=useState(false)
    const navigate=useNavigate();

    const submit=async (e:React.FormEvent)=>{
        e.preventDefault();

        try{
            const {data}=await api.post("/dorado/login",{
                username, password
            })
            setSucess(true)
            navigate('/panel')
        }catch{
            setError(true)
            setTimeout(()=>{
                setError(false)
            },2000)
        }   
      
    }

    return(
     <div className="d-flex justify-content-center align-items-center vh-100">
        <Container style={{ maxWidth: "400px" }}>
            <Form onSubmit={submit}>
            {success && (
                <Alert variant="primary" className="text-center">
                ¡Te has logeado correctamente!
                </Alert>
            )}

            {error && (
                <Alert variant="danger" className="text-center">
                ¡Contraseña o usuario inválido!
                </Alert>
            )}

            <h2 className="text-center mb-3">Login</h2>
            <p className="text-center">¡Bienvenido!</p>

            <Form.Group className="mb-3">
                <Form.Control type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Nombre de usuario:"/>
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña:"/>
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100" >
                Enviar
            </Button>
            </Form>

            <div className="text-center mt-3">
            <span className="me-2">¿No tienes cuenta?</span>
            <Button variant="link" onClick={() => navigate("/register")}>
                Regístrate
            </Button>
            </div>
        </Container>
        </div>


    )
}