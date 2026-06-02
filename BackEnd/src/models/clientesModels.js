// -------------- 02 CRIAÇÃO DO MODELS DO CLIENTE -----------------

import pool from "../db/database.js";

class ClientesModels {

    // Buscar todos os clientes
    async showClientes() {
        const [clientes] = await pool.execute(
            "SELECT * FROM clientes;"
        );
        return clientes;
    }

    // Buscar por email
    async getClienteByEmail(email) {
        const [clientes] = await pool.execute(
            "SELECT * FROM clientes WHERE email = ?;", [email]
        );
        return clientes;
    }

    // Buscar por ID
    async getClienteById(id) {
        const [clientes] = await pool.execute(
            "SELECT * FROM clientes WHERE id_cliente = ?;", [id]
        );
        return clientes;
    }

    // Buscar por telefone ✅ método faltando — adicionado
    async getClienteByTelefone(telefone) {
        const [clientes] = await pool.execute(
            "SELECT * FROM clientes WHERE telefone = ?;", [telefone]
        );
        return clientes;
    }

    // Criar cliente
    async createCliente(clienteData) {
        const { nome, email, telefone, cidade, estado } = clienteData;
        const [clientes] = await pool.execute(
            "INSERT INTO clientes (nome, email, telefone, cidade, estado) VALUES (?, ?, ?, ?, ?);",
            [nome, email, telefone, cidade, estado]
        );
        return clientes;
    }

    // Atualizar cliente
    async updateCliente(id, clienteData) {
        const { nome, email, telefone, cidade, estado } = clienteData;
        const [clientes] = await pool.execute(
            `UPDATE clientes SET
            nome = ?,
            email = ?,
            telefone = ?,
            cidade = ?,
            estado = ?
            WHERE id_cliente = ?;`,
            [nome, email, telefone, cidade, estado, id]
        );
        return clientes;
    }

    // Deletar cliente
    async deleteCliente(id) {
        const [clientes] = await pool.execute(
            "DELETE FROM clientes WHERE id_cliente = ?;",
            [id]
        );
        return clientes;
    }
}

export default new ClientesModels();