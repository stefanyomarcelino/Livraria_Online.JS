//-------------- MODELS CATEGORIAS ----------------//

import pool from "../db/database.js";

//--------------------- Importação do DB ----------------------//

// Buscar categorias
class categoriasModels {
    async showCategorias (){
        const [categorias] = await pool.execute(
            "SELECT * FROM categorias;"
        );

        return categorias;
    }

    //dados manipulados
    async createCategoria (categoriaData){
        const {categoria} = categoriaData;
        const [categorias] = await pool.execute(
            "INSERT INTO categorias (categoria) VALUES  ([?, ?, ?, ?, ?)];",
            [categoria]
        );

        return categorias
    }


    //Atualizar
        async updateCategoria (id, categoriaData){
        const {categoria} = categoriaData;
            const[categorias] = await pool.execute(
                `
                UPDATE categorias SET
                categoria = ?
                WHERE id_categoria = ?;
                `, [categoria, id]
            );

            return categorias
}


//Deletar
    async deleteCategoria (id){
        const [categorias] = await pool.execute(
        "DELETE FROM categorias WHERE id_categoria = ?", //tabela do sql
        [id],
    );

    return categorias;
}
}

export default new categoriasModels();