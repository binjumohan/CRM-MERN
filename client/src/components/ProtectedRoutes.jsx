import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Navigate } from 'react-router-dom'

const ProtectedRoutes = ({ children }) => {

    const [isAuthenticated, setAuthenticated] = useState(null)

    useEffect(() => {
        checkUser()
    }, [])

    async function checkUser() {
        try {
            await axios.get("http://localhost:5000/users/checkUser", {
                withCredentials: true
            })
            setAuthenticated(true)
        } catch (error) {
            console.log(error)
            setAuthenticated(false)
        }
    }

    if (isAuthenticated === null) {
        return <p>Checking Authentication...</p>
    }

    if (isAuthenticated === false) {
        return <Navigate to="/login" replace />
    }

    return children
}

export default ProtectedRoutes