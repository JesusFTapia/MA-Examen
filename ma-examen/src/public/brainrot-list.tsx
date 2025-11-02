import { useState } from "react";
import BrainrotCard from "../components/brainrot-card";
import Spinner from "../components/spinner";
import { useAllBrainrots } from "../hooks/useAllBrainRots.ts";
import type { Brainrot } from "../interfaces/brainrot.interface";


const BrainrotList = () => {
  console.log("Estas en la lista")
  const [brainrotWanted, setBrainrotWanted] = useState<string>("")
  const {brainrots, isLoading, error}= useAllBrainrots()
  if(isLoading){
    return <Spinner/>
  }
  if(error){
    console.log("Hubo un error al consultar los brainrots")
    return(
      <div className="container mt-5">
        <p>Hubo un error al obtener los brainrots!!</p>
      </div>
    )
  }
  if (!brainrots || brainrots.length === 0) {
        return (
            <div className="container mt-5">
                <p>No se encontraron Brainrots.</p>
            </div>
        );
    }
  
  const filteredBrainrots = brainrots.filter((brainrot) => 
    brainrot.nombre.toLowerCase().includes(brainrotWanted.toLowerCase()) ||
    brainrot.descripcion.toLowerCase().includes(brainrotWanted.toLowerCase()) ||
    brainrot.origen.toLowerCase().includes(brainrotWanted.toLowerCase())
  )
  
  return (
    <div className="container">
      <div className="text-center mb-4">
        <h1 className="display-4 fw-bold">Personajes de Brainrot</h1>
        <p className="lead text-muted">Los personajes más populares de internet</p>
      </div>

      <div className="row justify-content-center mb-4">
        <div className="col-lg-6 col-md-8">
          <div className="input-group input-group-lg shadow-sm">
            <span className="input-group-text bg-white border-end-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-search text-muted" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
              </svg>
            </span>
            <input
              type="text"
              className="form-control border-start-0 ps-0"
              placeholder="Buscar por nombre, descripción u origen..."
              value={brainrotWanted}
              onChange={(e) => setBrainrotWanted(e.target.value)}
            />
            {brainrotWanted && (
              <button 
                className="btn btn-outline-secondary" 
                type="button"
                onClick={() => setBrainrotWanted("")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-x-lg" viewBox="0 0 16 16">
                  <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="row justify-content-center g-4">
        {filteredBrainrots.length > 0 ? (
          filteredBrainrots.map((brainrot: Brainrot) => (
            <div className="col-xl-4 col-lg-4 col-md-6 col-sm-12" key={brainrot.id}>
              <BrainrotCard brainrot={brainrot}/>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <h5 className="text-muted">No se encontraron resultados para "{brainrotWanted}"</h5>
            <img 
            src="src\assets\imgs\tumtumtumsahur_dudando.png"
            className=""
            style={{
                height: "18rem"
            }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default BrainrotList
