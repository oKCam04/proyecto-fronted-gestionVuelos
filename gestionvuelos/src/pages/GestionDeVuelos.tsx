
import Container from "react-bootstrap/Container"
import  Button  from "react-bootstrap/Button";
import {api} from '../api'
import { useNavigate } from "react-router-dom";
import Table from "react-bootstrap/Table"
import { useEffect, useState } from "react";
import Navbare from "../components/Nabvar";
export default function GestionVuelos(){
    const [vuelo, setVuelos]=useState<any[]>([])
    const navigate=useNavigate()
    

    useEffect(()=>{
        const fetchVuelos=async()=>{
            try{
                const {data}=await api.get("/dorado/vuelos/consultar");
                setVuelos(data.vuelo)

            }catch(err){
                console.log("Error al consultar vuelos",err)
            }
        }

        fetchVuelos()
    },[])

    return(
        <div>
            <Navbare></Navbare>
            <Container className="d-flex justify-content-between mb-3">
                <div>
                    <h4>Gestión de vuelos</h4>
                </div>
                <div className="d-flex gap-5">
                    <Button onClick={()=>navigate("/crear-pasajero")}>Crear Pasajero +</Button>
                    <Button onClick={()=>navigate("/crear-vuelo")}>Crear Vuelos +</Button>
                </div>
            </Container>
            <Container>
                <Table>
                    <thead>
                        <tr>
                            <th>COD VUELO</th>
                            <th>DESTINO</th>
                            <th>AEROLINEA</th>
                            <th>SALA</th>
                            <th>HORA SALIDA</th>
                            <th>HORA LLEGADA</th>
                            <th>TIEMPO VUELO</th>
                            <th>EDITAR</th>
                            <th>VER PASAJEROS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {vuelo.map((vuelo,i)=>(
                            <tr key={i}>
                                <td>{vuelo.codvuelo}</td>
                                <td>{vuelo.coddestino}</td>
                                <td>{vuelo.codaerolinea}</td>
                                <td>{vuelo.salaabordaje}</td>
                                <td>{vuelo.horasalida}</td>
                                <td>{vuelo.horallegada}</td>
                                <td>{vuelo.tiempovuelo}</td>
                                <td><Button onClick={()=>navigate(`/editar-vuelo/${vuelo.codvuelo}`)}>Editar</Button></td>
                                <td><Button onClick={()=>navigate(`/ver-pasajero/${vuelo.codvuelo}`)}>Ver Pasajero</Button></td>
                            </tr>

                        ))}
                    </tbody>
                </Table>
            </Container>
        </div>
    )
}