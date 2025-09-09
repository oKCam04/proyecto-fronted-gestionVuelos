import { useNavigate, useParams } from "react-router-dom"
import Navbare from "../components/Nabvar"
import Container from "react-bootstrap/Container"
import Button from "react-bootstrap/Button"
import Form from "react-bootstrap/Form"
import { useEffect, useState } from "react"
import {api} from "../api"

export default function EditarVuelo(){
    const [codvuelo, setCodvuelo]=useState("")
    const [codaerolinea,setCodaerolinea]=useState("")
    const [salaabordaje, setSalaabordaje]=useState("")
    const [coddestino, setCoddestino]=useState("")
    const [horasalida,setHorasalida]=useState("")
    const [horallegada,setHorallegada]=useState("")
    const {id}=useParams()
    const navigate=useNavigate();
    const axiosVuelo=async()=>{
            try{
                const {data}= await api.get(`/dorado/vuelos/traer/${id}`)
                setCodvuelo(data[0].codvuelo)
                setCodaerolinea(data[0].codaerolinea)
                setSalaabordaje(data[0].salaabordaje)
                setCoddestino(data[0].coddestino)
            }catch{
                alert("Inicia Sesión nuevamente")
        }
    }
    useEffect(()=>{
        axiosVuelo()
    },[])

    const editarVuelo=async()=>{
        try{
            api.patch(`/dorado/vuelos/editar/${id}`,{
                horasalida, horallegada
            })
            alert("Registro exitoso")
            navigate("/panel")
        }catch{
            alert("intenta nuevamente")
        }
    }
    return(
        <div>
            <Navbare></Navbare>
            <Container className="d-flex justify-content-between">
                <h3>Actualizar Vuelo - Formulario de Edición</h3>
                <Button onClick={()=>navigate("/panel")}>Volver</Button>
            </Container>
            <Form onSubmit={editarVuelo}>
            <Container className="d-flex justify-content-between gap-3 mb-3">
                <div className="flex-fill">
                    <label className="form-label">Código de vuelo:</label>
                    <Form.Control type="text" value={codvuelo} disabled/>
                </div>

                <div className="flex-fill">
                    <label className="form-label">Aerolínea:</label>
                    <Form.Control type="text" value={codaerolinea}  disabled/>
                </div>

                <div className="flex-fill">
                    <label className="form-label">Sala de abordaje:</label>
                    <Form.Control type="text" value={salaabordaje} disabled/>
                </div>
            </Container>
            <Container className="d-flex justify-content-between gap-3 mb-3">
                <div className="flex-fill">
                    <label className="form-label">Destino:</label>
                    <Form.Control type="text" value={coddestino} disabled/>
                </div>

                <div className="flex-fill">
                    <label className="form-label">Hora de Salida:</label>
                    <Form.Control type="Time" value={horasalida} onChange={(e)=>setHorasalida(e.target.value)}/>
                </div>

                <div className="flex-fill">
                    <label className="form-label">Hora llegada:</label>
                    <Form.Control type="Time" value={horallegada} onChange={(e)=>setHorallegada(e.target.value)} />
                </div>
            </Container>

            <Container>
                <Button type="submit">Registrar</Button>
            </Container>
            </Form>
        </div>
    )
}