import { useNavigate } from 'react-router-dom'
import { Box } from '@mui/material'
import LoginBox from '../components/LoginBox'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSuccess = () => {
    login()
    navigate('/')
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#f5f5f5',
      }}
    >
      <LoginBox onSuccess={handleSuccess} />
    </Box>
  )
}