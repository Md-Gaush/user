
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Users from "./pages/Users"
import UserDetails from "./pages/UserDetails"

function App() {
  return (
   <>
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Users/>}/>
    <Route path='/details/:id' element={<UserDetails/>}/>
    </Routes>
   </BrowserRouter>
   </>
  )
}

export default App
