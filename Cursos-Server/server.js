// 1. IMPORTACIONES
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

// 2. CREACIÓN DE LA INSTANCIA DE EXPRESS Y DEFINICIÓN DEL PUERTO
const app = express(); // <--- ¡DEBE ESTAR AQUÍ!
const port = 4000; 

// 3. MIDDLEWARE (ANTES DE LAS RUTAS)
app.use(cors());
app.use(express.json()); // Para parsear el body JSON
app.use(express.urlencoded({ extended: true })); // Para parsear formularios


// 4. CONFIGURACIÓN DE LA CONEXIÓN A MySQL
// Asegúrate de usar 'mysql2/promise' si quieres usar 'await pool.query'
// Para simplificar, asumiremos que 'pool' es un objeto de promesas:
const pool = mysql.createPool({ // Usamos createPool en lugar de createConnection
    host: 'localhost',
    user: 'root',
    password: 'TaYa0407', // ¡Recuerda cambiar esto!
    database: 'SistemaEscolar',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
}).promise(); // Hacemos que el pool use promesas para poder usar await

// 5. CONEXIÓN (OPCIONAL EN POOL, PERO BUENA PRÁCTICA)
pool.getConnection()
    .then(connection => {
        console.log('Conexión a la base de datos exitosa.');
        connection.release(); // Libera la conexión de prueba
    })
    .catch(err => {
        console.error('Error al conectar con la base de datos:', err);
    });

// 6. DEFINICIÓN DE LA RUTA (ANTES DE app.listen)
app.get('/api/datos', async (req, res) => {
    try {
        console.log('Petición GET a /api/datos recibida.');
        // Usamos pool.query() que devuelve una promesa
        const [rows, fields] = await pool.query('SELECT * FROM Salones'); 
        res.json(rows); // Envía solo las filas
    } catch (error) {
        console.error('Error al obtener datos de MySQL:', error);
        res.status(500).send('Error interno del servidor al obtener datos.');
    }
});

app.get('/api/datoCurso', async (req, res) => {
    try {
        console.log('Petición GET a /api/datoCurso recibida.');
        // Usamos pool.query() que devuelve una promesa
        const [rows, fields] = await pool.query('SELECT * FROM Cursos'); 
        res.json(rows); // Envía solo las filas
    } catch (error) {
        console.error('Error al obtener datos de MySQL:', error);
        res.status(500).send('Error interno del servidor al obtener datos.');
    }
});

app.get('/api/datoMaestro', async (req, res) => {
    try {
        console.log('Petición GET a /api/datoProfe recibida.');
        // Usamos pool.query() que devuelve una promesa
        const [rows, fields] = await pool.query('SELECT * FROM Maestros'); 
        res.json(rows); // Envía solo las filas
    } catch (error) {
        console.error('Error al obtener datos de MySQL:', error);
        res.status(500).send('Error interno del servidor al obtener datos.');
    }
});


// 7. INICIO DEL SERVIDOR (AL FINAL)
app.listen(port, () => {
    console.log(`Servidor Express escuchando en http://localhost:${port}`);
});