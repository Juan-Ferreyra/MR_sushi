// ===== Autenticación simulada (sin backend) =====
// Guarda los usuarios registrados y la sesión activa en localStorage.
// El día que tengan un backend real, solo hay que reemplazar estas funciones
// por llamadas a la API (fetch a /api/login, /api/register, etc.) — el resto
// del código (AuthPopup, Header, App) no tendría que cambiar casi nada.
 
const KEY_USUARIOS = "mrsushi_usuarios";
const KEY_SESION = "mrsushi_sesion";
 
const obtenerUsuarios = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY_USUARIOS)) || [];
  } catch {
    return [];
  }
};
 
const guardarUsuarios = (usuarios) => {
  localStorage.setItem(KEY_USUARIOS, JSON.stringify(usuarios));
};
 
// ===== Registro =====
// Devuelve { ok: true, usuario } o { ok: false, error }
export const registrarUsuario = ({ nombre, email, password }) => {
  const usuarios = obtenerUsuarios();
 
  if (!nombre || !email || !password) {
    return { ok: false, error: "Completa todos los campos." };
  }
  if (password.length < 6) {
    return { ok: false, error: "La contraseña debe tener al menos 6 caracteres." };
  }
  const yaExiste = usuarios.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (yaExiste) {
    return { ok: false, error: "Ya existe una cuenta con ese correo." };
  }
 
  const nuevoUsuario = { nombre, email, password }; // ⚠️ demo: en un backend real NUNCA se guarda la contraseña en texto plano
  guardarUsuarios([...usuarios, nuevoUsuario]);
  iniciarSesionLocal(nuevoUsuario);
 
  return { ok: true, usuario: { nombre: nuevoUsuario.nombre, email: nuevoUsuario.email } };
};
 
// ===== Login =====
export const iniciarSesion = ({ email, password }) => {
  const usuarios = obtenerUsuarios();
  const usuario = usuarios.find((u) => u.email.toLowerCase() === email.toLowerCase());
 
  if (!usuario || usuario.password !== password) {
    return { ok: false, error: "Correo o contraseña incorrectos." };
  }
 
  iniciarSesionLocal(usuario);
  return { ok: true, usuario: { nombre: usuario.nombre, email: usuario.email } };
};
 
// ===== Sesión =====
const iniciarSesionLocal = (usuario) => {
  localStorage.setItem(KEY_SESION, JSON.stringify({ nombre: usuario.nombre, email: usuario.email }));
};
 
export const obtenerSesion = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY_SESION)) || null;
  } catch {
    return null;
  }
};
 
export const cerrarSesion = () => {
  localStorage.removeItem(KEY_SESION);
};