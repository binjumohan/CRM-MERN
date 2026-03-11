import {useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"

const Login = () => {

const [data,setData]=useState({
email:"",
password:""
})

const navigate=useNavigate()

const handleChange=(e)=>{
setData({...data,[e.target.name]:e.target.value})
}

const handleSubmit=async(e)=>{

e.preventDefault()

try{

await axios.post(
"http://localhost:5000/users/login",
data,
{withCredentials:true}
)
localStorage.setItem("isLoggedIn",true)
alert("Login Successful")

navigate("/customers")

}

catch(error){

alert("Invalid Login")

}

}

return(

<div className="container mt-5">

<h2>Login</h2>

<form onSubmit={handleSubmit}>

<input
className="form-control mb-3"
type="email"
name="email"
placeholder="Email"
onChange={handleChange}
/>

<input
className="form-control mb-3"
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
/>

<button className="btn btn-primary">Login</button>

</form>

</div>

)

}

export default Login