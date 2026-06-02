// -------------------- ROTA ROUTES ------------------//

import express from "express";

import editoraController from "../controllers/editoraController.js";

//---------------------- 04 CHAMAR ROTAS ------------------------------//

//rota da editora
const routerEditora = express.Router();

routerEditora.get("/", editoraController.getAllEditoras);
routerEditora.get("/:email", editoraController.editoraByEmail);
routerEditora.post("/", editoraController.storeEditoras);
routerEditora.put("/:id", editoraController.updateEditoraById);
routerEditora.delete("/:id", editoraController.removeEditora);


// exportação
export default routerEditora;