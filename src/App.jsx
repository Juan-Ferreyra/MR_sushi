import { useState, useEffect, useRef } from 'react';
import './App.css';

import logo from './assets/logo.png';
import banner1 from './assets/banner1.jpg';
import banner2 from './assets/banner2.jpg';

const PLACEHOLDER_IMG = "https://placehold.co/110x110/333333/666666?text=Foto";

function App() {
  // ===== Lista completa de categorías (debe ir en el MISMO orden que "secciones") =====
  const categorias = [
    "Promociones", "Promos de la Semana", "Boxes", "Poke", "Makis",
    "Entrada Frías", "Entradas Calientes", "Temakis", "Alitas",
    "Los favoritos de neki", "Meshi", "Sandwich Sushi", "Los Fusionados",
    "Bocaditos (Fusionados)", "Sopas (Fusionados)", "Banquetes",
    "Salsa", "Bebidas", "Merch"
  ];

  // ===== Datos de productos por sección (por ahora solo 3 secciones de prueba) =====
  const secciones = [
    {
      id: "promociones",
      titulo: "Promociones",
      productos: [
        { id: 1, titulo: "25 makis + 06 alitas + 02 gaseosas", descripcion: "Disfruta de 25 makis + 06 alitas + 02 gaseosas a elección (300 ml)", precio: "62.90", precioNormal: "69.90", descuento: "-10%", imagen: PLACEHOLDER_IMG },
        { id: 2, titulo: "1 Poke Bowl (a elección) + 1 bebida de 300 ml", descripcion: "Disfruta de nuestro Poke bowl (a elección) + bebida de 300 ml", precio: "25.00", precioNormal: "33.00", descuento: "-24%", imagen: PLACEHOLDER_IMG },
        { id: 3, titulo: "Pack Llaveros Neki", descripcion: "Elige tu Neki favorito y regala un detalle lleno de cariño.", precio: "29.90", precioNormal: "49.90", descuento: "-40%", imagen: PLACEHOLDER_IMG },
        { id: 4, titulo: "10 CORTES x S/19.90 😎🔥", descripcion: "Disfruta de 1 maki (10 cortes) a S/19.90. Del 15 al 30 de junio 2026.", precio: "19.90", precioNormal: "25.90", descuento: "-23%", imagen: PLACEHOLDER_IMG },
        { id: 5, titulo: "Box familiar + 12 alitas + 03 gaseosas", descripcion: "50 cortes (5 sabores) + 12 alitas (2 sabores) + 03 gaseosas 300ml", precio: "89.00", precioNormal: "128.00", descuento: "-30%", imagen: PLACEHOLDER_IMG },
        { id: 6, titulo: "Combo Neki Giri", descripcion: "Onigiri de mr.sushi + gaseosa (300ml)", precio: "11.90", precioNormal: "21.50", descuento: "-45%", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "promos-semana",
      titulo: "Promos de la Semana",
      productos: [
        { id: 7, titulo: "Llavero Neki", descripcion: "Llavero peluche de Neki, tu gato sushi favorito 🐱🍣", precio: "15.90", precioNormal: "29.90", descuento: "-47%", imagen: PLACEHOLDER_IMG },
        { id: 8, titulo: "Maki box + Ebi Furai (5 unidades)", descripcion: "Maki Box (20 cortes) + 5 unidades de ebi furai crujientes.", precio: "39.90", precioNormal: "47.50", descuento: "-16%", imagen: PLACEHOLDER_IMG },
        { id: 9, titulo: "Neki Giri", descripcion: "Onigiri de mr.sushi, arroz de sushi en forma triangular, relleno y envuelto en alga crocante.", precio: "9.90", precioNormal: "16.50", descuento: "-40%", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "boxes",
      titulo: "Boxes",
      productos: [
        { id: 10, titulo: "Box Mixto x 30 cortes", descripcion: "30 cortes variados a elección entre nuestras mejores combinaciones.", precio: "45.90", precioNormal: "55.90", descuento: "-18%", imagen: PLACEHOLDER_IMG },
        { id: 11, titulo: "Box Premium x 40 cortes", descripcion: "40 cortes premium + salsa especial de la casa.", precio: "69.90", precioNormal: "85.90", descuento: "-19%", imagen: PLACEHOLDER_IMG },
        { id: 12, titulo: "Box Familiar x 60 cortes", descripcion: "60 cortes ideales para compartir en familia.", precio: "99.90", precioNormal: "120.00", descuento: "-17%", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "poke",
      titulo: "Poke",
      productos: [
        { id: 13, titulo: "Poke Bowl Salmón", descripcion: "Arroz, salmón fresco, palta, edamame y vegetales de la casa.", precio: "28.90", imagen: PLACEHOLDER_IMG },
        { id: 14, titulo: "Poke Bowl Atún", descripcion: "Arroz, atún fresco, mango, palta y aderezo especial.", precio: "29.90", imagen: PLACEHOLDER_IMG },
        { id: 15, titulo: "Poke Bowl Mixto", descripcion: "Combinación de salmón y atún con vegetales frescos.", precio: "32.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "makis",
      titulo: "Makis",
      productos: [
        { id: 16, titulo: "Maki Acevichado x 10 cortes", descripcion: "Relleno de langostino y kanikama, bañado en salsa acevichada.", precio: "24.90", imagen: PLACEHOLDER_IMG },
        { id: 17, titulo: "Maki Furai x 10 cortes", descripcion: "Apanado y crocante, relleno de langostino y palta.", precio: "26.90", imagen: PLACEHOLDER_IMG },
        { id: 18, titulo: "Maki California x 10 cortes", descripcion: "Kanikama, palta y pepino, cubierto con ajonjolí.", precio: "22.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "entrada-frias",
      titulo: "Entrada Frías",
      productos: [
        { id: 19, titulo: "Tiradito de Salmón", descripcion: "Finas láminas de salmón fresco bañadas en salsa de la casa.", precio: "27.90", imagen: PLACEHOLDER_IMG },
        { id: 20, titulo: "Ceviche Neki", descripcion: "Ceviche clásico con un toque especial de la casa.", precio: "25.90", imagen: PLACEHOLDER_IMG },
        { id: 21, titulo: "Sashimi Mixto", descripcion: "Selección de cortes frescos de pescado del día.", precio: "29.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "entradas-calientes",
      titulo: "Entradas Calientes",
      productos: [
        { id: 22, titulo: "Gyozas de Pollo (6 unid.)", descripcion: "Empanadillas japonesas rellenas de pollo y vegetales.", precio: "19.90", imagen: PLACEHOLDER_IMG },
        { id: 23, titulo: "Ebi Furai (6 unid.)", descripcion: "Langostinos apanados crujientes con salsa de la casa.", precio: "24.90", imagen: PLACEHOLDER_IMG },
        { id: 24, titulo: "Tempura de Verduras", descripcion: "Vegetales de estación en tempura ligera y crocante.", precio: "18.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "temakis",
      titulo: "Temakis",
      productos: [
        { id: 25, titulo: "Temaki Salmón", descripcion: "Cono de alga relleno de arroz, salmón fresco y palta.", precio: "16.90", imagen: PLACEHOLDER_IMG },
        { id: 26, titulo: "Temaki Acevichado", descripcion: "Cono de alga con langostino y salsa acevichada.", precio: "17.90", imagen: PLACEHOLDER_IMG },
        { id: 27, titulo: "Temaki Furai", descripcion: "Cono de alga relleno de langostino apanado crocante.", precio: "17.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "alitas",
      titulo: "Alitas",
      productos: [
        { id: 28, titulo: "Alitas BBQ (6 unid.)", descripcion: "Alitas bañadas en salsa BBQ de la casa.", precio: "21.90", imagen: PLACEHOLDER_IMG },
        { id: 29, titulo: "Alitas Picantes (6 unid.)", descripcion: "Alitas crocantes con un toque picante especial.", precio: "21.90", imagen: PLACEHOLDER_IMG },
        { id: 30, titulo: "Alitas Teriyaki (6 unid.)", descripcion: "Alitas glaseadas con salsa teriyaki de la casa.", precio: "22.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "favoritos-neki",
      titulo: "Los favoritos de neki",
      productos: [
        { id: 31, titulo: "Combo Neki Clásico", descripcion: "La selección favorita de nuestros clientes, lista para disfrutar.", precio: "34.90", imagen: PLACEHOLDER_IMG },
        { id: 32, titulo: "Maki Especial Neki", descripcion: "Receta exclusiva de la casa, edición Neki.", precio: "26.90", imagen: PLACEHOLDER_IMG },
        { id: 33, titulo: "Box Neki Mini", descripcion: "Pequeño box ideal para una persona, lo más pedido.", precio: "23.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "meshi",
      titulo: "Meshi",
      productos: [
        { id: 34, titulo: "Meshi Pollo Teriyaki", descripcion: "Arroz japonés con pollo teriyaki y vegetales salteados.", precio: "27.90", imagen: PLACEHOLDER_IMG },
        { id: 35, titulo: "Meshi Salmón", descripcion: "Arroz japonés con salmón a la plancha y vegetales.", precio: "29.90", imagen: PLACEHOLDER_IMG },
        { id: 36, titulo: "Meshi Mixto", descripcion: "Arroz japonés con combinación de pollo y langostino.", precio: "28.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "sandwich-sushi",
      titulo: "Sandwich Sushi",
      productos: [
        { id: 37, titulo: "Sandwich Sushi Salmón", descripcion: "Capas de arroz y alga rellenas de salmón fresco y palta.", precio: "19.90", imagen: PLACEHOLDER_IMG },
        { id: 38, titulo: "Sandwich Sushi Furai", descripcion: "Capas de arroz y alga rellenas de langostino apanado.", precio: "20.90", imagen: PLACEHOLDER_IMG },
        { id: 39, titulo: "Sandwich Sushi Acevichado", descripcion: "Capas de arroz y alga con langostino en salsa acevichada.", precio: "20.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "fusionados",
      titulo: "Los Fusionados",
      productos: [
        { id: 40, titulo: "Arroz Chaufa Fusión", descripcion: "Arroz chaufa con toque criollo-japonés y langostinos.", precio: "26.90", imagen: PLACEHOLDER_IMG },
        { id: 41, titulo: "Lomo Saltado Sushi Roll", descripcion: "Maki relleno con lomo saltado y papas crocantes.", precio: "28.90", imagen: PLACEHOLDER_IMG },
        { id: 42, titulo: "Tallarín Saltado con Langostinos", descripcion: "Fusión criolla con langostinos salteados al wok.", precio: "27.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "bocaditos-fusionados",
      titulo: "Bocaditos (Fusionados)",
      productos: [
        { id: 43, titulo: "Causa Acevichada", descripcion: "Causa limeña con langostinos en salsa acevichada.", precio: "16.90", imagen: PLACEHOLDER_IMG },
        { id: 44, titulo: "Tacu Tacu Roll", descripcion: "Fusión de tacu tacu con langostinos y salsa de la casa.", precio: "18.90", imagen: PLACEHOLDER_IMG },
        { id: 45, titulo: "Anticucho Roll", descripcion: "Maki inspirado en el clásico anticucho peruano.", precio: "19.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "sopas-fusionadas",
      titulo: "Sopas (Fusionados)",
      productos: [
        { id: 46, titulo: "Sopa Miso", descripcion: "Sopa tradicional japonesa con tofu, alga wakame y cebollín.", precio: "12.90", imagen: PLACEHOLDER_IMG },
        { id: 47, titulo: "Chaufa Soup", descripcion: "Sopa criolla-japonesa con vegetales y langostinos.", precio: "15.90", imagen: PLACEHOLDER_IMG },
        { id: 48, titulo: "Sopa Udon Mariscos", descripcion: "Fideos udon en caldo con mariscos frescos.", precio: "17.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "banquetes",
      titulo: "Banquetes",
      productos: [
        { id: 49, titulo: "Banquete x 80 cortes", descripcion: "Ideal para reuniones grandes, variedad de sabores.", precio: "139.90", imagen: PLACEHOLDER_IMG },
        { id: 50, titulo: "Banquete x 100 cortes", descripcion: "Surtido completo para eventos y celebraciones.", precio: "169.90", imagen: PLACEHOLDER_IMG },
        { id: 51, titulo: "Banquete Premium x 120 cortes", descripcion: "Lo mejor de la carta en un solo banquete.", precio: "199.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "salsa",
      titulo: "Salsa",
      productos: [
        { id: 52, titulo: "Salsa Acevichada (100ml)", descripcion: "Nuestra salsa de la casa, lista para llevar.", precio: "8.90", imagen: PLACEHOLDER_IMG },
        { id: 53, titulo: "Salsa Anguila (100ml)", descripcion: "Salsa dulce tipo anguila, ideal para acompañar tus rolls.", precio: "8.90", imagen: PLACEHOLDER_IMG },
        { id: 54, titulo: "Salsa Picante Neki (100ml)", descripcion: "Salsa picante especial de la casa.", precio: "8.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "bebidas",
      titulo: "Bebidas",
      productos: [
        { id: 55, titulo: "Gaseosa 300ml", descripcion: "A elección entre nuestras opciones disponibles.", precio: "5.90", imagen: PLACEHOLDER_IMG },
        { id: 56, titulo: "Agua Mineral 500ml", descripcion: "Con o sin gas.", precio: "4.50", imagen: PLACEHOLDER_IMG },
        { id: 57, titulo: "Chicha Morada 500ml", descripcion: "Refrescante chicha morada de la casa.", precio: "6.90", imagen: PLACEHOLDER_IMG },
      ]
    },
    {
      id: "merch",
      titulo: "Merch",
      productos: [
        { id: 58, titulo: "Polo Neki", descripcion: "Polo oficial de la marca, distintas tallas disponibles.", precio: "39.90", imagen: PLACEHOLDER_IMG },
        { id: 59, titulo: "Llavero Neki", descripcion: "Llavero peluche de Neki, tu gato sushi favorito.", precio: "15.90", imagen: PLACEHOLDER_IMG },
        { id: 60, titulo: "Taza Neki", descripcion: "Taza de cerámica con el diseño exclusivo de Neki.", precio: "24.90", imagen: PLACEHOLDER_IMG },
      ]
    },
  ];

  // ===== Estados =====
  const [currentSlide, setCurrentSlide] = useState(0);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [categoriaActiva, setCategoriaActiva] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollRef = useRef(null);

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

  // ===== Carrito (placeholder) =====
  const handlePedir = (producto) => alert(`Enviando pedido de ${producto.titulo} a AWS...`);

  // ===== Scroll horizontal de categorías (flechas) =====
  const scrollCategorias = (direccion) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: direccion * 200, behavior: 'smooth' });
    }
  };

  // ===== Click en categoría: resalta + hace scroll a su sección =====
  const irACategoria = (index) => {
    setCategoriaActiva(index);
    setMenuAbierto(false);

    const seccion = secciones[index];
    if (seccion) {
      const el = document.getElementById(seccion.id);
      if (el) {
        const offset = 110; // altura aproximada de las 2 barras sticky (nivel 2 + nivel 3)
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  // ===== Barra de progreso del scroll horizontal de categorías =====
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      const progress = maxScroll > 0 ? (el.scrollLeft / maxScroll) * 80 : 0; // 80 = 100 - ancho del thumb (20%)
      setScrollProgress(progress);
    };
    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  // ===== Scroll-spy: resalta la categoría activa según la sección visible =====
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

  const arrowStyle = {
    position: 'absolute', top: '50%', transform: 'translateY(-50%)',
    backgroundColor: 'transparent', color: 'white',
    border: 'none', padding: '15px 10px', fontSize: '2rem',
    cursor: 'pointer', zIndex: 10
  };

  // ===== Tarjeta de producto reutilizable =====
  const ProductCard = ({ producto }) => (
    <div style={{ backgroundColor: '#1A1A1A', borderRadius: '14px', padding: '16px', position: 'relative', display: 'flex', gap: '16px' }}>

      {producto.descuento && (
        <span style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: '#fff', color: '#000', padding: '4px 10px', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.8rem', zIndex: 2 }}>
          {producto.descuento}
        </span>
      )}

      <img
        src={producto.imagen}
        alt={producto.titulo}
        style={{ width: '140px', height: '140px', objectFit: 'cover', borderRadius: '10px', flexShrink: 0 }}
      />

      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, minWidth: 0 }}>
        <div>
          <h3 style={{ fontSize: '1.05rem', marginBottom: '8px' }}>{producto.titulo}</h3>
          <p style={{ color: '#ccc', fontSize: '0.88rem', lineHeight: '1.35' }}>{producto.descripcion}</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '12px' }}>
          <div>
            <span style={{ fontSize: '1.15rem', fontWeight: 'bold' }}>S/ {producto.precio}</span>
            {producto.precioNormal && (
              <span style={{ textDecoration: 'line-through', color: '#777', marginLeft: '8px', fontSize: '0.85rem' }}>
                S/ {producto.precioNormal}
              </span>
            )}
          </div>
          <button onClick={() => handlePedir(producto)} style={{ backgroundColor: '#fff', color: '#000', border: 'none', borderRadius: '50%', width: '34px', height: '34px', fontSize: '1.3rem', cursor: 'pointer', flexShrink: 0 }}>
            +
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ paddingBottom: '50px' }}>

      {/* NIVEL 1: Logo y Menú Principal (Fondo Blanco) */}
      <div style={{ backgroundColor: '#fff', color: '#000', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
          <img src={logo} alt="Mr Sushi Logo" style={{ height: '45px', objectFit: 'contain' }} />
          <span style={{ fontSize: '0.9rem', cursor: 'pointer' }}>INICIO</span>
          <button style={{ backgroundColor: '#E52127', color: '#fff', border: 'none', borderRadius: '25px', padding: '8px 18px', fontWeight: 'bold', fontSize: '0.85rem', cursor: 'pointer' }}>
            ¡PEDIR AQUÍ!
          </button>
          <span style={{ fontSize: '0.9rem', cursor: 'pointer' }}>LOCALES & COBERTURA</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0' }} aria-label="Login">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m10 17 5-5-5-5"></path>
              <path d="M15 12H3"></path>
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* NIVEL 2: Barra de Ubicación y Carrito (sticky) */}
      <div style={{ backgroundColor: '#222', color: '#fff', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem', position: 'sticky', top: 0, zIndex: 101 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <span>¿Dónde quieres pedir? </span>
          <span style={{ fontSize: '0.7rem' }}>▼</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', backgroundColor: '#fff', color: '#000', padding: '5px 10px', borderRadius: '5px', fontWeight: 'bold' }}>
          <span>S/ 0.00</span>
        </div>
      </div>

      {/* NIVEL 3: Buscador y Categorías (sticky, justo debajo del nivel 2) */}
      <div style={{ backgroundColor: '#fff', color: '#000', padding: '10px 20px 0px', position: 'sticky', top: '49px', zIndex: 100, borderBottom: '1px solid #ddd' }}>

        {/* Fila 1: lupa + categorías + tres puntos */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ cursor: 'pointer', flexShrink: 0 }}>
            <path d="m21 21-4.34-4.34"></path>
            <circle cx="11" cy="11" r="8"></circle>
          </svg>

          <div ref={scrollRef} className="hide-scrollbar" style={{ display: 'flex', gap: '20px', overflowX: 'auto', whiteSpace: 'nowrap', flex: 1 }}>
            {categorias.map((cat, index) => (
              <span
                key={index}
                onClick={() => irACategoria(index)}
                style={{
                  cursor: 'pointer',
                  fontWeight: categoriaActiva === index ? 'bold' : 'normal',
                  fontSize: '0.95rem',
                  borderBottom: categoriaActiva === index ? '2px solid #000' : 'none',
                  paddingBottom: '5px',
                  flexShrink: 0
                }}
              >
                {cat}
              </span>
            ))}
          </div>

          <button onClick={() => setMenuAbierto(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.3rem', color: '#000', flexShrink: 0 }}>
            ⋮
          </button>
        </div>

        {/* Fila 2: flechas + barra de scroll visible */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0' }}>
          <button onClick={() => scrollCategorias(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#999', fontSize: '0.8rem', flexShrink: 0 }}>
            ◀
          </button>

          <div
            onClick={(e) => {
              if (scrollRef.current) {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickRatio = (e.clientX - rect.left) / rect.width;
                const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
                scrollRef.current.scrollTo({ left: clickRatio * maxScroll, behavior: 'smooth' });
              }
            }}
            style={{ flex: 1, height: '4px', backgroundColor: '#ddd', borderRadius: '4px', cursor: 'pointer', position: 'relative' }}
          >
            <div style={{ position: 'absolute', top: 0, left: `${scrollProgress}%`, width: '20%', height: '100%', backgroundColor: '#999', borderRadius: '4px' }}></div>
          </div>

          <button onClick={() => scrollCategorias(1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#000', fontSize: '0.8rem', flexShrink: 0 }}>
            ▶
          </button>
        </div>
      </div>

      {/* PANEL DE CATEGORÍAS (botón ⋮) */}
      {menuAbierto && (
        <div
          onClick={() => setMenuAbierto(false)}
          style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 200, display: 'flex', justifyContent: 'center' }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: '#111', width: '100%', maxWidth: '900px', marginTop: '110px', borderRadius: '10px 10px 0 0', padding: '20px', maxHeight: '70vh', overflowY: 'auto' }}
          >
            {categorias.map((cat, index) => (
              <div
                key={index}
                onClick={() => irACategoria(index)}
                style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.3rem', padding: '14px 5px', cursor: 'pointer' }}
              >
                {cat}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CARRUSEL DE BANNERS */}
      <section style={{
        position: 'relative',
        width: '100%',
        height: banners[currentSlide].height,
        backgroundColor: '#000',
        overflow: 'hidden',
        transition: 'height 0.5s ease-in-out'
      }}>
        <img
          src={banners[currentSlide].src}
          alt="Promoción Mr Sushi"
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.5s ease-in-out' }}
        />

        <button onClick={prevSlide} style={{ ...arrowStyle, left: '0px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 4L9 11L4.5 7.5L9 4Z" fill="white"></path>
          </svg>
        </button>

        <button onClick={nextSlide} style={{ ...arrowStyle, right: '0px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: 'rotate(180deg)' }}>
            <path d="M9 4L9 11L4.5 7.5L9 4Z" fill="white"></path>
          </svg>
        </button>
      </section>

      {/* SECCIONES DE PRODUCTOS */}
      <main style={{ padding: '20px 12px', maxWidth: '1300px', margin: '0 auto' }}>
        {secciones.map((seccion) => (
          <div key={seccion.id} id={seccion.id} style={{ marginBottom: '40px' }}>
            <h2 style={{ marginBottom: '20px' }}>{seccion.titulo}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '18px' }}>
              {seccion.productos.map((prod) => (
                <ProductCard key={prod.id} producto={prod} />
              ))}
            </div>
          </div>
        ))}
      </main>

    </div>
  )
}

export default App;
