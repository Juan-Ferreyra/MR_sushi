// ===== Utilidades para resolver imágenes de productos =====

export const PLACEHOLDER_IMG = "https://placehold.co/140x140/333333/666666?text=Foto";
export const PLACEHOLDER_IMG_GRANDE = "https://placehold.co/600x600/333333/666666?text=Foto";

// Importa TODAS las imágenes de la carpeta productos automáticamente (acepta jpg, png, jpeg, webp)
// OJO: la ruta es relativa a ESTE archivo (src/utils/), por eso usamos '../assets/...'
const imagenesProductos = import.meta.glob('../assets/productos/*.{jpg,png,jpeg,webp}', { eager: true });

export const getImagen = (id) => {
  const match = Object.keys(imagenesProductos).find(path => path.includes(`/${id}.`));
  return match ? imagenesProductos[match].default : PLACEHOLDER_IMG;
};

export const getImagenGrande = (id) => {
  const match = Object.keys(imagenesProductos).find(path => path.includes(`/${id}.`));
  return match ? imagenesProductos[match].default : PLACEHOLDER_IMG_GRANDE;
};
