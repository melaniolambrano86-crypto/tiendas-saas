// Almacén de productos (Fase 2: localStorage del navegador).
// En la Fase 3 solo hay que reemplazar el cuerpo de estas funciones por llamadas a Firestore.
const CLAVE_PRODUCTOS = "tiendas:productos";

function cargarProductos() {
  try {
    const guardado = localStorage.getItem(CLAVE_PRODUCTOS);
    if (guardado) return JSON.parse(guardado);
  } catch (e) { /* si falla, usamos los datos de demostración */ }
  return PRODUCTOS.map(p => ({ ...p }));
}

function guardarProductos(lista) {
  try {
    localStorage.setItem(CLAVE_PRODUCTOS, JSON.stringify(lista));
    return true;
  } catch (e) {
    return false; // normalmente: almacenamiento lleno por fotos pesadas
  }
}

function nuevoId(lista) {
  return lista.reduce((m, p) => Math.max(m, p.id), 0) + 1;
}

// Reduce la foto a 600 px de ancho máximo para que pese poco.
function reducirImagen(archivo, ancho = 600) {
  return new Promise((ok, fallo) => {
    const lector = new FileReader();
    lector.onerror = () => fallo(new Error("No se pudo leer la imagen."));
    lector.onload = () => {
      const img = new Image();
      img.onerror = () => fallo(new Error("El archivo no es una imagen válida."));
      img.onload = () => {
        const escala = Math.min(1, ancho / img.width);
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * escala);
        c.height = Math.round(img.height * escala);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        ok(c.toDataURL("image/jpeg", 0.75));
      };
      img.src = lector.result;
    };
    lector.readAsDataURL(archivo);
  });
}
