import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

function Carrito() {
    const { carrito, eliminarDelCarrito, getTotal, confirmarCompra } = useCart();
    const { isAuthenticated } = useAuth();
    
    const [message, setMessage] = useState('');

    const handleConfirmarCompra = () => {
        setMessage('');

        if (!isAuthenticated) {
            setMessage('Debes iniciar sesión para confirmar la compra.');
        } else if (carrito.length === 0) {
            setMessage('El carrito está vacío. Añade productos para comprar.');
        } else {
            confirmarCompra();
            setMessage('¡Compra confirmada con éxito! Revisa tu correo para más detalles.');
        }
    };

    return (
        <section id="carrito">
            <h2>Mi Carrito de Compras</h2>
            <div id="carrito-container" className="carrito-container">
                {carrito.length === 0 ? (
                    <p>El carrito de compras está vacío.</p>
                ) : (
                    carrito.map(item => (
                        <div key={item.id} className="carrito-item">
                            <img 
                                src={item.imagen} 
                                alt={item.nombre} 
                            />
                            <div className="item-details">
                                <h4>{item.nombre}</h4>
                                <p>Precio: ${item.precio.toLocaleString('es-CL')}</p>
                                <p>Cantidad: {item.cantidad}</p>
                            </div>
                            <div className="item-actions">
                                <button 
                                    className="remove-from-cart-btn" 
                                    onClick={() => eliminarDelCarrito(item.id)}
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="carrito-total">
                <h3>Total: <span id="total-carrito">${getTotal().toLocaleString('es-CL')}</span></h3>
            </div>
            
            {carrito.length > 0 && (
                <button 
                    id="confirmar-compra-btn" 
                    className="btn"
                    onClick={handleConfirmarCompra}
                >
                    Confirmar Compra
                </button>
            )}
            
            {message && (
                <div 
                    id="confirmacion-compra-msg" 
                    className={message.includes('éxito') ? 'success-msg' : 'login-msg'}
                    style={{ color: message.includes('éxito') ? '#4CAF50' : '#e53935', marginTop: '20px' }}
                >
                    {message}
                </div>
            )}
        </section>
    );
}

export default Carrito;