//-------------- MODELS COMPRAS ----------------//

import pool from "../db/database.js";

class comprasModels {

    // Buscar todas as compras
    async showCompras() {
        const [compras] = await pool.execute(
            "SELECT * FROM compras;"
        );
        return compras;
    }

    // Buscar compra por valor
    async getCompraByValor(valor) {
        const [compras] = await pool.execute(
            "SELECT * FROM compras WHERE valor = ?;", [valor]
        );
        return compras;
    }

    // Criar compra
    async createCompras(compraData) {
        const { qtde, valor, desconto, data_compra, id_livro, id_cliente } = compraData;  // ✅ "desconto" sem s, adicionado id_livro e id_cliente
        const [compras] = await pool.execute(
            "INSERT INTO compras (qtde, valor, desconto, data_compra, id_livro, id_cliente) VALUES (?, ?, ?, ?, ?, ?);",  // ✅ corrigido
            [qtde, valor, desconto, data_compra, id_livro, id_cliente]
        );
        return compras;
    }

    // Atualizar compra
    async updateCompras(id, compraData) {
        const { qtde, valor, desconto, id_livro, id_cliente } = compraData;  // ✅ "desconto" sem s
        const [compras] = await pool.execute(
            `UPDATE compras SET 
            qtde = ?,
            valor = ?,
            desconto = ?,
            id_livro = ?,
            id_cliente = ?
            WHERE id_compra = ?;`,  // ✅ corrigido
            [qtde, valor, desconto, id_livro, id_cliente, id]
        );
        return compras;
    }

    // Deletar compra
    async deleteCompras(id) {
        const [compras] = await pool.execute(
            "DELETE FROM compras WHERE id_compras = ?;",
            [id]
        );
        return compras;
    }
}

export default new comprasModels();