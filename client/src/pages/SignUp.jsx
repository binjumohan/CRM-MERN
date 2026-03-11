import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const SignUp = () => {

const [data,setData]=useState({
username:"",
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
"http://localhost:5000/users/register",
data
)

alert("Registration Successful")

navigate("/login")

}
catch(error){

console.log(error.response?.data)

alert("Signup failed")

}

}

return(

<div className="container mt-5">

<h2>Create Account</h2>

<form onSubmit={handleSubmit}>

<input
className="form-control mb-3"
name="username"
placeholder="Username"
onChange={handleChange}
/>

<input
className="form-control mb-3"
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

<button className="btn btn-success">Sign Up</button>

</form>

</div>

)

}

export default SignUp