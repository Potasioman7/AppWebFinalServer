const mysql = require('mysql2')

const connection = mysql.createConnection({
  host: 'localhost',
  user: '', //Tu usuario de sql
  password: '', //tu contraseña de sql
  database: 'boda_db'
})

  connection.connect((err) => {
    if (err) {
      console.error('Error conectando a MySQL:', err);
      return;
    }
    console.log('Conectado a MySQL')
  })

  module.exports = connection;