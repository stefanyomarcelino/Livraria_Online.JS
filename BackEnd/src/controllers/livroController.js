// --------------- LIVROS CONTROLLER --------------------//

import livroModels from "../models/livroModels.js"; // ✅ importar o model CORRETO

class livrosController {

    async getAllLivros(req, res) {
        const allLivros = await livroModels.showLivros(); // ✅ era "livrosControllerModels"

        if (!allLivros || allLivros.length === 0) { // ✅ verifica undefined também
            return res.json({ message: "Nenhum livro encontrado" });
        }
        return res.json(allLivros);
    }


    async livroByTitulo(req, res) {
        const { titulo } = req.params;

        const [findTitulo] = await livroModels.getLivroByTitulo(titulo); // ✅ era "livrosModels"

        if (!findTitulo) {  // ✅ se não encontrou, retorna mensagem de erro
        return res.json({ message: "Livro não encontrado" });
    }

    return res.json(findTitulo);  // ✅ retorna todos os dados do livro
}




    async storeLivros(req, res) {
        const { titulo, autor, ano_publicacao, preco } = req.body; // ✅ faltava desestruturar

        if (!titulo || !autor || !ano_publicacao || !preco) { // ✅ if sem ";" no final
            return res.json({ message: "Todos os campos são obrigatórios" });
        }

        const [findTitulo] = await livroModels.getLivroByTitulo(titulo); // ✅ nome correto

        if (findTitulo?.titulo === titulo) {
            return res.json({ message: "Título já existe!" });
        }

        const createLivro = await livroModels.createLivro(req.body);

        if (createLivro.affectedRows === 0) {
            return res.json({ message: "Não foi possível realizar o cadastro!" });
        }

        return res.json({ message: "Cadastro realizado com sucesso!" });
    }






    async updateLivrosById(req, res) {
        const { titulo, autor, ano_publicacao, preco } = req.body;
        const { id } = req.params; // ✅ faltava pegar o id

        if (!titulo || !autor || !ano_publicacao || !preco) {
            return res.json({ message: "Todos os campos são obrigatórios" });
        }

        const [findTitulo] = await livroModels.getLivroByTitulo(titulo); // ✅ era "clientesModels"

        if (findTitulo?.titulo === titulo) {
            return res.json({ message: "Título já existe" });
        }

        const updateLivro = await livroModels.updateLivro(id, req.body);

        if (updateLivro.affectedRows === 0) {
            return res.json({ message: "Não foi possível realizar a atualização" });
        }

        return res.json({ message: "Livro atualizado com sucesso!" });
    }





    async removeLivro(req, res) {
        const id = Number(req.params.id); // ✅ era "req,params" (vírgula no lugar de ponto)

        const deleteLivros = await livroModels.deleteLivro(id);

        if (deleteLivros.affectedRows === 0) {
            return res.json({ message: "Não foi possível deletar" });
        }

        return res.json({ message: "Livro deletado com sucesso!" });
    }
}

export default new livrosController();