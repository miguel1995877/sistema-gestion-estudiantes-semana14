# Sistema de Gestión de Estudiantes

## Descripción

Aplicación web para registrar, consultar, actualizar y eliminar
estudiantes mediante una API REST desarrollada con Spring Boot.

El sistema incorpora validaciones en el frontend y backend,
manejo global de excepciones, pruebas automatizadas y medidas
básicas de seguridad.

## Tecnologías

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Java 21
- Spring Boot 4.2.0
- Spring Data JPA
- Bean Validation
- MySQL
- TiDB Cloud
- Maven
- JUnit
- Mockito
- MockMvc
- Git y GitHub
- Docker
- Railway

## Estructura

- frontend-estudiantes/: versión anterior de la interfaz web.
- src/main/java/: código fuente del backend.
- controller/: controladores de la API REST.
- entity/: entidades de la base de datos.
- repository/: acceso a la base de datos.
- exception/: manejo global de excepciones.
- src/main/resources/static/: frontend actual.
- src/main/resources/application.properties: configuración.
- src/test/java/: pruebas automatizadas.
- pom.xml: configuración del proyecto Maven.
- Dockerfile: configuración para el despliegue.
- .gitignore: exclusión de archivos privados y temporales.

## Requisitos

- Java 21.
- Maven o Maven Wrapper.
- MySQL o MariaDB de XAMPP.
- Visual Studio Code.
- Git.
- Navegador web.

## Ejecución local

1. Iniciar Apache y MySQL desde XAMPP.
2. Verificar que exista la base de datos bd_estudiantes.
3. Abrir el proyecto en Visual Studio Code.
4. Configurar la conexión local en PowerShell:

```powershell
$env:SPRING_APPLICATION_JSON = '{"spring":{"datasource":{"url":"jdbc:mysql://127.0.0.1:3306/bd_estudiantes","username":"root","password":""},"jpa":{"hibernate":{"ddl-auto":"validate"}}},"server":{"address":"127.0.0.1","port":8080}}'
```

5. Ejecutar el backend:

```powershell
.\mvnw.cmd spring-boot:run
```

6. Abrir la aplicación en el navegador:

http://127.0.0.1:8080/

El frontend se encuentra integrado con Spring Boot, por lo
que no es necesario utilizar Live Server.

La configuración local supone que MySQL utiliza el puerto
3306 y el usuario root sin contraseña, únicamente en XAMPP.

## Endpoints

El sistema cuenta con una API REST para gestionar
la información de los estudiantes.

| Método | Endpoint | Descripción | HTTP |
|---|---|---|---|
| GET | /api/estudiantes | Listar estudiantes | 200 |
| GET | /api/estudiantes/{id} | Buscar estudiante por ID | 200 |
| POST | /api/estudiantes | Registrar estudiante | 201 |
| PUT | /api/estudiantes/{id} | Actualizar estudiante | 200 |
| DELETE | /api/estudiantes/{id} | Eliminar estudiante | 204 |

## Validaciones

Las validaciones se realizan tanto en el frontend mediante
JavaScript como en el backend mediante Bean Validation.

- Nombres: obligatorios, entre 2 y 100 caracteres.
- Apellidos: obligatorios, entre 2 y 100 caracteres.
- DNI: obligatorio, único y exactamente 8 dígitos.
- Correo: obligatorio, formato válido y máximo 150 caracteres.
- Carrera: opcional, máximo 100 caracteres.

El backend utiliza las anotaciones:

- @NotBlank
- @Size
- @Pattern
- @Email
- @Valid

Los datos inválidos son rechazados antes de guardarse
en la base de datos.

## Manejo de errores

El sistema utiliza un manejador global de excepciones
mediante @RestControllerAdvice.

| Código HTTP | Situación |
|---|---|
| 400 | Datos inválidos |
| 404 | Estudiante no encontrado |
| 409 | DNI duplicado |
| 500 | Error interno controlado |

Las respuestas de error utilizan un formato JSON uniforme
con los siguientes campos:

- fecha
- estado
- error
- mensaje
- detalles

El frontend muestra mensajes comprensibles para el usuario
y controla los fallos de conexión con el servidor.

## Pruebas

### Pruebas automatizadas

Se utilizan JUnit, Mockito y MockMvc para comprobar
el funcionamiento del controlador.

| N.º | Caso de prueba | Resultado |
|---|---|---|
| 1 | Registrar datos válidos | Aprobado |
| 2 | Registrar DNI inválido | Aprobado |
| 3 | Registrar DNI duplicado | Aprobado |
| 4 | Buscar estudiante inexistente | Aprobado |
| 5 | Registrar correo inválido | Aprobado |
| 6 | Registrar nombres vacíos | Aprobado |
| 7 | Carga del contexto de Spring Boot | Aprobado |

Para ejecutar todas las pruebas, configurar previamente
la conexión local y utilizar:

```powershell
.\mvnw.cmd test
```

Resultado obtenido:

- Pruebas ejecutadas: 7.
- Pruebas fallidas: 0.
- Errores: 0.
- Pruebas omitidas: 0.
- Estado: BUILD SUCCESS.

### Pruebas manuales

- Registro de estudiantes con datos válidos.
- Validación de nombres vacíos.
- Validación del DNI.
- Validación del correo electrónico.
- Validación de longitud de carrera.
- Control de DNI duplicado.
- Consulta de estudiantes inexistentes.
- Manejo de fallos de conexión.
- Visualización segura de etiquetas HTML como texto.

Los casos fueron comprobados en el entorno local.

## Seguridad

El sistema incorpora las siguientes medidas básicas:

- Validación de datos en el frontend y backend.
- Protección básica contra XSS mediante textContent.
- Acceso a datos mediante Spring Data JPA.
- Manejo controlado de excepciones.
- Respuestas sin detalles técnicos internos.
- Configuración sensible mediante variables de entorno.
- Exclusión de archivos privados mediante .gitignore.
- Comunicación entre frontend y backend desde el mismo origen,
  sin habilitar CORS para orígenes externos.

### Variables de entorno

Para el despliegue en Railway se utilizan:

- DB_URL: dirección de la base de datos.
- DB_USER: usuario de la base de datos.
- TIDB_PASSWORD: contraseña de la base de datos.
- PORT: puerto del servidor.

Los valores de producción no deben escribirse directamente
en el código fuente.

Estas medidas corresponden a la seguridad básica de la
práctica y no incluyen autenticación ni autorización
de usuarios.

## Despliegue

El proyecto utiliza GitHub para el control de versiones,
Docker para la construcción de la aplicación, Railway
para el alojamiento y TiDB Cloud para la base de datos.

El frontend y la API REST se encuentran integrados
en una misma aplicación Spring Boot.

La versión mejorada de la Semana 15 está pendiente
de redespliegue y verificación pública.

## Autor

Miguel Vilca