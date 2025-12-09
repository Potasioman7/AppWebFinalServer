-- 1. Crear la Base de Datos
CREATE DATABASE IF NOT EXISTS SistemaEscolar;

-- 2. Usar la Base de Datos
USE SistemaEscolar;

-- 3. Creación de la tabla Salones
CREATE TABLE Salones (
    IDSalon INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    Nombre VARCHAR(50) NOT NULL,
    Cupo INT NOT NULL
);

-- 4. Creación de la tabla Maestros
CREATE TABLE Maestros (
    IDMaestro INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    Nombre VARCHAR(100) NOT NULL,
    Apellido VARCHAR(100) NOT NULL,
    Edad INT
    -- Se elimina IDCurso de aquí para una relación 1 a M (un maestro imparte muchos cursos)
);

-- 5. Creación de la tabla Cursos
CREATE TABLE Cursos (
    IDCurso INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    Nombre VARCHAR(100) NOT NULL,
    -- 'Maestro' se convierte en 'IDMaestro' como FK a la tabla Maestros
    IDMaestro INT NOT NULL, 
    Numero_alumnos INT,
    -- 'Salon' se convierte en 'IDSalon' como FK a la tabla Salones
    IDSalon INT NOT NULL, 
    Hora TIME,
    
    -- Definición de Llaves Foráneas (Foreign Keys)
    CONSTRAINT FK_Curso_Maestro FOREIGN KEY (IDMaestro)
        REFERENCES Maestros (IDMaestro)
        ON UPDATE CASCADE ON DELETE RESTRICT,
        
    CONSTRAINT FK_Curso_Salon FOREIGN KEY (IDSalon)
        REFERENCES Salones (IDSalon)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

INSERT INTO Salones (Nombre, Cupo) VALUES
('Aula 101', 30),
('Aula 102', 20),
('Aula 103', 50),
('Aula 104', 35);

INSERT INTO Maestros (Nombre, Apellido, Edad) VALUES
('Ana', 'García', 45),
('Luis', 'Pérez', 32),
('Sofía', 'Rodríguez', 51);

INSERT INTO Cursos (Nombre, IDMaestro, IDSalon, Numero_alumnos, Hora) VALUES
-- Curso 1: Impartido por Ana (IDMaestro 1) en Aula 101 (IDSalon 1)
('Introducción a SQL', 1, 1, 28, '08:00:00'),
-- Curso 2: Impartido por Luis (IDMaestro 2) en Lab. Cómputo (IDSalon 2)
('Desarrollo Web', 2, 2, 18, '10:30:00'),
-- Curso 3: Impartido por Sofía (IDMaestro 3) en Aula 205 (IDSalon 4)
('Bases de Datos Avanzadas', 3, 4, 33, '14:00:00');

SELECT * FROM Salones;
SELECT * FROM Maestros;
SELECT * FROM Cursos;