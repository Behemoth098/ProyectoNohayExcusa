import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext'; // Importado para Auth
import { useCart } from '../context/CartContext'; // <--- NUEVO: Importado para Carrito

function Header() {
    // 1. Lógica de Autenticación
    const { isAuthenticated, user, logout } = useAuth();
    
    // 2. Lógica del Carrito
    const { getCartCount } = useCart(); // <--- OBTENEMOS la función del contador
    const cartCount = getCartCount(); // <--- USAMOS la función para obtener el número

    const navigate = useNavigate();

    const handleLogout = () => {
        logout(); 
        navigate('/login'); 
    };

    const getUserName = () => {
        if (user && user.name) {
            return user.name.split(' ')[0]; 
        }
        return 'Usuario';
    };

    return (
        <header>
            <nav>
                <div>
                    <Link to="/"><img src="/images/logo.jpg" alt="Logo de NOHAYEXCUSA.CL" className="logo" /></Link>
                </div>
                <ul id="main-nav-links">
                    <li><NavLink to="/">Inicio</NavLink></li>
                    <li><NavLink to="/nosotros">Quiénes somos</NavLink></li>
                    <li><NavLink to="/productos">Productos</NavLink></li>
                    <li><NavLink to="/contacto">Contacto</NavLink></li>
                    
                    <li>
                        <NavLink to="/carrito" aria-label="Ir al Carrito de Compras">
                            <FaShoppingCart /> Carrito (<span id="cart-count">{cartCount}</span>)
                        </NavLink>
                    </li>
                    
                    {!isAuthenticated && (
                        <>
                            <li id="login-link-item"><NavLink to="/login">Login</NavLink></li>
                            <li id="register-link-item"><NavLink to="/register">Registro</NavLink></li>
                        </>
                    )}

                    {isAuthenticated && (
                        <>
                            <li id="profile-link-item">
                                <span className="profile-greeting"><FaUser /> Hola, {getUserName()}</span>
                            </li>
                            <li id="logout-link-item">
                                <button onClick={handleLogout} className="link-button">
                                    Cerrar Sesión
                                </button>
                            </li>
                        </>
                    )}
                </ul>
            </nav>
        </header>
    );
}

export default Header;