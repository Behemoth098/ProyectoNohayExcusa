import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const { isAuthenticated, login } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('');

        const result = login(email, password);

        if (result.success) {
            setMessage('¡Inicio de sesión exitoso!');
        } else {
            setMessage(result.message);
        }
    };

    return (
        <section id="login-register" className="container form-section">
            <h2>Inicio de Sesión</h2>
            <form id="login-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="login-email">Correo Electrónico:</label>
                    <input
                        type="email"
                        id="login-email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="login-password">Contraseña:</label>
                    <input
                        type="password"
                        id="login-password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                {message && <p className={`message ${message.includes('exitoso') ? 'success' : 'error'}`}>{message}</p>}

                <button type="submit" className="button primary">Ingresar</button>
            </form>
        </section>
    );
}

export default Login;