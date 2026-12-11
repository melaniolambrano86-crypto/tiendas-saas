if (!haySesion()) location.replace("login.html");

const $ = id => document.getElementById(id);
const fmt = n => "$" + Number(n).toLocaleString("es-CO");
const lista = () => cargarProductos();
let editandoId = null;
let fotoActual = null; // dataURL de la foto elegida o ya guardada

const aLista = txt => txt.split(",").map(s => s.trim()).filter(Boolean);

function mensaje(txt, bueno = false) {
  $("mensaje").textContent = txt;
  $("mensaje").className = "error" + (bueno ? " ok" : "");
}

function limpiarFormulario() {
  $("form").reset();
  editandoId = null; fotoActual = null;
  $("previa").hidden = true;
  $("titulo-form").textContent = "Agregar producto";
  $("guardar").textContent = "Guardar producto";
  $("cancelar").hidden = true;
}

function pintarLista() {
  const productos = lista();
  if (!productos.length) {
    $("lista").replaceChildren(Object.assign(document.createElement("li"), { className: "vacio", textContent: "Aún no hay productos. Agrega el primero con el formulario." }));
    return;
  }
  $("lista").replaceChildren(...productos.map(p => {
    const li = document.createElement("li");
    li.className = "fila";
    const mini = p.imagen ? Object.assign(document.createElement("img"), { className: "mini", src: p.imagen, alt: "" })
      : Object.assign(document.createElement("div"), { className: "mini", textContent: p.nombre[0], style: `background:${COLORES[p.colores[0]] || "#888"}` });
    const info = document.createElement("div");
    const h = Object.assign(document.createElement("h3"), { textContent: p.nombre });
    const d = Object.assign(document.createElement("p"), {
      textContent: `${fmt(p.precio)} · ${p.categoria} · ${p.disponible ? "Disponible" : "Agotado"}` });
    info.append(h, d);
    const botones = document.createElement("div");
    botones.className = "botones";
    const ed = Object.assign(document.createElement("button"), { className: "btn secundario", type: "button", textContent: "Editar" });
    ed.addEventListener("click", () => editar(p.id));
    const el = Object.assign(document.createElement("button"), { className: "btn peligro", type: "button", textContent: "Eliminar" });
    el.addEventListener("click", () => eliminar(p.id, el));
    botones.append(ed, el);
    li.append(mini, info, botones);
    return li;
  }));
}

function editar(id) {
  const p = lista().find(x => x.id === id);
  if (!p) return;
  editandoId = id; fotoActual = p.imagen || null;
  $("nombre").value = p.nombre; $("precio").value = p.precio; $("categoria").value = p.categoria;
  $("disponible").value = p.disponible ? "1" : "0";
  $("tallas").value = p.tallas.join(", "); $("colores").value = p.colores.join(", ");
  $("descripcion").value = p.descripcion || "";
  $("previa").hidden = !fotoActual; if (fotoActual) $("previa").src = fotoActual;
  $("titulo-form").textContent = "Editar producto";
  $("guardar").textContent = "Guardar cambios";
  $("cancelar").hidden = false;
  mensaje("");
  $("form").scrollIntoView({ behavior: "smooth" });
}

// Confirmación dentro de la página: el primer clic pide confirmar, el segundo elimina.
function eliminar(id, boton) {
  if (boton.dataset.confirmar !== "1") {
    boton.dataset.confirmar = "1"; boton.textContent = "¿Seguro? Pulsa otra vez";
    setTimeout(() => { boton.dataset.confirmar = ""; boton.textContent = "Eliminar"; }, 3000);
    return;
  }
  guardarProductos(lista().filter(p => p.id !== id));
  if (editandoId === id) limpiarFormulario();
  pintarLista();
  mensaje("Producto eliminado.", true);
}

$("foto").addEventListener("change", async e => {
  const f = e.target.files[0];
  if (!f) return;
  if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { mensaje("Usa una imagen JPG, PNG o WebP."); e.target.value = ""; return; }
  if (f.size > 8 * 1024 * 1024) { mensaje("La imagen pesa más de 8 MB. Elige una más liviana."); e.target.value = ""; return; }
  try {
    fotoActual = await reducirImagen(f);
    $("previa").src = fotoActual; $("previa").hidden = false; mensaje("");
  } catch (err) { mensaje(err.message); }
});

$("form").addEventListener("submit", e => {
  e.preventDefault();
  const nombre = $("nombre").value.trim();
  const precio = Number($("precio").value);
  const categoria = $("categoria").value.trim();
  const tallas = aLista($("tallas").value), colores = aLista($("colores").value);
  if (!nombre) return mensaje("Escribe el nombre del producto.");
  if (!($("precio").value !== "" && precio >= 0)) return mensaje("Escribe un precio válido.");
  if (!categoria) return mensaje("Escribe una categoría.");
  if (!tallas.length) return mensaje("Agrega al menos una talla.");
  if (!colores.length) return mensaje("Agrega al menos un color.");

  const datos = { nombre, precio, categoria, tallas, colores, disponible: $("disponible").value === "1",
    descripcion: $("descripcion").value.trim(), imagen: fotoActual };
  const productos = lista();
  if (editandoId) {
    const i = productos.findIndex(p => p.id === editandoId);
    productos[i] = { ...productos[i], ...datos };
  } else {
    productos.push({ id: nuevoId(productos), ...datos });
  }
  if (!guardarProductos(productos)) return mensaje("No se pudo guardar: el almacenamiento está lleno. Prueba con fotos más pequeñas.");
  const fueEdicion = !!editandoId;
  limpiarFormulario(); pintarLista();
  mensaje(fueEdicion ? "Cambios guardados." : "Producto agregado.", true);
});

$("cancelar").addEventListener("click", () => { limpiarFormulario(); mensaje(""); });
$("salir").addEventListener("click", () => { cerrarSesion(); location.replace("login.html"); });

pintarLista();
