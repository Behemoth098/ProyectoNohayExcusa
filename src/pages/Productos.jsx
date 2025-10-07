import React from 'react';
import productos from '../data/productos'; // Importa la data estática
import { useCart } from '../context/CartContext'; // Importa la lógica del carrito

function Productos() {
    const { agregarAlCarrito } = useCart();

    const handleAddToCart = (producto) => {
        agregarAlCarrito(producto);
        // Opcional: mostrar una notificación simple (como en tu js/main.js)
        alert(`"${producto.nombre}" ha sido añadido al carrito.`);
    };

    return (
        <section id="productos">
            <h2>Nuestros Productos</h2>
            <p>Descubre todo lo que necesitas para tu entrenamiento.</p>
            <div id="product-list" className="productos-container">
                {/* Mapear la data de productos para renderizar las tarjetas */}
                {productos.map(producto => (
                    <div key={producto.id} className="product-card">
                        {/* La ruta de la imagen usa la ruta base /images/ desde la carpeta /public */}
                        <img 
                            src={producto.imagen} 
                            alt={`Imagen del producto ${producto.nombre}`} 
                            // Puedes quitar el onerror, React manejaría esto de otra manera,
                            // pero lo dejamos simple para la migración.
                        />
                        <h3>{producto.nombre}</h3>
                        {/* Formateo de moneda, asumiendo pesos chilenos (CLP) como en tu código original */}
                        <p><strong>{`$${producto.precio.toLocaleString('es-CL')}`}</strong></p>
                        <button 
                            className="add-to-cart-btn btn" 
                            onClick={() => handleAddToCart(producto)}
                        >
                            Añadir al carrito
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Productos;