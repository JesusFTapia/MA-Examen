import Spinner from "../components/spinner.tsx";
import { useStats } from "../hooks/useStats.ts";
const BrainrotStats = () => {
  console.log("Estas en la lista")

  const {stats, isLoading, error}= useStats()
  if(isLoading){
    return <Spinner/>
  }
  if(error){
    console.log("Hubo un error al consultar las estadísticas")
    return(
      <div className="container mt-5">
        <p>Hubo un error al obtener las estadísticas!!</p>
      </div>
    )
  }
  if (!stats) {
        return (
            <div className="container mt-5">
                <p>No se encontraron estadísticas.</p>
            </div>
        );
    }
  
  return (
    <div className="container ">
      <div className="row justify-content-center g-4">
        <h2><strong>Total personajes:</strong> {stats.totalPersonajes}</h2>
        <h2><strong>Total memes:</strong> {stats.totalMemes}</h2>
        <h2 className="mt-3"><strong>Origenes:</strong></h2>
        <div>
            {stats.origenes && stats.origenes.map((origen, index) => (
        <span key={index} className="badge bg-primary me-2">{origen}</span>
        ))}
        </div>
        <h2 className="mt-3"><strong>Niveles de popularidad:</strong></h2>
        <div>
            {stats.nivelesPopularidad && stats.nivelesPopularidad.map((nivel, index) => (
        <span key={index} className="badge bg-primary me-2">{nivel}</span>
        ))}
        </div>
      </div>
    </div>
  )
}

export default BrainrotStats
