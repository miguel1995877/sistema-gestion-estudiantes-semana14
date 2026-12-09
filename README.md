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

Las pruebas manuales se realizaron en el entorno local
y en la aplicación publicada en Railway.

| N.º | Caso de prueba | Local | Railway |
|---|---|---|---|
| 1 | Registro con datos válidos | Aprobado | Aprobado |
| 2 | Nombres vacíos | Aprobado | Aprobado |
| 3 | DNI inválido | Aprobado | Aprobado |
| 4 | Correo inválido | Aprobado | Aprobado |
| 5 | Longitud de carrera inválida | Aprobado | Aprobado |
| 6 | DNI duplicado | Aprobado | Aprobado |
| 7 | Estudiante inexistente | Aprobado | Aprobado |
| 8 | Fallo de conexión | Aprobado | Aprobado |
| 9 | Visualización segura de etiquetas HTML | Aprobado | Aprobado |

La prueba de fallo de conexión en Railway se realizó
desconectando temporalmente el acceso a internet,
sin detener el servicio publicado.

Los registros ficticios utilizados durante las pruebas
fueron eliminados al finalizar.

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

La aplicación pública es de uso académico y solamente
debe utilizar datos ficticios.

## Control de versiones

El proyecto utiliza Git y GitHub para el control de versiones.

Las mejoras de la Semana 15 fueron desarrolladas en la rama:

- feature/practica-15

Posteriormente, los cambios fueron fusionados con la rama
principal main y publicados en GitHub.

## Despliegue

El proyecto utiliza GitHub para el control de versiones,
Docker para la construcción de la aplicación, Railway
para el alojamiento y TiDB Cloud para la base de datos.

El frontend y la API REST se encuentran integrados
en una misma aplicación Spring Boot.

La versión mejorada de la Semana 15 fue desplegada
y verificada correctamente en Railway.

### Aplicación publicada

https://sistema-gestion-estudiantes-semana14-production-69298732.up.railway.app/

### Repositorio GitHub

https://github.com/miguel1995877/sistema-gestion-estudiantes-semana14

## Resultados finales

- Validaciones del backend implementadas.
- Validaciones del frontend implementadas.
- Manejo global de excepciones implementado.
- Medidas básicas de seguridad implementadas.
- 7 de 7 pruebas automatizadas aprobadas.
- 9 de 9 casos de pruebas manuales locales aprobados.
- 9 de 9 casos de pruebas manuales en internet aprobados.
- Documentación actualizada.
- Cambios fusionados con la rama main.
- Redespliegue exitoso en Railway.
- Conexión con TiDB Cloud verificada.

La implementación técnica de la práctica de la Semana 15
se encuentra finalizada.

## Autor

Miguel Vilca