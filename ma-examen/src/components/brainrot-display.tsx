import {  useParams } from "react-router";
import { useBrainrotById } from "../hooks/useBrainrotById";
import Spinner from "./spinner";
import NotFound from "../public/not-found";


const BrainrotDisplay = () => {
    const { id } = useParams<{ id: string }>()
    const { brainrot, isLoading, error } = useBrainrotById({ id: Number(id) })
    if(isLoading){
        return<Spinner/>
    }
    if (error  || !brainrot) {
        return (
        <div className="container mt-5">
            <NotFound/>
        </div>
        )
    }
    return (
        <div className="row justify-content-center">
            <div className="card mb-3" style={{ maxWidth: "70%" }}> 
            <div className="row g-0">
                <div className="col-md-6 d-flex justify-content-center p-0">
                    <img 
                        src={brainrot.imagen} 
                        alt={brainrot.nombre} 
                        className="img-fluid rounded-start"
                    />
                </div>

                <div className="col-md-6">
                    <div className="card-body">
                        <h3 className="card-title">{brainrot.nombre}</h3>
                        <p className="card-text text-muted">{brainrot.descripcion}</p>
                        
                        <p className="card-text"><strong>Origen:</strong> 
                            <br />{brainrot.origen}</p>
                        <p className="card-text">
                            <strong>Popularidad:</strong> 
                            <br />{brainrot.popularidad}
                        </p>

                        <h3 className="mt-3">Memes populares:</h3>
                        <div>
                            {brainrot.memes && brainrot.memes.map((meme, index) => (
                                <span key={index} className="badge bg-primary me-2">{meme}</span>
                            ))}
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
        </div>
        
    )
}

export default BrainrotDisplay
