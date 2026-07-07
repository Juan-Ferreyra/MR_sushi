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
import AuthPopup from './components/AuthPopup';
import OrderStatusModal from './components/OrderStatusModal';

import { obtenerSesion, cerrarSesion } from './utils/auth';
import { crearPedido } from './utils/orders';

function App() {
  // ===== Estados generales =====
  const [currentSlide, setCurrentSlide] = useState(0);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [categoriaActiva, setCategoriaActiva] = useState(0);
  const scrollRef = useRef(null);

  // ===== Estado de sesión =====
  const [sesion, setSesion] = useState(() => obtenerSesion()); // { nombre, email } | null
  const [loginAbierto, setLoginAbierto] = useState(false);

  // ===== Estados del modal de producto =====
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [saboresElegidos, setSaboresElegidos] = useState({});

  // ===== Estado del carrito =====
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [carrito, setCarrito] = useState([]);

  // ===== Estado del pedido en curso (seguimiento) =====
  const [pedidoEnCursoId, setPedidoEnCursoId] = useState(null);
  const [errorPedido, setErrorPedido] = useState('');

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

  // ===== Navegación por categorías =====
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

  // ===== Modal de producto =====
  const abrirProducto = (producto, tipoSeccion) => {
    setProductoSeleccionado({ producto, tipo: tipoSeccion });
    setCantidad(1);
    setSaboresElegidos({});
  };

  const cerrarProducto = () => setProductoSeleccionado(null);

  const totalSaboresElegidos = Object.values(saboresElegidos).reduce((a, b) => a + b, 0);

  const cambiarSabor = (sabor, delta) => {
    const cantidadElegir = productoSeleccionado?.producto?.cantidadElegir || 0;
    setSaboresElegidos((prev) => {
      const actual = prev[sabor] || 0;
      const nuevoValor = actual + delta;
      if (nuevoValor < 0) return prev;
      if (delta > 0 && totalSaboresElegidos >= cantidadElegir) return prev;
      return { ...prev, [sabor]: nuevoValor };
    });
  };

  const puedeAgregar = () => {
    if (!productoSeleccionado) return false;
    if (productoSeleccionado.tipo === "combo") {
      return totalSaboresElegidos === productoSeleccionado.producto.cantidadElegir;
    }
    return true;
  };

  const confirmarAgregar = () => {
    if (!puedeAgregar()) return;
    setCarrito((prev) => {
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

  // ===== Carrito =====
  const sumarItemCarrito = (index) => {
    setCarrito((prev) => prev.map((item, i) => i === index ? { ...item, cantidad: item.cantidad + 1 } : item));
  };

  const eliminarItemCarrito = (index) => {
    setCarrito((prev) => prev.filter((_, i) => i !== index));
  };

  // ===== Confirmar pedido: crea el pedido en el backend y abre el seguimiento =====
  const confirmarPedido = async () => {
    if (!sesion) {
      setCarritoAbierto(false);
      setLoginAbierto(true);
      return;
    }
    if (carrito.length === 0) return;

    setErrorPedido('');
    try {
      const { orderId } = await crearPedido(carrito, null);
      setCarrito([]);
      setCarritoAbierto(false);
      setPedidoEnCursoId(orderId);
    } catch (err) {
      setErrorPedido(err.message);
    }
  };

  // ===== Auth: sesión =====
  const handleSesionIniciada = (usuario) => {
    setSesion(usuario);
  };

  const handleCerrarSesion = () => {
    cerrarSesion();
    setSesion(null);
  };

  return (
    <div style={{ paddingBottom: '50px' }}>

      <Header
        categorias={categorias}
        categoriaActiva={categoriaActiva}
        onIrACategoria={irACategoria}
        onAbrirMenu={() => setMenuAbierto(true)}
        scrollRef={scrollRef}
        sesion={sesion}
        onAbrirLogin={() => setLoginAbierto(true)}
        onCerrarSesion={handleCerrarSesion}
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
        onConfirmarPedido={confirmarPedido}
        tiempoEntrega="75 min"
      />

      {errorPedido && (
        <div style={{
          position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)',
          backgroundColor: '#2a0000', border: '1px solid #550000', color: '#ff6b6b',
          padding: '12px 20px', borderRadius: '8px', zIndex: 700,
        }}>
          {errorPedido}
        </div>
      )}

      {/* ===== Popup de autenticación (reemplaza al popup externo) ===== */}
      <AuthPopup
        abierto={loginAbierto}
        onCerrar={() => setLoginAbierto(false)}
        onSesionIniciada={handleSesionIniciada}
      />

      {/* ===== Seguimiento del pedido recién creado ===== */}
      <OrderStatusModal
        orderId={pedidoEnCursoId}
        onCerrar={() => setPedidoEnCursoId(null)}
      />

    </div>
  );
}

export default App;
