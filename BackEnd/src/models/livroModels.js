//-------------- MODELS LIVRO ----------------//

import pool from "../db/database.js";

//--------------------- Importação do DB ----------------------//

//Buscar todos os livros
class LivrosModels {
    async showLivros () {
        const [livros] = await pool.execute(
            "SELECT * FROM livros;"
        );
        return livros;
    }

    // Buscar por título
    async getLivroByTitulo(titulo) {
        const [livros] = await pool.execute(
            "SELECT * FROM livros WHERE titulo = ?;", [titulo]
        );
        return livros;
    }

    //------------------------------------------------//

    // Dados manipulados
    async createLivro (livrosData){
        const {titulo, autor, ano_publicacao, preco, id_editora, id_categoria} = livrosData;  // ✅ adicionado id_editora e id_categoria
        const [livros] = await pool.execute(
            "INSERT INTO livros (titulo, autor, ano_publicacao, preco, id_editora, id_categoria) VALUES (?, ?, ?, ?, ?, ?);",  // ✅ adicionado id_editora e id_categoria
            [titulo, autor, ano_publicacao, preco, id_editora, id_categoria],
        );
        return livros;
    }

    // Atualizar
    async updateLivro (id, livrosData){
        const {titulo, autor, ano_publicacao, preco, id_editora, id_categoria} = livrosData;  // ✅ adicionado id_editora e id_categoria
        const [livros] = await pool.execute(
            `UPDATE livros SET
            titulo = ?,
            autor = ?,
            ano_publicacao = ?,
            preco = ?,
            id_editora = ?,
            id_categoria = ?
            WHERE id_livro = ?;`,  // ✅ adicionado id_editora e id_categoria
            [titulo, autor, ano_publicacao, preco, id_editora, id_categoria, id]
        );
        return livros;
    }

    // Deletar os Livros
    async deleteLivro (id){
        const [livros] = await pool.execute(
            "DELETE FROM livros WHERE id_livro = ?;",
            [id],
        );
        return livros;
    }
}

export default new LivrosModels();