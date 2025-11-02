import { Outlet } from "react-router"
import MainNavbar from "../components/main-navbar"

const MainLayout = () => {
  return (
    <div>
      <div className="pt-3 pb-3 container-fluid d-flex align-items-start">
        <h1>BrainrotPedia</h1>
        <div className="mx-auto">
          <MainNavbar/>
        </div>
        <div style={{minWidth: '150px'}}>
          JeFra TaMa
        </div>
      </div>
      <div>
        
      </div>
    
      <Outlet/>
    </div>
  )
}

export default MainLayout
