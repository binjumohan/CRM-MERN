import React from "react"
import { Link } from "react-router-dom"

const Home = () => {

return (

<div className="container mt-5">

<div className="row justify-content-center">

<div className="col-12 col-md-10 col-lg-8">

<div className="card shadow p-5 text-center">

<h1 className="mb-4">
Customer Relationship Management System
</h1>

<p className="lead">
This CRM application is built using the MERN Stack 
(MongoDB, Express, React, Node.js).
</p>

<div className="mt-4 d-flex flex-column flex-md-row justify-content-center gap-3">

<Link to="/login" className="btn btn-primary">
Login
</Link>

<Link to="/signup" className="btn btn-success">
Register
</Link>

</div>

</div>

</div>

</div>

</div>

)

}

export default Home