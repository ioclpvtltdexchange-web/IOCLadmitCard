import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from './Pages/Login'
import AdmitCard from './Pages/AdmitCard'
import PrivateRoute from './PrivateRoute'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <AdmitCard />
          </PrivateRoute>
        }
      />
    </Routes>
  )
}

export default App
