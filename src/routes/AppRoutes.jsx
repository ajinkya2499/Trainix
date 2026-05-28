import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from '../pages/Admin/Dashboard'


function AppRoutes() {
  return (
    <Routes>
        <Route path='/admin' element={<Dashboard/>}  />
        <Route path='/AdminPortal' element={<h1>Admin-User</h1>}/>

        
    </Routes>

  )
}

export default AppRoutes
