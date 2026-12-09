package com.universidad.estudiantes.exception;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log =
            LoggerFactory.getLogger(GlobalExceptionHandler.class);

    // ERROR 400: Datos inválidos
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> validacion(
            MethodArgumentNotValidException ex) {

        Map<String, String> detalles = new LinkedHashMap<>();

        ex.getBindingResult().getFieldErrors()
                .forEach(f -> detalles.put(
                        f.getField(),
                        f.getDefaultMessage()
                ));

        return construir(
                HttpStatus.BAD_REQUEST,
                "Datos inválidos",
                detalles
        );
    }

    // ERROR 404: Recurso no encontrado
    @ExceptionHandler(RecursoNoEncontradoException.class)
    public ResponseEntity<ErrorResponse> noEncontrado(
            RecursoNoEncontradoException ex) {

        return construir(
                HttpStatus.NOT_FOUND,
                ex.getMessage(),
                null
        );
    }

    // ERROR 409: Recurso duplicado
    @ExceptionHandler(RecursoDuplicadoException.class)
    public ResponseEntity<ErrorResponse> duplicado(
            RecursoDuplicadoException ex) {

        return construir(
                HttpStatus.CONFLICT,
                ex.getMessage(),
                null
        );
    }

    // ERROR 500: Error interno del servidor
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> generico(Exception ex) {

        log.error("Error inesperado", ex);

        return construir(
                HttpStatus.INTERNAL_SERVER_ERROR,
                "Ocurrió un error interno. Intente nuevamente.",
                null
        );
    }

    // Construcción de la respuesta uniforme
    private ResponseEntity<ErrorResponse> construir(
            HttpStatus status,
            String mensaje,
            Map<String, String> detalles) {

        ErrorResponse cuerpo = new ErrorResponse(
                LocalDateTime.now(),
                status.value(),
                status.getReasonPhrase(),
                mensaje,
                detalles
        );

        return ResponseEntity.status(status).body(cuerpo);
    }
}