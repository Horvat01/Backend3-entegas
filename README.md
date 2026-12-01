ShipNow — API de Gestión de Productos y Usuarios

Alumno: Mathias Horvat

Descripción del proyecto

ShipNow es una API backend desarrollada con Node.js, Express y MongoDB. El proyecto permite gestionar productos y usuarios mediante operaciones CRUD (crear, consultar, modificar y eliminar).

La aplicación está organizada mediante una arquitectura de tres capas: Controller, Service y Repository, buscando mantener el código organizado, modular y fácil de mantener.

Tecnologías utilizadas

Node.js

Express

MongoDB

Mongoose

dotenv

bcryptjs

Nodemon

Estructura del proyecto

backend3/
├── src/
│   ├── config/
│   │   ├── env.config.js
│   │   └── database.config.js
│   ├── constants/
│   │   └── index.js
│   ├── controllers/
│   │   ├── product.controller.js
│   │   └── user.controller.js
│   ├── models/
│   │   ├── product.model.js
│   │   └── user.model.js
│   ├── repositories/
│   │   ├── product.repository.js
│   │   └── user.repository.js
│   ├── routes/
│   │   ├── product.routes.js
│   │   └── user.routes.js
│   ├── services/
│   │   ├── product.service.js
│   │   └── user.service.js
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md

Instalación

Clonar el repositorio:

git clone https://github.com/Horvat01/Backend3-entegas.git

Ingresar a la carpeta del proyecto:

cd Backend3-entegas

Instalar las dependencias:

npm install

Crear un archivo .env en la raíz del proyecto y configurar las variables de entorno.

Iniciar MongoDB.

Ejecutar el servidor:

npm run dev

El servidor se ejecutará en el puerto configurado.

Variables de entorno

El proyecto utiliza las siguientes variables:

Variable

Descripción

PORT

Puerto del servidor

MONGODB_URI

Dirección de conexión a MongoDB

NODE_ENV

Entorno de ejecución

Ejemplo de configuración:

PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/shipnow
NODE_ENV=development

El archivo .env no se incluye en el repositorio por motivos de seguridad. Se proporciona .env.example como referencia.

Arquitectura de tres capas

El proyecto utiliza una arquitectura dividida en tres capas principales:

Controllers

Se encargan de recibir las solicitudes HTTP, obtener los datos enviados por el cliente, llamar a los servicios correspondientes y devolver las respuestas.

Services

Contienen la lógica de negocio y las validaciones de la aplicación.

Por ejemplo:

Validación de datos obligatorios.

Validación de precios y stock.

Comprobación de correos electrónicos duplicados.

Cifrado de contraseñas mediante bcryptjs.

Asignación de roles a los usuarios.

Repositories

Se encargan exclusivamente del acceso a la base de datos mediante Mongoose.

Contienen las operaciones de consulta, creación, modificación y eliminación de documentos, además de filtros y proyecciones.

Esta separación permite evitar que los Controllers accedan directamente a la base de datos y mantiene las responsabilidades de cada capa independientes.

Constantes

Se utiliza Object.freeze() para definir valores que no deben modificarse durante la ejecución.

Estados de productos:

AVAILABLE

OUT_OF_STOCK

Roles de usuarios:

ADMIN

USER

Endpoints disponibles

La API cuenta con dos recursos principales: Products y Users.

Products

Ruta base: /api/products

Método

Endpoint

Descripción

GET

/api/products

Listar productos disponibles

GET

/api/products/:id

Obtener producto por ID

POST

/api/products

Crear producto

PUT

/api/products/:id

Modificar producto

DELETE

/api/products/:id

Eliminar producto

Ejemplo para crear un producto:

{
    "name": "Teclado mecánico",
    "description": "Teclado mecánico RGB",
    "price": 2500,
    "stock": 10
}

El estado del producto se determina automáticamente según su stock.

Users

Ruta base: /api/users

Método

Endpoint

Descripción

GET

/api/users

Listar usuarios

GET

/api/users/:id

Obtener usuario por ID

POST

/api/users

Crear usuario

PUT

/api/users/:id

Modificar usuario

DELETE

/api/users/:id

Eliminar usuario

Ejemplo para crear un usuario:

{
    "firstName": "Mathias",
    "lastName": "Horvat",
    "email": "mathias@shipnow.com",
    "password": "12345678"
}

Las contraseñas se almacenan mediante hash utilizando bcryptjs y no se incluyen en las respuestas de la API.

Los usuarios nuevos reciben automáticamente el rol USER.

Pruebas realizadas

Se realizaron pruebas de los endpoints mediante Postman y se verificaron las operaciones principales:

Listado de productos y usuarios.

Búsqueda por ID.

Creación de productos y usuarios.

Modificación de registros.

Eliminación de productos.

Validación del estado de los productos según el stock.

Cifrado de contraseñas.

Ocultamiento de contraseñas en las respuestas.

Asignación automática del rol de usuario.

Autor

Mathias Horvat

Proyecto desarrollado para la entrega del módulo de Backend.