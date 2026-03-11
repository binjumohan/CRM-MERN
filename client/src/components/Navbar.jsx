import { Link, useNavigate } from "react-router-dom"
import axios from "axios"

const Navbar = () => {

const navigate = useNavigate()

const isLoggedIn = localStorage.getItem("isLoggedIn")

const handleLogout = async () => {

try{

await axios.get(
"http://localhost:5000/users/logout",
{withCredentials:true}
)

localStorage.removeItem("isLoggedIn")

navigate("/login")

}

catch(error){
console.log(error)
}

}

return(

<nav className="navbar navbar-expand-lg navbar-dark bg-primary">

<div className="container">

<Link className="navbar-brand" to="/">CRM System</Link>

{/* TOGGLER BUTTON */}
<button
className="navbar-toggler"
type="button"
data-bs-toggle="collapse"
data-bs-target="#navbarNav"
>
<span className="navbar-toggler-icon"></span>
</button>

{/* COLLAPSE SECTION */}
<div className="collapse navbar-collapse" id="navbarNav">

<ul className="navbar-nav ms-auto">

<li className="nav-item">
<Link className="nav-link" to="/">Home</Link>
</li>

{isLoggedIn && (

<li className="nav-item">
<Link className="nav-link" to="/customers">Customers</Link>
</li>

)}

{!isLoggedIn ? (

<>

<li className="nav-item">
<Link className="nav-link" to="/login">Login</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/signup">Signup</Link>
</li>

</>

) : (

<li className="nav-item">

<button
className="btn btn-light ms-lg-3 mt-2 mt-lg-0"
onClick={handleLogout}
>

Logout

</button>

</li>

)}

</ul>

</div>

</div>

</nav>

)

}

export default Navbar