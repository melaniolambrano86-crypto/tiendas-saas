// Inicio de sesión DE PRUEBA (Fase 2). No es seguro: la contraseña está visible en el código.
// En la Fase 3 se reemplaza por Firebase Authentication.
const USUARIO_DEMO = { correo: "vendedora@demo.com", clave: "demo1234" };
const CLAVE_SESION = "tiendas:sesion";

function iniciarSesion(correo, clave) {
  if (correo.trim().toLowerCase() === USUARIO_DEMO.correo && clave === USUARIO_DEMO.clave) {
    sessionStorage.setItem(CLAVE_SESION, "1");
    return true;
  }
  return false;
}
function haySesion() { return sessionStorage.getItem(CLAVE_SESION) === "1"; }
function cerrarSesion() { sessionStorage.removeItem(CLAVE_SESION); }
