import {useEffect,useState} from "react"
import axios from "axios"
import {Link} from "react-router-dom"

const Customers = () => {

const [customers,setCustomers]=useState([])

useEffect(()=>{
fetchCustomers()
},[])

async function fetchCustomers(){

const res = await axios.get(
"http://localhost:5000/customers",
{withCredentials:true}
)

setCustomers(res.data)

}

async function deleteCustomer(id){

await axios.delete(
`http://localhost:5000/customers/${id}`
)

fetchCustomers()

}

return(

<div className="container mt-5">

<div className="d-flex justify-content-between align-items-center mb-3">

<h2>Customers</h2>

<Link className="btn btn-primary" to="/addCustomer">
Add Customer
</Link>

</div>

<div className="card p-3 shadow">

<div className="table-responsive">

<table className="table table-striped">

<thead className="table-dark">

<tr>
<th>Name</th>
<th>Email</th>
<th>Phone</th>
<th>Actions</th>
</tr>

</thead>

<tbody>

{customers.map((customer)=>(

<tr key={customer._id}>

<td>{customer.name}</td>
<td>{customer.email}</td>
<td>{customer.phone}</td>

<td>

<div className="d-flex flex-wrap gap-2">

<Link
className="btn btn-warning btn-sm"
to={`/editCustomer/${customer._id}`}
>
Edit
</Link>

<button
className="btn btn-danger btn-sm"
onClick={()=>deleteCustomer(customer._id)}
>
Delete
</button>

</div>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

</div>

)

}

export default Customers