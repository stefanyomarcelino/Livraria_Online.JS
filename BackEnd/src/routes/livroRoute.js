// -------------------- ROTA ROUTES ------------------//

import express from "express";

import livroController from "../controllers/livroController.js";

//---------------------- 04 CHAMAR ROTAS ------------------------------//


//Rota Livro

const routeLivros = express.Router();

routeLivros.get("/", livroController.getAllLivros);
routeLivros.get("/:titulo", livroController.livroByTitulo);
routeLivros.post("/", livroController.storeLivros);
routeLivros.put("/:id", livroController.updateLivrosById);
routeLivros.delete("/:id", livroController.removeLivro);

//exportação
export default routeLivros