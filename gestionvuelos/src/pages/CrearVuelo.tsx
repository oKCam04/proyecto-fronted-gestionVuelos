import  Container from "react-bootstrap/Container";
import Navbare from "../components/Nabvar";
import Button from "react-bootstrap/Button"
import Form from "react-bootstrap/Form"
import { useState, useEffect } from "react";
import {api} from "../api"
import { useNavigate } from "react-router-dom";

export default function CrearVuelo(){
    const [codaerolinea, setAerolinea]=useState("")
    const [salaabordaje, setSalaabordaje]=useState("")
    const [coddestino, setDestino]=useState("")
    const [horasalida, setHorasalida]=useState("")
    const [horallegada, setHorallegada]=useState("")
    const navigate=useNavigate()
    
    const submit=async(e:React.FormEvent)=>{
        e.preventDefault();
        try{
            api.post("/dorado/vuelos/crear",{
                coddestino,codaerolinea,salaabordaje,horasalida,horallegada
            })
            alert("creado correctamente")
            navigate("/panel")

        }catch{
            alert("intenta de nuevo")
        }
    }
    
    return(
        <div>
            <Navbare></Navbare>
            <Container className="d-flex justify-content-between">
                <h3>Crear Vuelo - Formulario de Registro</h3>
                <Button onClick={()=>navigate("/panel")}>Volver</Button>
            </Container>
            <Form onSubmit={submit}>
            <Container className="d-flex justify-content-between gap-3">
                <div className="flex-fill">
                    <label className="form-label">Aerolínea:</label>
                    <Form.Select value={codaerolinea} onChange={(e)=>setAerolinea(e.target.value)}>
                        <option value="">Seleciona una</option>
                        <option value="1">Avianca</option>
                        <option value="2">SATENA</option>
                        <option value="3">Wingo</option>
                        <option value="4">LATAM</option>
                        <option value="5">Ultra Air</option>
                        <option value="6">EASYFLY</option>
                    </Form.Select> 
                </div>
                <div className="flex-fill">
                    <label className="form-label">Sala de abordaje:</label>
                    <Form.Select value={salaabordaje} onChange={(e)=>setSalaabordaje(e.target.value)} >
                        <option value="">Seleciona una</option>
                        <option value="B19">B19</option>
                        <option value="B10">B10</option>
                        <option value="C15">C15</option>
                        <option value="L32">L32</option>
                        <option value="D19">D19</option>
                    </Form.Select>
                </div>
            </Container>
            
            <Container className="d-flex justify-content-between gap-3 mb-3">
                <div className="flex-fill">
                    <label className="form-label">Destino</label>
                    <Form.Select value={coddestino} onChange={(e)=>setDestino(e.target.value)}>
                        <option value="">Seleciona una</option>
                        <option value="1">Armenia</option>
                        <option value="2">Barranquilla</option>
                        <option value="3">Cali</option>
                        <option value="4">Cartagena</option>
                        <option value="5">Medellín</option>
                        <option value="6">Santa Marta</option>
                        <option value="7">San Andrés Isla</option>
                    </Form.Select>
                </div>

                <div className="flex-fill">
                    <label className="form-label">Hora de salida:</label>
                    <Form.Control type="time" value={horasalida} onChange={(e)=>setHorasalida(e.target.value)} />
                </div>

                <div className="flex-fill">
                    <label className="form-label">Hora de llegada:</label>
                    <Form.Control type="time" value={horallegada} onChange={(e)=>setHorallegada(e.target.value)} />
                </div>
            </Container>
            
            <Container>
                <Button type="submit">Registrar</Button>
            </Container>
            </Form>
        </div>
    )
}