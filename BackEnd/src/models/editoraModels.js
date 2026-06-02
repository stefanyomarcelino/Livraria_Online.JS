//-------------- MODELS EDITORAS ----------------//

import pool from "../db/database.js";

class editorasModels {

    // Buscar todas as editoras
    async showEditoras() {
        const [editoras] = await pool.execute("SELECT * FROM editoras;");
        return editoras;
    }


    // Buscar por email
    async getEditoraByEmail(email) {
        const [editoras] = await pool.execute(  // ✅ era "const {editoras}" (objeto, não array)
            "SELECT * FROM editoras WHERE email = ?;", [email]
        );
        return editoras;
    }


    // Criar editora
    async createEditoras(editorasData) {
        const { nome, email, telefone, data_cadastro } = editorasData;
        const [editoras] = await pool.execute(
            "INSERT INTO editoras (nome, email, telefone, data_cadastro) VALUES (?, ?, ?, ?);",  // ✅ colchetes e 5 "?" errados
            [nome, email, telefone, data_cadastro]
        );
        return editoras;
    }

    // Atualizar editora
    async updateEditora(id, editorasData) {  // ✅ era "updateEditoras" (nome diferente do controller)
        const { nome, email, telefone, data_cadastro } = editorasData;
        const [editoras] = await pool.execute(
            `UPDATE editoras SET
            nome = ?,
            email = ?,
            telefone = ?,
            data_cadastro = ?
            WHERE id_editora = ?;`,  // ✅ havia "," antes do WHERE
            [nome, email, telefone, data_cadastro, id]
        );
        return editoras;
    }

    // Deletar editora
    async deleteEditora(id) {
        const [editoras] = await pool.execute(
            "DELETE FROM editoras WHERE id_editora = ?;",
            [id]
        );
        return editoras;
    }
}

export default new editorasModels();