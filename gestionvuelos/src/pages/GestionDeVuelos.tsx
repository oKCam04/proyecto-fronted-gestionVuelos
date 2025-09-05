import  Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container"
import  Button  from "react-bootstrap/Button";
import {api} from '../api'
import { useNavigate } from "react-router-dom";
import Table from "react-bootstrap/Table"
import { useEffect, useState } from "react";
export default function GestionVuelos(){
    const [vuelo, setVuelos]=useState<any[]>([])
    const navigate=useNavigate()
    const logout=async()=>{
        try{
            await api.get("/dorado/logout")
            navigate('/')

        }catch{
            alert("Error intenta nuevamente")
        }
    }

    useEffect(()=>{
        const fetchVuelos=async()=>{
            try{
                const {data}=await api.get("/dorado/vuelos/consultar");
                console.log(data)
                setVuelos(data.vuelo)

            }catch(err){
                console.log("Error al consultar vuelos",err)
            }
        }

        fetchVuelos()
    },[])

    return(
        <div>
            <Navbar>
                <Container>
                    <Navbar.Brand>Panel de administración</Navbar.Brand>
                    <Button onClick={logout}>Cerrar Sesión</Button>
                </Container>
            </Navbar>

            <Container className="d-flex justify-content-between">
                <div>
                    <h4>Gestión de vuelos</h4>
                </div>
                <div className="d-flex gap-5">
                    <Button>Crear Pasajero +</Button>
                    <Button>Crear Vuelos +</Button>
                </div>
            </Container>
            <br />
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
                                <td>{vuelo.horallegada}</td>
                                <td>{vuelo.horasalida}</td>
                                <td>{vuelo.tiempovuelo}</td>
                                <td><Button>Editar</Button></td>
                                <td><Button>Ver Pasajero</Button></td>
                            </tr>

                        ))}
                    </tbody>
                </Table>
            </Container>
        </div>
    )
}