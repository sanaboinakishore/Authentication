import react,{useState} from "react";
import { useNavigate } from "react-router-dom";

function Signup(){
    const[username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    const navigate=useNavigate();
    const handleSignup=(e)=>{
        e.preventDefault();
        const user={username,password};
        localStorage.setItem("user",JSON.stringify(user));
        alert("signup successful");
        navigate("/");
    };
    return(
        
        <form onSubmit={handleSignup}>
            <h1>Signup</h1>
            <input type="text" placeholder="username" onChange={(e)=>setUsername(e.target.value)}/>
            <input type="password" placeholder="password" onChange={(e)=>setPassword(e.target.value)}/>
            <button type="submit">signup</button>
        </form>
    );
}
export default Signup;