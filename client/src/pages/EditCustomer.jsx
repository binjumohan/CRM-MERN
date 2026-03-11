import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate, useParams } from "react-router-dom"

const EditCustomer = () => {

const [data,setData] = useState({
name:"",
email:"",
phone:""
})

const {id} = useParams()
const navigate = useNavigate()

// fetch customer details
useEffect(()=>{
getCustomer()
},[])

const getCustomer = async () => {

try{

const response = await axios.get(
`http://localhost:5000/customers/${id}`,
{withCredentials:true}
)

setData(response.data.data)

}

catch(error){
console.log(error)
}

}

// handle input change
const handleChange = (e) => {
setData({...data,[e.target.name]:e.target.value})
}

// update customer
const handleSubmit = async (e) => {

e.preventDefault()

try{

await axios.patch(
`http://localhost:5000/customers/${id}`,
data,
{withCredentials:true}
)

alert("Customer Updated")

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

<h2 className="text-center mb-4">Edit Customer</h2>

<div className="card p-4 shadow">

<form onSubmit={handleSubmit}>

<input
className="form-control mb-3"
name="name"
value={data.name}
onChange={handleChange}
placeholder="Name"
/>

<input
className="form-control mb-3"
name="email"
value={data.email}
onChange={handleChange}
placeholder="Email"
/>

<input
className="form-control mb-3"
name="phone"
value={data.phone}
onChange={handleChange}
placeholder="Phone"
/>

<button className="btn btn-primary w-100">
Update Customer
</button>

</form>

</div>

</div>

</div>

</div>

)

}

export default EditCustomer