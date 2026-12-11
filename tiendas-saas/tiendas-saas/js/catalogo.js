const fmt = n => "$" + n.toLocaleString("es-CO");
const $ = s => document.querySelector(s);
const el = (tag, attrs = {}, ...hijos) => {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => k === "class" ? e.className = v : e.setAttribute(k, v));
  hijos.forEach(h => e.append(h));
  return e;
};

let PRODUCTOS_ACTUALES = cargarProductos();
let categoriaActiva = "Todo";
let seleccion = { talla: null, color: null };

function foto(p, extra = "") {
  const c = COLORES[p.colores[0]] || "#888";
  const f = p.imagen
    ? el("div", { class: "foto " + extra, style: `background:${c} url("${p.imagen}") center/cover` })
    : el("div", { class: "foto " + extra, style: `background:${c}` }, p.nombre[0]);
  if (!p.disponible) f.append(el("span", { class: "agotado" }, "Agotado"));
  return f;
}

function tarjeta(p) {
  const puntos = el("div", { class: "colores", "aria-label": "Colores: " + p.colores.join(", ") },
    ...p.colores.map(c => el("span", { class: "punto", style: `background:${COLORES[c]}` })));
  const btn = el("button", { class: "btn", type: "button" }, "Ver detalles");
  btn.addEventListener("click", () => abrirDetalle(p));
  return el("li", { class: "producto" }, foto(p),
    el("div", { class: "info" }, el("h2", {}, p.nombre), el("span", { class: "precio" }, fmt(p.precio)), puntos, btn));
}

function pintarFiltros() {
  const cats = ["Todo", ...new Set(PRODUCTOS_ACTUALES.map(p => p.categoria))];
  const cont = $("#filtros");
  cont.replaceChildren(...cats.map(c => {
    const b = el("button", { class: "filtro", type: "button", "aria-pressed": c === categoriaActiva }, c);
    b.addEventListener("click", () => { categoriaActiva = c; pintarFiltros(); pintarCatalogo(); });
    return b;
  }));
}

function pintarCatalogo() {
  const lista = PRODUCTOS_ACTUALES.filter(p => categoriaActiva === "Todo" || p.categoria === categoriaActiva);
  $("#rejilla").replaceChildren(...(lista.length ? lista.map(tarjeta)
    : [el("li", { class: "vacio" }, "No hay productos en esta categoría todavía.")]));
}

function grupoOpciones(titulo, valores, clave, aviso) {
  const cont = el("div", { class: "opciones" });
  valores.forEach(v => {
    const b = el("button", { class: "opcion", type: "button", "aria-pressed": "false" }, v);
    b.addEventListener("click", () => {
      seleccion[clave] = v; aviso.textContent = "";
      cont.querySelectorAll(".opcion").forEach(o => o.setAttribute("aria-pressed", o === b));
    });
    cont.append(b);
  });
  return el("fieldset", { class: "grupo" }, el("legend", {}, titulo), cont);
}

function abrirDetalle(p) {
  seleccion = { talla: null, color: null };
  const aviso = el("p", { class: "aviso", role: "status" });
  const agregar = el("button", { class: "btn", type: "button" }, "Agregar al pedido");
  agregar.disabled = !p.disponible;
  agregar.addEventListener("click", () => {
    if (!seleccion.talla || !seleccion.color) { aviso.textContent = "Elige talla y color."; return; }
    aviso.textContent = "Listo. El carrito llega en la Fase 5.";
  });
  const cerrar = el("button", { class: "btn secundario", type: "button" }, "Cerrar");
  cerrar.addEventListener("click", () => $("#detalle").close());

  $("#detalle").replaceChildren(el("div", { class: "detalle" }, foto(p),
    el("div", { class: "cuerpo" },
      el("h2", {}, p.nombre), el("span", { class: "precio" }, fmt(p.precio)),
      el("p", {}, p.descripcion),
      grupoOpciones("Talla", p.tallas, "talla", aviso),
      grupoOpciones("Color", p.colores, "color", aviso),
      aviso, el("div", { class: "acciones" }, agregar, cerrar))));
  $("#detalle").showModal();
}

document.title = TIENDA.nombre;
$("#nombre").textContent = TIENDA.nombre;
$("#lema").textContent = TIENDA.lema;
pintarFiltros();
pintarCatalogo();
