Book API - Integrador Backend Modulo 2

El proyecto fue desarrollado en Node.js utilizando el servidor TCP para gestionar una biblioteca.

Las tecnologías utilizadas son:
- Node.js
- TCP Server (NET)
- JSON
- UUID
- Arquitectura MVC

----------------------------------------------

Estructura del proyecto
- controllers/
- models/
- views/
- data/

----------------------------------------------

Instalación

Instalar dependencias:
- bash
- npm install

----------------------------------------------

Para ejecutar el servidor
- bash
- npm start

El servidor se levanta en el puerto:
bash
8080

----------------------------------------------
Ejecutar  el cliente
- bash
- node client.js

----------------------------------------------

Comandos
Obtener lista y crear libros:
- GET BOOKS
- ADD BOOK|title|authorId|publisherId

Obtener lista y crear autores
- GET AUTHORS
- ADD AUTHOR|name|nationality

Obtener lista y crear editoriales
- GET PUBLISHERS
- ADD PUBLISHER|name

----------------------------------------------
 Funcionalidades

- Listado de libros
- Listado de autores
- Listado de editoriales
- Alta de libros
- Alta de autores
- Alta de editoriales
- Persistencia en archivos JSON
- Validación de datos duplicados
- UUID automáticos
- Arquitectura MVC