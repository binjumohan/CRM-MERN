import {Routes,Route} from "react-router-dom"

import Navbar from "./components/Navbar"
import ProtectedRoutes from "./components/ProtectedRoutes"

import Home from "./pages/Home"
import Login from "./pages/Login"
import SignUp from "./pages/SignUp"
import Customers from "./pages/Customers"
import AddCustomer from "./pages/AddCustomer"
import EditCustomer from "./pages/EditCustomer"

function App(){

return(

<div>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/signup" element={<SignUp/>}/>

<Route
path="/customers"
element={
<ProtectedRoutes>
<Customers/>
</ProtectedRoutes>
}
/>

<Route
path="/addCustomer"
element={
<ProtectedRoutes>
<AddCustomer/>
</ProtectedRoutes>
}
/>

<Route
path="/editCustomer/:id"
element={
<ProtectedRoutes>
<EditCustomer/>
</ProtectedRoutes>
}
/>

</Routes>

</div>

)

}

export default App