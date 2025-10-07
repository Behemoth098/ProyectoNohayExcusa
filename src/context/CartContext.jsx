import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [carrito, setCarrito] = useState(() => {
        const localData = localStorage.getItem('carrito');
        return localData ? JSON.parse(localData) : [];
    });

    useEffect(() => {
        localStorage.setItem('carrito', JSON.stringify(carrito));
    }, [carrito]);

    const agregarAlCarrito = (producto) => {
        setCarrito(prevCarrito => {
            const itemEnCarrito = prevCarrito.find(item => item.id === producto.id);
            if (itemEnCarrito) {
                return prevCarrito.map(item =>
                    item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
                );
            } else {
                return [...prevCarrito, { ...producto, cantidad: 1 }];
            }
        });
    };
    const eliminarDelCarrito = (productoId) => {
        setCarrito(prevCarrito => prevCarrito.filter(item => item.id !== productoId));
    };
    const getTotal = () => {
        return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
    };

    const getCartCount = () => {
        return carrito.reduce((total, item) => total + item.cantidad, 0);
    };

    const confirmarCompra = () => {
        setCarrito([]);
    };

    const contextValue = {
        carrito,
        agregarAlCarrito,
        eliminarDelCarrito,
        getTotal,
        getCartCount,
        confirmarCompra,
    };

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);