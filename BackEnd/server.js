// 0.0  Importar as extençoes 

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import routeCliente from "./src/routes/clienteRoutes.js";
import routeCompras from "./src/routes/compraRoutes.js";
import routerEditora from "./src/routes/editoraRoutes.js";
import routeLivros from "./src/routes/livroRoute.js";
import routeCategoria from "./src/routes/categoriaRoutes.js";


dotenv.config() // para carregar as variáveis 

//----------------------05 CHAMAR ROTAS ------------------------------//

// Está criando um servidor web e salvando ele na variável app.
const app = express();

// Define as regras básicas de comunicação do servidor.
app.use(express.json());
app.use(cors());


// Criar rota
const port = process.env.port_server || 3001; // pegar a porta do server (3000)


// Acesso a rota principal
app.use("/clientes", routeCliente);
app.use("/livros", routeLivros);
app.use("/compras", routeCompras);
app.use("/editoras", routerEditora);
app.use("/categoria", routeCategoria);


// Liga o servidor e avisa onde ele está rodando (port 9000)
app.listen(port, () => {
    return console.log(`Servidor rodando http://localhost:${port}`);
});