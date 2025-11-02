import { useNavigate } from "react-router";
import type { Brainrot } from "../interfaces/brainrot.interface"

interface Props{
    brainrot: Brainrot
}

const BrainrotCard = ({brainrot}: Props) => {
  const navigate = useNavigate()

  const handleViewDetails = () => {
    navigate(`/brainrots/${brainrot.id}`);
  }
  return (
    <div className="card h-100 shadow-sm border-0">
        <img 
            className="card-img-top" 
            style={{
            height: "200px", 
            objectFit: "cover",
            backgroundColor: "#f8f9fa"
            }}  src={brainrot.imagen} alt={brainrot.nombre}/>
        <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{brainrot.nombre}</h5>
        <p className="card-text text-muted flex-grow-1">{brainrot.descripcion}</p>
        <span className="badge bg-secondary mb-3 align-self-start">
            Serie {brainrot.origen}
          </span>
        
        <button 
        className="btn btn-primary w-100 mt-auto"
        onClick={handleViewDetails}>
          Ver detalles
        </button>
      </div>

    </div>
    
  )
}

export default BrainrotCard
