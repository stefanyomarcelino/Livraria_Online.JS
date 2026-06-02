// Livraria online: Leitura.com 
    // Cliente deseja desenvolver uma livraria online 

    //----------------------BANCO DE DADOS 01-------------------------------//


import mysql from "mysql2/promise"; 
import dotenv from "dotenv";


dotenv.config(); // Carregar variaveis secretas


// ---------------------CRIAÇÃO DE UM POOL ---------------------//

const POOL = mysql.createPool({  // Criando pool
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});



export default POOL;