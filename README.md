ShipNow — API de Gestión de Productos, Usuarios y Envíos

Alumno: Mathias Horvat

Descripción del proyecto

ShipNow es una API backend desarrollada con Node.js, Express y MongoDB, orientada a la gestión de productos, usuarios y operaciones de envío.

El proyecto permite realizar operaciones CRUD sobre productos y usuarios. Además, incorpora un sistema de mocking que genera datos ficticios de usuarios, repartidores, pedidos y entregas, permitiendo tanto consultar datos simulados como insertarlos de manera controlada en MongoDB.

La aplicación utiliza una arquitectura por capas para mantener el código organizado, modular y fácil de mantener.

Tecnologías utilizadas

Node.js

Express

MongoDB

Mongoose

dotenv

bcryptjs

@faker-js/faker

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
│   │   ├── mock.controller.js
│   │   ├── product.controller.js
│   │   └── user.controller.js
│   ├── models/
│   │   ├── delivery.model.js
│   │   ├── order.model.js
│   │   ├── product.model.js
│   │   └── user.model.js
│   ├── repositories/
│   │   ├── mock.repository.js
│   │   ├── product.repository.js
│   │   └── user.repository.js
│   ├── routes/
│   │   ├── mock.routes.js
│   │   ├── product.routes.js
│   │   └── user.routes.js
│   ├── services/
│   │   ├── mock.service.js
│   │   ├── product.service.js
│   │   └── user.service.js
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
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

Arquitectura por capas

El proyecto utiliza una arquitectura organizada en las siguientes capas:

Controllers

Reciben las solicitudes HTTP, obtienen los datos enviados por el cliente, llaman a los servicios correspondientes y devuelven las respuestas.

Services

Contienen la lógica de negocio de la aplicación.

Se encargan de generar datos ficticios, aplicar validaciones, cifrar contraseñas y coordinar la generación e inserción de los datos.

Repositories

Se encargan del acceso a la base de datos mediante Mongoose.

Contienen las operaciones de inserción y las consultas necesarias para interactuar con las colecciones.

Models

Definen los esquemas y estructuras de los documentos almacenados en MongoDB.

Los modelos implementados son:

User

Product

Order

Delivery

Constantes

Se utiliza Object.freeze() para definir valores que no deben modificarse durante la ejecución.

Estados de productos

AVAILABLE

OUT_OF_STOCK

Roles de usuarios

ADMIN

USER

RIDER

Estados de pedidos

PENDING

CONFIRMED

IN_PREPARATION

SHIPPED

DELIVERED

CANCELLED

Prioridades de pedidos

LOW

MEDIUM

HIGH

Estados de entregas

PENDING

ASSIGNED

IN_TRANSIT

DELIVERED

FAILED

Endpoints disponibles

Products

Ruta base: /api/products

Método

Endpoint

Descripción

GET

/api/products

Listar productos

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

Sistema de Mocking

El proyecto incorpora un sistema de mocking utilizando la librería @faker-js/faker, que permite generar datos ficticios para realizar pruebas sin necesidad de cargarlos manualmente.

Se pueden generar cuatro tipos de datos:

Usuarios.

Repartidores.

Pedidos.

Entregas.

Los datos generados mediante los endpoints GET no se guardan en MongoDB.

Generar usuarios

Método

Endpoint

Descripción

GET

/api/mocks/users?qty=2

Generar usuarios ficticios

Generar repartidores

Método

Endpoint

Descripción

GET

/api/mocks/riders?qty=2

Generar repartidores ficticios

Los repartidores se generan con el rol RIDER.

Generar pedidos

Método

Endpoint

Descripción

GET

/api/mocks/orders?qty=2

Generar pedidos ficticios

Cada pedido contiene un usuario asociado, dirección, total, estado y prioridad.

Generar entregas

Método

Endpoint

Descripción

GET

/api/mocks/deliveries?qty=2

Generar entregas ficticias

Cada entrega contiene un pedido asociado, un repartidor, estado y fecha estimada de entrega.

Insertar datos de prueba en MongoDB

Método

Endpoint

Descripción

POST

/api/mocks/seed?qty=2

Generar e insertar datos de prueba

Este endpoint realiza una carga controlada de datos en MongoDB.

Por cada cantidad solicitada se generan:

La cantidad indicada de usuarios con rol USER.

La misma cantidad de repartidores con rol RIDER.

La misma cantidad de pedidos.

La misma cantidad de entregas.

Por ejemplo, al ejecutar:

POST /api/mocks/seed?qty=2

Se insertan 2 usuarios, 2 repartidores, 2 pedidos y 2 entregas.

El sistema mantiene las relaciones entre los documentos:

Los pedidos están asociados a usuarios.

Las entregas están asociadas a pedidos.

Los repartidores asignados a las entregas corresponden a usuarios con rol RIDER.

Las contraseñas de los usuarios generados se almacenan cifradas mediante bcryptjs.

La cantidad permitida para generar o insertar datos es de entre 1 y 100 registros por tipo.

Pruebas realizadas

Se realizaron pruebas mediante Postman y se verificaron las siguientes funcionalidades:

Productos y usuarios

Listado de productos y usuarios.

Búsqueda por ID.

Creación de productos y usuarios.

Modificación de registros.

Eliminación de productos.

Validación del estado de los productos según el stock.

Cifrado de contraseñas.

Ocultamiento de contraseñas en las respuestas.

Asignación automática del rol USER.

Mocking y carga de datos

Generación de usuarios ficticios.

Generación de repartidores con rol RIDER.

Generación de pedidos con estados y prioridades válidas.

Generación de entregas con sus respectivas relaciones.

Validación de la cantidad solicitada.

Inserción de usuarios, repartidores, pedidos y entregas en MongoDB.

Verificación de las relaciones entre las colecciones en MongoDB Compass.

Comprobación de que los endpoints GET generan datos sin persistirlos.

Autor

Mathias Horvat

Proyecto desarrollado para las entregas del módulo de Backend.