import { useState } from 'react';
import { Link } from 'react-router-dom';
import { registrarUsuario, reenviarVerificacion, traducirErrorAuth } from '../services/authService';

const estiloInput = {
  padding: '12px',
  borderRadius: '5px',
  border: '1px solid #ccc',
  width: '100%',
  boxSizing: 'border-box',
};

const estiloBoton = {
  backgroundColor: '#ff6b6b',
  color: 'white',
  border: 'none',
  padding: '12px',
  borderRadius: '5px',
  cursor: 'pointer',
  fontWeight: 'bold',
  width: '100%',
};

const Registro = () => {
  const [formulario, setFormulario] = useState({ nombre: '', email: '', password: '', confirmacion: '' });
  const [error, setError] = useState('');
  const [cuentaCreada, setCuentaCreada] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const actualizar = (campo) => (evento) => {
    setFormulario({ ...formulario, [campo]: evento.target.value });
    setError('');
  };

  const handleRegistro = async (evento) => {
    evento.preventDefault();
    setError('');

    if (formulario.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (formulario.password !== formulario.confirmacion) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setEnviando(true);
    try {
      await registrarUsuario(formulario);
      setCuentaCreada(true);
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
      await reenviarVerificacion({ email: formulario.email, password: formulario.password });
      setError('Correo de verificación reenviado. Revisa también tu carpeta de spam.');
    } catch (err) {
      setError(traducirErrorAuth(err));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ color: '#0a3d62', textAlign: 'center', marginTop: 0 }}>
          {cuentaCreada ? '📬 Revisa tu correo' : '✨ Crear cuenta'}
        </h2>

        {cuentaCreada ? (
          <>
            <p style={{ textAlign: 'center', color: '#64748b' }}>
              Enviamos un enlace de activación a <strong>{formulario.email}</strong>. Sigue el enlace para activar tu cuenta e iniciar sesión.
            </p>
            <button type="button" onClick={handleReenviar} disabled={enviando} style={{ ...estiloBoton, backgroundColor: '#0a3d62' }}>
              {enviando ? 'Enviando...' : 'Reenviar correo'}
            </button>
            <p style={{ textAlign: 'center', marginBottom: 0 }}>
              <Link to="/login" style={{ color: '#0a3d62' }}>Ir a iniciar sesión</Link>
            </p>
          </>
        ) : (
          <form onSubmit={handleRegistro} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input
              type="text"
              placeholder="Nombre completo"
              required
              value={formulario.nombre}
              onChange={actualizar('nombre')}
              style={estiloInput}
            />
            <input
              type="email"
              placeholder="ejemplo@epn.edu.ec"
              required
              value={formulario.email}
              onChange={actualizar('email')}
              style={estiloInput}
            />
            <input
              type="password"
              placeholder="Contraseña (mínimo 8 caracteres)"
              required
              minLength={8}
              value={formulario.password}
              onChange={actualizar('password')}
              style={estiloInput}
            />
            <input
              type="password"
              placeholder="Confirmar contraseña"
              required
              minLength={8}
              value={formulario.confirmacion}
              onChange={actualizar('confirmacion')}
              style={estiloInput}
            />

            {error && <p style={{ color: '#ff6b6b', fontSize: '0.9rem', margin: 0, textAlign: 'center' }}>{error}</p>}

            <button type="submit" disabled={enviando} style={{ ...estiloBoton, opacity: enviando ? 0.7 : 1 }}>
              {enviando ? 'Creando cuenta...' : 'Crear cuenta'}
            </button>
            <p style={{ textAlign: 'center', margin: 0, fontSize: '0.9rem' }}>
              ¿Ya tienes cuenta? <Link to="/login" style={{ color: '#0a3d62' }}>Inicia sesión</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default Registro;
