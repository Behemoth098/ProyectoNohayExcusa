import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Register() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [message, setMessage] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('');
        if (form.password !== form.confirmPassword) {
            setMessage('Las contraseñas no coinciden.');
            return;
        }

        const newUser = {
            id: Date.now(),
            name: form.name,
            email: form.email,
            password: form.password
        };

        const result = register(newUser);

        if (result.success) {
            setMessage(result.message);

            setTimeout(() => navigate('/login'), 1500);
        } else {
            setMessage(result.message);
        }
    };

    return (
        <section id="login-register" className="container form-section">
            <h2>Registro de Usuario</h2>
            <form id="register-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="register-name">Nombre Completo:</label>
                    <input
                        type="text"
                        id="register-name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="register-email">Correo Electrónico:</label>
                    <input
                        type="email"
                        id="register-email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="register-password">Contraseña:</label>
                    <input
                        type="password"
                        id="register-password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="register-confirm-password">Confirmar Contraseña:</label>
                    <input
                        type="password"
                        id="register-confirm-password"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                </div>

                {message && <p className={`message ${message.includes('exitoso') ? 'success' : 'error'}`}>{message}</p>}

                <button type="submit" className="button primary">Registrarme</button>
            </form>
        </section>
    );
}

export default Register;