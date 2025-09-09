import Navbare from "../components/Nabvar"
import Container from "react-bootstrap/Container"
import Button from "react-bootstrap/Button"
import Form from "react-bootstrap/Form"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import {api} from "../api"


export default function CrearPasajero(){
    const [datavuelo, setDataVuelo]=useState<any[]>([])
    const [id, setId]=useState("")
    const [nombre, setNombres]=useState("")
    const [apellidos, setApellidos]=useState("")
    const [email, setEmail]=useState("")
    const [telefono, setTelefono]=useState("")
    const [codvuelo, setCodvuelo]=useState("")
    const [foto, setFoto]=useState("")
    const navigate=useNavigate()

    useEffect(()=>{
        const axiosData= async()=>{
            try{
                const {data}=await api.get("/dorado/vuelos/consultar")
                setDataVuelo(data.vuelo)
            }catch(err){
                console.log("Error al consultar vuelos",err)
            }
            
        }
        
        axiosData();
    },[])

    const submit=async(e:React.FormEvent)=>{
        e.preventDefault()
        
        try{
            await api.post("/dorado/pasajeros/crear",{
                id,nombre,apellidos, email,telefono,codvuelo,foto
            })
            alert("guardado correctamente el pasajero")
        }catch{
            alert("intenta nuevamente")
        }
    }
    
    return(
        <div>
            <Navbare></Navbare>
            <Container className="d-flex justify-content-between">
                <h3>Crear Pasajero - Formulario de Registro</h3>
                <Button onClick={()=>navigate("/panel")}>Volver</Button>
            </Container>
            <Form onSubmit={submit}>
            <Container className="d-flex justify-content-between gap-3 mb-3">
                <div className="flex-fill">
                    <label className="form-label">Identificación</label>
                    <Form.Control type="text" placeholder="Escribe..." value={id} onChange={(e)=>setId(e.target.value)}/>
                </div>

                <div className="flex-fill">
                    <label className="form-label">Nombres:</label>
                    <Form.Control type="text" placeholder="Escribe..." value={nombre} onChange={(e)=>setNombres(e.target.value)}/>
                </div>

                <div className="flex-fill">
                    <label className="form-label">Apellidos:</label>
                    <Form.Control type="text" placeholder="Escribe..." value={apellidos} onChange={(e)=>setApellidos(e.target.value)}/>
                </div>
            </Container>

            <Container className="d-flex justify-content-between gap-3 mb-3">
                <div className="flex-fill">
                    <label className="form-label">Email:</label>
                    <Form.Control type="text" placeholder="Escribe..." value={email} onChange={(e)=>setEmail(e.target.value)}/>
                </div>

                <div className="flex-fill">
                    <label className="form-label">Telefono:</label>
                    <Form.Control type="text" placeholder="Escribe..." value={telefono} onChange={(e)=>setTelefono(e.target.value)} />
                </div>

                <div className="flex-fill">
                    <label className="form-label">Vuelo:</label>
                    <Form.Select value={codvuelo} onChange={(e)=>setCodvuelo(e.target.value)}>
                    <option>Seleciona una</option>
                    {datavuelo.map((vuelo,i)=>(
                        <option value={vuelo.codvuelo}>{vuelo.codvuelo}</option>
                    ))}
                    
                    </Form.Select>
                </div>
            </Container>

            <Container className="mb-3 w-25 justify-content-start d-flex">
                <div className="d-flex w-70">
                    <Form.Control type="file" accept="image/*" value={foto} onChange={(e)=>setFoto(e.target.value)}/>
                </div>
                
            </Container>

            <Container >
                <Button type="submit" >Registrar</Button>
            </Container>
            </Form>


        </div>
    )
}