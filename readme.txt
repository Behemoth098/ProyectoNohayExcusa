🐺 NOHAYEXCUSA.CL | Plataforma E-commerce de Fitness
🎯 Descripción del Proyecto
NOHAYEXCUSA.CL es un proyecto de sitio web de comercio electrónico (E-commerce) desarrollado completamente con HTML, CSS y JavaScript (Vanilla). Su objetivo es simular la experiencia de compra de productos de fitness, nutrición y equipamiento deportivo.

El sitio promueve la filosofía de la "no excusa" al ofrecer una plataforma funcional con gestión de cuentas de usuario y un carrito de compras persistente.

✨ Características Principales
Autenticación de Usuarios: Sistema completo de Registro y Login de usuarios con validaciones de formulario (edad, formato de email, etc.).

Gestión de Sesión: Permite a los usuarios iniciar y cerrar sesión, mostrando dinámicamente el perfil en la navegación.

E-commerce Frontend:

Catálogo de productos estático.

Funcionalidad de Añadir al Carrito.

Visualización y gestión del carrito de compras (eliminar productos, ver total).

Simulación de confirmación de compra (solo para usuarios autenticados).

Persistencia de Datos: El estado de la sesión, las cuentas de usuario registradas y el contenido del carrito se almacenan utilizando localStorage.

Formulario de Contacto: Incluye un formulario con validación simple para que los usuarios envíen consultas.

🛠️ Tecnologías Utilizadas
HTML5: Estructura de la aplicación.

CSS3: Estilización y diseño responsivo básico.

JavaScript (Vanilla): Lógica de negocio, gestión de carritos, validación de formularios y manejo de la autenticación (localStorage).

📂 Estructura de Archivos
La estructura del repositorio está organizada de la siguiente manera:

├── INDEX.html            # Página de inicio.
├── css/
│   └── style.css         # Hoja de estilos principal.
├── images/               # Contiene los assets visuales (logo, banner, productos).
├── js/
│   ├── login.js          # Lógica de registro y autenticación (Login/Register).
│   └── main.js           # Lógica principal (Carrito, Productos, Contacto, UI).
└── pages/
    ├── carrito.html      # Vista del Carrito de Compras.
    ├── contacto.html     # Vista del Formulario de Contacto.
    ├── login.html        # Vista del formulario de Inicio de Sesión.
    ├── nosotros.html     # Página "Quiénes Somos".
    ├── productos.html    # Vista del Catálogo de Productos.
    └── register.html     # Vista del formulario de Registro de Usuario.


🚀 Cómo Ejecutar el Proyecto
Este proyecto es totalmente frontend y no requiere de un servidor o dependencias complejas.

Clonar el repositorio:

git clone [https://docs.github.com/es/repositories/creating-and-managing-repositories/quickstart-for-repositories](https://docs.github.com/es/repositories/creating-and-managing-repositories/quickstart-for-repositories)

Navegar a la carpeta del proyecto:

cd proyecto-nohayexcusa

Abrir el archivo: Simplemente haz doble clic en el archivo INDEX.html en tu explorador de archivos. El sitio se abrirá automáticamente en tu navegador.
