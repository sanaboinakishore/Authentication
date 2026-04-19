import React,{useState}from "react";
import { useNavigate } from "react-router-dom";


function Login({setUser}){
    const [username,setUsername]=useState("");
    const [password,setPassword]=useState("");
    const navigate=useNavigate();
    const handlelogin=(e)=>{
        e.preventDefault();
        let storedUser=JSON.parse(localStorage.getItem("user"));
        if(
            storedUser &&
            username===storedUser.username &&
            password===storedUser.password
        ){
            setUser(username);
            navigate("/dashboard");
        }else{
            alert("invalid details");
        }
    };
    return(
        <form onSubmit={handlelogin}>
            <h2>Login</h2>
            <input type="text" placeholder="username" onChange={(e)=> setUsername(e.target.value)}/><br/>
            <input type="password" placeholder="password" onChange={(e)=> setPassword(e.target.value)}/><br/>
            <button type="submit">Login</button>
        </form>
    );
}
export default Login