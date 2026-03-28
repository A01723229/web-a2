import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './views/Login'
import Profile from './views/Profile'
import ResponsiveAppBar from './components/AppBar'
import LoginOverlay from './components/Overlay'
import { AuthProvider, useAuth } from './context/AuthContext'

function AppContent() {
  const { isLoggedIn, login } = useAuth()
  return (
    <BrowserRouter>
      {isLoggedIn && <ResponsiveAppBar />}
      {!isLoggedIn && <LoginOverlay />}
      <Routes>
        <Route path='/' element={<Profile />} />
        <Route path='/login' element={<Login onSuccess={login} />} />
      </Routes>
    </BrowserRouter>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App