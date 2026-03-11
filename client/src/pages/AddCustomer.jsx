import {useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"

const AddCustomer = () => {

const [data,setData]=useState({
name:"",
email:"",
phone:""
})

const navigate = useNavigate()

const handleChange = (e) => {
setData({...data,[e.target.name]:e.target.value})
}

const handleSubmit = async (e) => {

e.preventDefault()

try{

await axios.post(
"http://localhost:5000/customers",
data,
{withCredentials:true}
)

alert("Customer Added")

navigate("/customers")

}

catch(error){
console.log(error)
}

}

return(

<div className="container mt-5">

<div className="row justify-content-center">

<div className="col-12 col-md-8 col-lg-6">

<h2 className="text-center mb-4">Add Customer</h2>

<div className="card p-4 shadow">

<form onSubmit={handleSubmit}>

<input
className="form-control mb-3"
name="name"
placeholder="Customer Name"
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
name="phone"
placeholder="Phone"
onChange={handleChange}
/>

<button className="btn btn-success w-100">
Add Customer
</button>

</form>

</div>

</div>

</div>

</div>

)

}

export default AddCustomer