import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  iniciarSesion,
  reenviarVerificacion,
  restablecerPassword,
  traducirErrorAuth,
} from '../services/authService';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setError('');
    setMensaje('');
    setEnviando(true);

    try {
      await iniciarSesion({ email, password });
      navigate('/dashboard');
    } catch (err) {
      setError(traducirErrorAuth(err));
    } finally {
      setEnviando(false);
    }
  };

  const handleReenviar = async () => {
    setError('');
    setEnviando(true);
    try {
      await reenviarVerificacion({ email, password });
      setMensaje('Correo de verificación reenviado. Revisa también tu carpeta de spam.');
    } catch (err) {
      setError(traducirErrorAuth(err));
    } finally {
      setEnviando(false);
    }
  };

  const handleRecuperar = async () => {
    setError('');
    if (!email) {
      setError('Escribe tu correo para recuperar la contraseña.');
      return;
    }
    try {
      await restablecerPassword(email);
      setMensaje('Te enviamos un enlace para restablecer tu contraseña.');
    } catch (err) {
      setError(traducirErrorAuth(err));
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ color: '#0a3d62', textAlign: 'center', marginTop: 0 }}>🔐 Iniciar Sesión</h2>
        <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '20px' }}>Ingresa con tu correo institucional</p>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input
            type="email"
            placeholder="ejemplo@epn.edu.ec"
            required
            value={email}
            onChange={(event) => { setEmail(event.target.value); setError(''); setMensaje(''); }}
            style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ccc' }}
          />
          <input
            type="password"
            placeholder="Tu contraseña"
            required
            value={password}
            onChange={(event) => { setPassword(event.target.value); setError(''); setMensaje(''); }}
            style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ccc' }}
          />

          {error && <p style={{ color: '#ff6b6b', fontSize: '0.9rem', margin: 0, textAlign: 'center' }}>{error}</p>}
          {mensaje && <p style={{ color: '#15803d', fontSize: '0.9rem', margin: 0, textAlign: 'center' }}>{mensaje}</p>}

          <button type="submit" disabled={enviando} style={{ backgroundColor: '#0a3d62', color: 'white', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px', opacity: enviando ? 0.7 : 1 }}>
            {enviando ? 'Verificando...' : 'Entrar a PoliMarket'}
          </button>
        </form>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginTop: '15px', fontSize: '0.9rem' }}>
          <button type="button" onClick={handleReenviar} disabled={enviando} style={{ background: 'none', border: 'none', color: '#0a3d62', cursor: 'pointer', padding: 0 }}>
            Reenviar verificación
          </button>
          <button type="button" onClick={handleRecuperar} style={{ background: 'none', border: 'none', color: '#0a3d62', cursor: 'pointer', padding: 0 }}>
            Olvidé mi contraseña
          </button>
        </div>

        <p style={{ textAlign: 'center', marginBottom: 0, fontSize: '0.9rem' }}>
          ¿No tienes cuenta? <Link to="/registro" style={{ color: '#0a3d62' }}>Regístrate</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
