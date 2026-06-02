// -------------------- ROTA ROUTES ------------------//

import express from "express";

import compraController from "../controllers/compraController.js";

//---------------------- 04 CHAMAR ROTAS ------------------------------//

//Rota de compras
const routeCompras = express.Router();

routeCompras.get("/", compraController.getAllCompras);
routeCompras.get("/:valor", compraController.compraByValor);  // 
routeCompras.post("/", compraController.storeCompra);          // 
routeCompras.put("/:id", compraController.updateCompraById);
routeCompras.delete("/:id", compraController.removeCompra);

// exportação
export default routeCompras;