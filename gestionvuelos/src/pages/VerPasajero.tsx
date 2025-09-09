import Navbare from "../components/Nabvar"
import Container from "react-bootstrap/Container"
import Button from "react-bootstrap/Button"
import Table from "react-bootstrap/Table"
import { useNavigate, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import {api} from "../api"



export default function VerPasajero(){
    //const [codvuelo,setCodvuelo]=useState("")
    const [pasajero, setPasajeros]=useState<any[]>([])
    const {id}=useParams<{id:string}>();
    const navigate=useNavigate()

    useEffect(()=>{
        

        axiosPasajero();
    },[])

    const axiosPasajero=async()=>{
            try{
            const {data}=await api.get(`/dorado/pasajeros/consultar/${id}`,)
            setPasajeros(data.equipo)
            }catch{
                alert("no ha podido encontrar nada")
            }
        }
    

    const eliminarPasajero=async(idP:string)=>{
        try{
            await api.delete(`/dorado/pasajeros/eliminar/${idP}`)
            alert("eliminado correctamente")
            axiosPasajero()
            navigate(`/ver-pasajero/${id}`)
        }catch{
            alert("no se ha podido eliminar, intenta nuevamente")
        }
    }

    return(
        <div>
            <Navbare></Navbare>
            <Container className="d-flex justify-content-between mb-3">
                <h3>Listado Pasajeros - Vuelo codvuelo -destino</h3>
                <Button onClick={()=>navigate("/panel")}>Volver</Button>
            </Container>

             <Container>
                <Table>
                    <thead>
                        <tr>
                            <th>IDENTIFICACIÓN</th>
                            <th>NOMBRES</th>
                            <th>APELLIDOS</th>
                            <th>EMAIL</th>
                            <th>TELEFONO</th>
                            <th>CANCELAR VUELO</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pasajero.map((pasaje)=>(
                            <tr id={`${pasaje.id}`}>
                                <td >{pasaje.id}</td>
                                <td>{pasaje.nombre}</td>
                                <td>{pasaje.apellidos}</td>
                                <td>{pasaje.email}</td>
                                <td>{pasaje.telefono}</td>
                                <td><Button onClick={()=>eliminarPasajero(pasaje.id)}>Eliminar</Button></td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Container>

        </div>

    )
}