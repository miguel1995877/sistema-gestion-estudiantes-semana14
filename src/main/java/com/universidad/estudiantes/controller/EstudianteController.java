package com.universidad.estudiantes.controller;

import com.universidad.estudiantes.entity.Estudiante;
import com.universidad.estudiantes.repository.EstudianteRepository;
import com.universidad.estudiantes.exception.RecursoNoEncontradoException;
import com.universidad.estudiantes.exception.RecursoDuplicadoException;

import jakarta.validation.Valid;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/estudiantes")
public class EstudianteController {

    private final EstudianteRepository repository;

    public EstudianteController(EstudianteRepository repository) {
        this.repository = repository;
    }

    // CREATE: registrar estudiante
    @PostMapping
    public ResponseEntity<Estudiante> registrar(
            @Valid @RequestBody Estudiante estudiante) {

        if (repository.existsByDni(estudiante.getDni())) {
            throw new RecursoDuplicadoException(
                    "Ya existe un estudiante con DNI " 
                    + estudiante.getDni()
            );
        }

        estudiante.setId(null);

        Estudiante guardado = repository.save(estudiante);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(guardado);
    }

    // READ: listar estudiantes
    @GetMapping
    public List<Estudiante> listar() {
        return repository.findAll();
    }

    // READ: buscar estudiante por ID
    @GetMapping("/{id}")
    public ResponseEntity<Estudiante> buscarPorId(
            @PathVariable Long id) {

        Estudiante estudiante = repository.findById(id)
                .orElseThrow(() ->
                        new RecursoNoEncontradoException(
                                "No existe el estudiante con ID " + id
                        )
                );

        return ResponseEntity.ok(estudiante);
    }

    // UPDATE: actualizar estudiante
    @PutMapping("/{id}")
    public ResponseEntity<Estudiante> actualizar(
            @PathVariable Long id,
            @Valid @RequestBody Estudiante datos) {

        Estudiante estudiante = repository.findById(id)
                .orElseThrow(() ->
                        new RecursoNoEncontradoException(
                                "No existe el estudiante con ID " + id
                        )
                );

        if (!estudiante.getDni().equals(datos.getDni())
                && repository.existsByDni(datos.getDni())) {

            throw new RecursoDuplicadoException(
                    "Ya existe un estudiante con DNI "
                    + datos.getDni()
            );
        }

        estudiante.setNombres(datos.getNombres());
        estudiante.setApellidos(datos.getApellidos());
        estudiante.setDni(datos.getDni());
        estudiante.setCorreo(datos.getCorreo());
        estudiante.setCarrera(datos.getCarrera());

        return ResponseEntity.ok(
                repository.save(estudiante)
        );
    }

    // DELETE: eliminar estudiante
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(
            @PathVariable Long id) {

        if (!repository.existsById(id)) {
            throw new RecursoNoEncontradoException(
                    "No existe el estudiante con ID " + id
            );
        }

        repository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}