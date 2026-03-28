import { useNavigate, useLocation } from 'react-router-dom'

export default function LoginOverlay() {
  const navigate = useNavigate()
  const location = useLocation()

  // Don't show overlay on the login page
  if (location.pathname === '/login') return null

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backdropFilter: 'blur(8px)',
      backgroundColor: 'rgba(0,0,0,0.45)',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
    }}>
      <p style={{ color: 'white', fontSize: 18, margin: 0 }}>
        Debes iniciar sesión para continuar
      </p>
      <button
        onClick={() => navigate('/login')}
        style={{
          padding: '12px 32px',
          fontSize: 16,
          fontWeight: 700,
          borderRadius: 8,
          border: 'none',
          background: 'white',
          color: '#1976d2',
          cursor: 'pointer',
        }}
      >
        Iniciar sesión
      </button>
    </div>
  )
}