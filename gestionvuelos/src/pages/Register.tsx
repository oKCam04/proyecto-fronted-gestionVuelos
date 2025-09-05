import Container from "react-bootstrap/Container"
import Form from "react-bootstrap/Form"
import Button from "react-bootstrap/Button"
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register(){
    const [Nombre, setNombre]=useState("");
    const [Apellido, setApellido]=useState("");
    const [Email, setEmail]=useState("");
    const [Password, setPassword]=useState("");
    const navigate=useNavigate();

    const submit=async ()=>{

    }
    return(
        <div className="d-flex justify-content-center align-items-center vh-100">
        <Container style={{ maxWidth: "400px" }}>
            <h2 className="text-center mb-4">Register</h2>
            <Form onSubmit={submit} style={{ width: "100%" }}>
            <Form.Group className="mb-3">
                <Form.Label>Nombre</Form.Label>
                <Form.Control type="text" value={Nombre} onChange={(e) => setNombre(e.target.value)}/>
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Apellidos</Form.Label>
                <Form.Control type="text" value={Apellido} onChange={(e) => setApellido(e.target.value)}/>
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Correo</Form.Label>
                <Form.Control
                type="email"
                value={Email}
                onChange={(e) => setEmail(e.target.value)}
                
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                type="password"
                value={Password}
                onChange={(e) => setPassword(e.target.value)}
                
                />
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100" >
                Registrar
            </Button>

            <div className="text-center mt-3">
                <span className="me-2">¿Ya te registraste?</span>
                <Button variant="link" onClick={() => navigate("/")}>
                Inicia Sesión
                </Button>
            </div>
            </Form>
        </Container>
        </div>

    )
}