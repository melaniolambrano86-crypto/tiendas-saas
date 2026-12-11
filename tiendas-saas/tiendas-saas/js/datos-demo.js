// Datos ficticios (Fase 1). En la Fase 3 vendrán de Firestore con la misma forma.
const TIENDA = {
  nombre: "Casa Marea",
  lema: "Ropa cómoda para el calor de la costa",
  whatsapp: "573000000000"
};

const PRODUCTOS = [
  { id: 1, nombre: "Blusa casual", categoria: "Blusas", precio: 45000, tallas: ["S","M","L"], colores: ["Negro","Blanco"], disponible: true,
    descripcion: "Tela fresca de algodón, corte suelto. Ideal para el día a día." },
  { id: 2, nombre: "Jean clásico", categoria: "Pantalones", precio: 85000, tallas: ["36","38","40"], colores: ["Azul"], disponible: true,
    descripcion: "Tiro alto y pierna recta. Denim con un poco de elástico." },
  { id: 3, nombre: "Vestido de lino", categoria: "Vestidos", precio: 120000, tallas: ["S","M"], colores: ["Arena","Verde"], disponible: true,
    descripcion: "Largo midi, con bolsillos. Se lava fácil y seca rápido." },
  { id: 4, nombre: "Top de rayas", categoria: "Blusas", precio: 38000, tallas: ["S","M","L"], colores: ["Azul","Blanco"], disponible: true,
    descripcion: "Top ajustado de tirantes, punto suave." },
  { id: 5, nombre: "Falda plisada", categoria: "Faldas", precio: 65000, tallas: ["S","M","L"], colores: ["Negro","Arena"], disponible: false,
    descripcion: "Falda larga plisada con cintura elástica." },
  { id: 6, nombre: "Short de lino", categoria: "Pantalones", precio: 55000, tallas: ["S","M","L"], colores: ["Arena","Negro"], disponible: true,
    descripcion: "Short fresco con cintura elástica y cordón." }
];

// Colores solo para pintar los marcadores de foto y los círculos de color.
const COLORES = {
  Negro: "#23282b", Blanco: "#f2f1ee", Azul: "#3a6ea5", Arena: "#d9c7a3", Verde: "#5c8a6b"
};
