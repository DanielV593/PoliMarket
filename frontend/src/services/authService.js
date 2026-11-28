import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../firebase';

const mensajes = {
  'auth/email-already-in-use': 'Ya existe una cuenta con este correo.',
  'auth/email-not-verified': 'Tu cuenta aún no está activa. Te enviamos un correo de verificación.',
  'auth/invalid-credential': 'Correo o contraseña incorrectos.',
  'auth/invalid-email': 'El correo electrónico no es válido.',
  'auth/missing-password': 'Escribe tu contraseña.',
  'auth/network-request-failed': 'No se pudo conectar. Revisa tu conexión e inténtalo de nuevo.',
  'auth/too-many-requests': 'Demasiados intentos. Espera un momento y vuelve a intentarlo.',
  'auth/user-not-found': 'No existe una cuenta con este correo.',
  'auth/weak-password': 'La contraseña debe tener al menos 8 caracteres.',
  'auth/wrong-password': 'Correo o contraseña incorrectos.',
};

export const traducirErrorAuth = (error) =>
  mensajes[error?.code] ?? 'Ocurrió un error. Inténtalo de nuevo.';

export const registrarUsuario = async ({ nombre, email, password }) => {
  const credencial = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credencial.user, { displayName: nombre.trim() });
  await sendEmailVerification(credencial.user);
  await signOut(auth);
  return credencial.user;
};

export const iniciarSesion = async ({ email, password }) => {
  const credencial = await signInWithEmailAndPassword(auth, email, password);
  if (!credencial.user.emailVerified) {
    await sendEmailVerification(credencial.user);
    await signOut(auth);
    const error = new Error('Correo sin verificar');
    error.code = 'auth/email-not-verified';
    throw error;
  }
  return credencial.user;
};

export const reenviarVerificacion = async ({ email, password }) => {
  const credencial = await signInWithEmailAndPassword(auth, email, password);
  await sendEmailVerification(credencial.user);
  await signOut(auth);
};

export const restablecerPassword = async (email) => {
  await sendPasswordResetEmail(auth, email);
};

export const cerrarSesion = () => signOut(auth);
