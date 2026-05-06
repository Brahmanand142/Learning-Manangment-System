import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/Auth.jsx'

const RequireAuth = ({ children }) => {
    const {user} = useContext(AuthContext);
    if(!user) {
        return <Navigate to="/account/login" replace /> // replace true means it will not add the login page to the history stack, so user cannot go back to the protected page after login
    }
  return children;
}

export default RequireAuth