// -------------------- ROTA ROUTES ------------------//

import express from "express";

import clienteController from "../controllers/clienteController.js";

//---------------------- 04 CHAMAR ROTAS ------------------------------//


// Rota do cliente
const routeCliente = express.Router();

routeCliente.get("/", clienteController.getAllClientes); 
routeCliente.get("/:email", clienteController.clienteByEmail);
routeCliente.post("/", clienteController.storeCliente);
routeCliente.put("/:id", clienteController.updateClienteById);
routeCliente.delete("/:id", clienteController.removeCliente);

//exportação
export default routeCliente;