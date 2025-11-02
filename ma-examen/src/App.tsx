import { Route, Routes } from "react-router"
import MainLayout from "./layouts/main-layout"
import BrainrotList from "./public/brainrot-list"
import NotFound from "./public/not-found"
import BrainrotStats from "./public/brainrot-stats"
import BrainrotDisplay from "./components/brainrot-display"

const App = () => {
  return (
    <Routes>
      <Route
      element={<MainLayout/>}>
        <Route
        index
        element={<BrainrotList/>}
        />
        <Route
        path="brainrots/:id"
        element={<BrainrotDisplay/>}
        />
        <Route
        path="stats"
        element={<BrainrotStats/>}
        />
      <Route 
        path="/404" 
        element={<NotFound/>} />
      <Route
        path="*"
        element={<NotFound/>}/>
      </Route>

    </Routes>
  )
}

export default App
