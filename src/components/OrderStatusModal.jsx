import { useEffect, useState } from 'react';
import { obtenerPedido } from '../utils/orders';

const ETIQUETAS = {
  PEDIDO_RECIBIDO: 'Pedido recibido',
  EN_COCINA: 'Preparando tu pedido',
  EN_EMPACADO: 'Empacando tu pedido',
  EN_EMPAQUE: 'Empacando tu pedido',
  EN_CAMINO: 'En camino',
  ENTREGADO: 'Entregado',
};

// Poll simple cada 5s. (A futuro puede reemplazarse por API Gateway WebSocket
// para actualizaciones push en vez de polling).
function OrderStatusModal({ orderId, onCerrar }) {
  const [pedido, setPedido] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!orderId) return;

    let activo = true;

    const consultar = async () => {
      try {
        const data = await obtenerPedido(orderId);
        if (activo) setPedido(data);
      } catch (err) {
        if (activo) setError(err.message);
      }
    };

    consultar();
    const intervalo = setInterval(consultar, 5000);
    return () => {
      activo = false;
      clearInterval(intervalo);
    };
  }, [orderId]);

  if (!orderId) return null;

  return (
    <div
      style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        backgroundColor: 'rgba(0,0,0,0.75)', zIndex: 600,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
      }}
    >
      <div style={{ backgroundColor: '#111', color: '#fff', borderRadius: '16px', padding: '28px', maxWidth: '420px', width: '100%' }}>
        <h2 style={{ marginTop: 0 }}>Seguimiento de tu pedido</h2>

        {error && <p style={{ color: '#ff6b6b' }}>{error}</p>}

        {!error && !pedido && <p>Cargando estado...</p>}

        {pedido && (
          <>
            <p style={{ fontSize: '0.85rem', color: '#999' }}>Pedido #{pedido.orderId.slice(0, 8)}</p>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#E52127' }}>
              {ETIQUETAS[pedido.status] || pedido.status}
            </p>

            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {['cocina', 'empaque', 'entrega'].map((paso) => (
                <li key={paso} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #222', paddingBottom: '6px' }}>
                  <span style={{ textTransform: 'capitalize' }}>{paso}</span>
                  <span style={{ color: pedido.steps?.[paso]?.status === 'COMPLETADO' ? '#4caf50' : '#999' }}>
                    {pedido.steps?.[paso]?.status || 'PENDIENTE'}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}

        <button
          onClick={onCerrar}
          style={{ marginTop: '20px', width: '100%', background: '#E52127', border: 'none', borderRadius: '8px', padding: '12px', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}

export default OrderStatusModal;
