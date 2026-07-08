const mysql = require('mysql2');

const connection = mysql.createPool({         
    host: 'localhost',
    user: "root",
    password: "1234",
    database: "empresasi",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

connection.getConnection(function(error, connection) {
    if (error) {                             
        console.log("Error al conectar MySQL: ", error);
        return;
    }
    console.log("Conexión exitosa");
});

module.exports = connection;