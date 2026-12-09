package com.universidad.estudiantes.controller;

import com.universidad.estudiantes.entity.Estudiante;
import com.universidad.estudiantes.repository.EstudianteRepository;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.never;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(EstudianteController.class)
class EstudianteControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private EstudianteRepository repository;

    private static final String VALIDO = """
            {
                "nombres": "Ana",
                "apellidos": "Quispe",
                "dni": "12345678",
                "correo": "ana@example.com"
            }
            """;


    // ==========================================
    // PRUEBA 1: REGISTRO VÁLIDO - HTTP 201
    // ==========================================

    @Test
    void crear_conDatosValidos_devuelve201() throws Exception {

        when(repository.existsByDni("12345678"))
                .thenReturn(false);

        when(repository.save(any(Estudiante.class)))
                .thenReturn(new Estudiante());

        mockMvc.perform(post("/api/estudiantes")
                .contentType(MediaType.APPLICATION_JSON)
                .content(VALIDO))
                .andExpect(status().isCreated());

        verify(repository).save(any(Estudiante.class));
    }


    // ==========================================
    // PRUEBA 2: DNI INVÁLIDO - HTTP 400
    // ==========================================

    @Test
    void crear_conDniInvalido_devuelve400() throws Exception {

        String invalido = VALIDO.replace(
                "12345678", "abc"
        );

        mockMvc.perform(post("/api/estudiantes")
                .contentType(MediaType.APPLICATION_JSON)
                .content(invalido))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.detalles.dni").exists());

        verify(repository, never())
                .save(any(Estudiante.class));
    }


    // ==========================================
    // PRUEBA 3: DNI DUPLICADO - HTTP 409
    // ==========================================

    @Test
    void crear_conDniRepetido_devuelve409() throws Exception {

        when(repository.existsByDni("12345678"))
                .thenReturn(true);

        mockMvc.perform(post("/api/estudiantes")
                .contentType(MediaType.APPLICATION_JSON)
                .content(VALIDO))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.mensaje").exists());

        verify(repository, never())
                .save(any(Estudiante.class));
    }


    // ==========================================
    // PRUEBA 4: ID INEXISTENTE - HTTP 404
    // ==========================================

    @Test
    void obtener_conIdInexistente_devuelve404() throws Exception {

        when(repository.findById(9999L))
                .thenReturn(Optional.empty());

        mockMvc.perform(get("/api/estudiantes/9999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.mensaje").exists());
    }


    // ==========================================
    // PRUEBA 5: CORREO INVÁLIDO - HTTP 400
    // ==========================================

    @Test
    void crear_conCorreoInvalido_devuelve400() throws Exception {

        String invalido = VALIDO.replace(
                "ana@example.com", "correo-invalido"
        );

        mockMvc.perform(post("/api/estudiantes")
                .contentType(MediaType.APPLICATION_JSON)
                .content(invalido))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.detalles.correo").exists());

        verify(repository, never())
                .save(any(Estudiante.class));
    }


    // ==========================================
    // PRUEBA 6: NOMBRES VACÍOS - HTTP 400
    // ==========================================

    @Test
    void crear_conNombresVacios_devuelve400() throws Exception {

        String invalido = VALIDO.replace(
                "Ana", ""
        );

        mockMvc.perform(post("/api/estudiantes")
                .contentType(MediaType.APPLICATION_JSON)
                .content(invalido))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.detalles.nombres").exists());

        verify(repository, never())
                .save(any(Estudiante.class));
    }

}