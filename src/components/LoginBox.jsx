import { useState } from 'react'
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
} from '@mui/material'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'

export default function LoginBox({ onSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = () => {
    setError('')
    if (username === 'admin' && password === 'admin') {
      onSuccess(username)
    } else {
      setError('Usuario o contraseña incorrectos.')
    }
  }

  return (
    <Box
      sx={{
        width: 360,
        bgcolor: 'white',
        borderRadius: 2,
        boxShadow: '0 2px 16px rgba(0,0,0,0.10)',
        p: 4,
      }}
    >
      <Typography variant="h5" fontWeight={700} textAlign="center" mb={0.5}>
        Iniciar sesión
      </Typography>
      <Typography variant="body2" color="text.secondary" textAlign="center" mb={3}>
        Ingresa tus credenciales para continuar
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <TextField
        label="Usuario"
        variant="outlined"
        fullWidth
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        sx={{ mb: 2 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <PersonOutlineIcon color="action" />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        label="Contraseña"
        variant="outlined"
        fullWidth
        type={showPassword ? 'text' : 'password'}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <LockOutlinedIcon color="action" />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword((s) => !s)} edge="end" size="small">
                {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <Button
        variant="contained"
        fullWidth
        size="large"
        onClick={handleSubmit}
        disableElevation
        sx={{ fontWeight: 700, py: 1.2 }}
      >
        Iniciar sesión
      </Button>
    </Box>
  )
}