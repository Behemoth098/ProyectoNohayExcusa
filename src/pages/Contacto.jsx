import { useState } from 'react';

function Contacto() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState({});
    const [successMsg, setSuccessMsg] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrors({});
        setSuccessMsg('');
        
        const newErrors = {};
        let valid = true;

        // Validación de Nombre (Migrado de js/main.js)
        if (name.trim() === '') {
            newErrors.name = 'El nombre es requerido.';
            valid = false;
        } else if (name.length > 100) {
            newErrors.name = 'El nombre no puede exceder los 100 caracteres.';
            valid = false;
        }

        // Validación de Email (Migrado de js/main.js)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.trim() === '') {
            newErrors.email = 'El correo electrónico es requerido.';
            valid = false;
        } else if (!emailRegex.test(email)) {
            newErrors.email = 'Formato de correo electrónico inválido.';
            valid = false;
        } else if (email.length > 100) {
            newErrors.email = 'El correo electrónico no puede exceder los 100 caracteres.';
            valid = false;
        }

        // Validación de Mensaje (Migrado de js/main.js)
        if (message.trim() === '') {
            newErrors.message = 'El mensaje es requerido.';
            valid = false;
        } else if (message.length > 500) {
            newErrors.message = 'El mensaje no puede exceder los 500 caracteres.';
            valid = false;
        }

        if (valid) {
            setSuccessMsg('¡Mensaje enviado con éxito!');
            // Resetear formulario
            setName('');
            setEmail('');
            setMessage('');
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <section id="contacto">
            <h2>Contacto</h2>
            <p>¿Tienes alguna pregunta? Envíanos un mensaje y te responderemos a la brevedad.</p>
            <div className="form-container">
                <form id="contactForm" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="contact-name">Nombre:</label>
                        <input 
                            type="text" 
                            id="contact-name" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <span className="error-msg" id="error-name">{errors.name}</span>
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-email">Correo Electrónico:</label>
                        <input 
                            type="email" 
                            id="contact-email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <span className="error-msg" id="error-email">{errors.email}</span>
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-message">Mensaje:</label>
                        <textarea 
                            id="contact-message" 
                            rows="5"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        ></textarea>
                        <span className="error-msg" id="error-message">{errors.message}</span>
                    </div>
                    <button type="submit" className="btn">Enviar Mensaje</button>
                </form>
                {successMsg && <div id="contact-success-msg" className="success-msg">{successMsg}</div>}
            </div>
        </section>
    );
}

export default Contacto;