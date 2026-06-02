// --------------- CATEGORIA CONTROLLER --------------------//

import categoriaModels from "../models/categoriaModels.js";

class CategoriasController {

    // Buscar todas as categorias
    async getAllCategoria(req, res) {
        const allCategorias = await categoriaModels.showCategorias();

        if (allCategorias.length === 0) {  // 
            return res.json({ message: "Nenhuma categoria encontrada" });
        }
        return res.json(allCategorias);
    }

    // Buscar categoria por nome
    async categoriasByCategoria(req, res) {
        const { categoria } = req.params;  // 

        const [findCategoria] = await categoriaModels.getCategoriaByCategoria(categoria);

        if (findCategoria?.categoria === categoria) {
            return res.json({ message: "Categoria encontrada" });
        }

        return res.json({ categoria: categoria });
    }

    // Cadastrar categoria
    async storeCategoria(req, res) {
        const { categoria } = req.body;  // 

        if (categoria === "") {  // 
            return res.json({ message: "Preencha todos os campos" });
        }

        const [findCategoria] = await categoriaModels.getCategoriaByCategoria(categoria);

        if (findCategoria?.categoria === categoria) {
            return res.json({ message: "Categoria já cadastrada" });
        }

        const createCategoria = await categoriaModels.createCategoria(req.body);  // 

        if (createCategoria.affectedRows === 0) {
            return res.json({ message: "Não foi possível realizar o cadastro" });
        }

        return res.json({ message: "Cadastro bem sucedido" });
    }

    // Atualizar categoria
    async updateCategoriaById(req, res) {
        const { id } = req.params;  // 
        const { categoria } = req.body;

        if (categoria === "") {
            return res.json({ message: "Todos os campos são obrigatórios" });
        }

        const [findCategoria] = await categoriaModels.getCategoriaByCategoria(categoria);

        if (findCategoria?.categoria === categoria) {
            return res.json({ message: "Categoria já cadastrada" });
        }

        const updateCategoria = await categoriaModels.updateCategoria(id, req.body);  // 
        if (updateCategoria.affectedRows === 0) {  // 
            return res.json({ message: "Não foi possível atualizar" });
        }

        return res.json({ message: "Atualização completa" });
    }

    // Deletar categoria
    async removeCategoria(req, res) {
        const id = Number(req.params.id);

        const deleteCategoria = await categoriaModels.deleteCategoria(id);

        if (deleteCategoria.affectedRows === 0) {
            return res.json({ message: "Não foi possível deletar" });
        }

        return res.json({ message: "Dados deletados" });
    }
}

export default new CategoriasController();