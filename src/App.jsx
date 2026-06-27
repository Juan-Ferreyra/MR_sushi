import { useState, useEffect, useRef } from 'react';
import './App.css';

import banner1 from './assets/banner1.jpg';
import banner2 from './assets/banner2.jpg';

import { categorias, secciones } from './data/productos';

import Header from './components/Header';
import CategoriasPanel from './components/CategoriasPanel';
import BannerCarousel from './components/BannerCarousel';
import ProductSections from './components/ProductSections';
import ProductModal from './components/ProductModal';
import CartPanel from './components/CartPanel';

// ===== Configuración de autenticación =====
// TODO: cuando tengas el backend/proveedor de auth listo, reemplaza esta URL
// por la real (ej: la que genera tu backend, similar a auth.getjusto.com/...)
const AUTH_POPUP_URL = "https://example.com/auth-placeholder";

function App() {
  // ===== Estados generales =====
  const [currentSlide, setCurrentSlide] = useState(0);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [categoriaActiva, setCategoriaActiva] = useState(0);
  const scrollRef = useRef(null);

  // ===== Estados del modal de producto =====
  const [productoSeleccionado, setProductoSeleccionado] = useState(null); // { producto, tipo }
  const [cantidad, setCantidad] = useState(1);
  const [saboresElegidos, setSaboresElegidos] = useState({}); // { "Acevichado Maki": 1, ... }

  // ===== Estado del carrito =====
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [carrito, setCarrito] = useState([]); // [{ producto, cantidad }, ...]

  const totalProductos = carrito.reduce(
    (acc, item) => acc + parseFloat(item.producto.precioNormal || item.producto.precio) * item.cantidad, 0
  );
  const subtotal = carrito.reduce(
    (acc, item) => acc + parseFloat(item.producto.precio) * item.cantidad, 0
  );
  const descuentos = totalProductos - subtotal;

  const banners = [
    { src: banner1, height: '230px' },
    { src: banner2, height: '230px' }
  ];

  // ===== Carrusel automático =====
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 10000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const nextSlide = () => setCurrentSlide(currentSlide === banners.length - 1 ? 0 : currentSlide + 1);
  const prevSlide = () => setCurrentSlide(currentSlide === 0 ? banners.length - 1 : currentSlide - 1);

  // ===== Click en categoría: resalta + hace scroll a su sección =====
  const irACategoria = (index) => {
    setCategoriaActiva(index);
    setMenuAbierto(false);

    const seccion = secciones[index];
    if (seccion) {
      const el = document.getElementById(seccion.id);
      if (el) {
        const offset = 110;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  // ===== Scroll-spy =====
  useEffect(() => {
    const handleScrollSpy = () => {
      const offset = 130;
      let activa = 0;
      secciones.forEach((seccion, index) => {
        const el = document.getElementById(seccion.id);
        if (el && el.getBoundingClientRect().top - offset <= 0) {
          activa = index;
        }
      });
      setCategoriaActiva(activa);
    };
    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  // ===== Abrir / cerrar modal de producto =====
  const abrirProducto = (producto, tipoSeccion) => {
    setProductoSeleccionado({ producto, tipo: tipoSeccion });
    setCantidad(1);
    setSaboresElegidos({});
  };

  const cerrarProducto = () => {
    setProductoSeleccionado(null);
  };

  // ===== Lógica de selección de sabores dentro del modal =====
  const totalSaboresElegidos = Object.values(saboresElegidos).reduce((a, b) => a + b, 0);

  const cambiarSabor = (sabor, delta) => {
    const cantidadElegir = productoSeleccionado?.producto?.cantidadElegir || 0;
    setSaboresElegidos((prev) => {
      const actual = prev[sabor] || 0;
      const nuevoValor = actual + delta;
      if (nuevoValor < 0) return prev;
      if (delta > 0 && totalSaboresElegidos >= cantidadElegir) return prev; // no deja pasar del máximo
      return { ...prev, [sabor]: nuevoValor };
    });
  };

  const puedeAgregar = () => {
    if (!productoSeleccionado) return false;
    if (productoSeleccionado.tipo === "combo") {
      return totalSaboresElegidos === productoSeleccionado.producto.cantidadElegir;
    }
    return true; // individual siempre puede agregar
  };

  const confirmarAgregar = () => {
    if (!puedeAgregar()) return;
    setCarrito((prev) => {
      // Si el mismo producto (mismo id) ya está en el carrito, solo suma la cantidad
      const idx = prev.findIndex((item) => item.producto.id === productoSeleccionado.producto.id);
      if (idx !== -1) {
        const copia = [...prev];
        copia[idx] = { ...copia[idx], cantidad: copia[idx].cantidad + cantidad };
        return copia;
      }
      return [...prev, { producto: productoSeleccionado.producto, cantidad }];
    });
    cerrarProducto();
  };

  // ===== Sumar / eliminar productos directamente desde el panel del carrito =====
  const sumarItemCarrito = (index) => {
    setCarrito((prev) => prev.map((item, i) => i === index ? { ...item, cantidad: item.cantidad + 1 } : item));
  };

  const eliminarItemCarrito = (index) => {
    setCarrito((prev) => prev.filter((_, i) => i !== index));
  };

  // ===== Login: abre ventana popup pequeña para autenticación =====
  // Cuando tengas tu backend/proveedor de auth, AUTH_POPUP_URL ya quedará lista para usarse.
  const abrirLoginPopup = () => {
    const ancho = 480;
    const alto = 640;
    const left = window.screenX + (window.outerWidth - ancho) / 2;
    const top = window.screenY + (window.outerHeight - alto) / 2;

    window.open(
      AUTH_POPUP_URL,
      "loginPopup",
      `width=${ancho},height=${alto},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
  };

  return (
    <div style={{ paddingBottom: '50px' }}>

      <Header
        categorias={categorias}
        categoriaActiva={categoriaActiva}
        onIrACategoria={irACategoria}
        onAbrirMenu={() => setMenuAbierto(true)}
        scrollRef={scrollRef}
        onAbrirLogin={abrirLoginPopup}
        onAbrirCarrito={() => setCarritoAbierto(true)}
        totalCarrito={subtotal}
      />

      <CategoriasPanel
        categorias={categorias}
        abierto={menuAbierto}
        onCerrar={() => setMenuAbierto(false)}
        onIrACategoria={irACategoria}
      />

      <BannerCarousel
        banners={banners}
        currentSlide={currentSlide}
        onPrev={prevSlide}
        onNext={nextSlide}
      />

      <ProductSections
        secciones={secciones}
        onAbrirProducto={abrirProducto}
      />

      <ProductModal
        productoSeleccionado={productoSeleccionado}
        cantidad={cantidad}
        setCantidad={setCantidad}
        saboresElegidos={saboresElegidos}
        totalSaboresElegidos={totalSaboresElegidos}
        onCambiarSabor={cambiarSabor}
        puedeAgregar={puedeAgregar}
        onConfirmarAgregar={confirmarAgregar}
        onCerrar={cerrarProducto}
      />

      <CartPanel
        abierto={carritoAbierto}
        onCerrar={() => setCarritoAbierto(false)}
        items={carrito}
        totalProductos={totalProductos}
        descuentos={descuentos}
        subtotal={subtotal}
        onSumar={sumarItemCarrito}
        onEliminar={eliminarItemCarrito}
        tiempoEntrega="75 min"
      />

    </div>
  );
}

export default App;
