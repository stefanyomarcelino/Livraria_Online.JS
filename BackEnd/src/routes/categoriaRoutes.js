// -------------------- ROTA ROUTES ------------------//

import express from "express";

import categoriaController from "../controllers/categoriaController.js";

//---------------------- 04 CHAMAR ROTAS ------------------------------//


//rotas das categorias

const routeCategoria = express.Router();

routeCategoria.get("/", categoriaController.getAllCategoria);
routeCategoria.get("/:categoria", categoriaController.categoriasByCategoria);
routeCategoria.post("/", categoriaController.storeCategoria);
routeCategoria.put("/:id", categoriaController.updateCategoriaById);
routeCategoria.delete("/:id", categoriaController.removeCategoria);

//exportação
export default routeCategoria;