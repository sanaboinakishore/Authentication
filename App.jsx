import react,{useState} from "react"
import { BrowserRouter,Routes,Route } from "react-router-dom"
import Navbar from "./Logg_nav";
import Login from "./Loginn";
import Dashboard from "./LogG_dash";
import Signup from "./Logg_signup";
import "./App.css"


function App(){
  const[user,setUser]=useState(null);
  return(
    <BrowserRouter>
    <Navbar/>

    <Routes>
      <Route path="/" element={<Login setUser={setUser}/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/dashboard" element={<Dashboard user={user}/>}/>
    </Routes>
    </BrowserRouter>
  )
}
export default App;