# Sistema de Gestión de Estudiantes

## Descripción
Aplicación web para registrar, consultar y administrar estudiantes.

## Tecnologías
- HTML5
- CSS3
- Bootstrap
- JavaScript
- Java
- Spring Boot
- Spring Data JPA
- MySQL
- Maven

## Estructura
- frontend-estudiantes/: interfaz web.
- src/: código fuente del backend.
- pom.xml: configuración del proyecto Maven.

## Requisitos
- Java
- Maven
- MySQL
- Visual Studio Code
- Navegador web

## Ejecución local
1. Iniciar MySQL.
2. Configurar la base de datos bd_estudiantes.
3. Ejecutar el backend Spring Boot.
4. Iniciar el frontend con Live Server.
5. Abrir la aplicación en el navegador.

## Endpoints

El sistema cuenta con una API REST para gestionar
la información de los estudiantes.

- GET /api/estudiantes: listar estudiantes.
- GET /api/estudiantes/{id}: buscar estudiante por ID.
- POST /api/estudiantes: registrar un estudiante.
- PUT /api/estudiantes/{id}: actualizar información.
- DELETE /api/estudiantes/{id}: eliminar estudiante.

## Autor
Miguel Vilca