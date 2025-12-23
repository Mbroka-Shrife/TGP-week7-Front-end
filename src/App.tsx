import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  

  return (
    <Router>
      <Routes>
        {/* الصفحة الافتراضية هي اللوجن */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> {/* إضافة رابط التسجيل */}
        {/* تحويل أي رابط آخر إلى اللوجن مؤقتاً */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  )
}

export default App
