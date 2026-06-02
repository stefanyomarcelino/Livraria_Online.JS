
import comprarModel from "../models/comprasModel.js";

class comprasController {

    // Buscar todas as compras
    async getAllCompras(req, res) {
        const compras = await comprarModel.showCompras();

        if (compras.length === 0) {  // 
            return res.json({ message: "Nenhum dado encontrado" });
        }
        return res.json(compras);  // 
    }







    // Traz compra por valor
    async compraByValor(req, res) {
        const { valor } = req.params;

        const [findValor] = await comprarModel.getCompraByValor(valor);

        if (findValor?.valor === valor) {
            return res.json({ message: "Valor já cadastrado" });
        }

        return res.json({ valor: valor });
    }






// Cadastrar compra
async storeCompra(req, res) {
    const { qtde, valor, desconto, data_compra, id_livro, id_cliente } = req.body;  // ✅ "desconto" sem s, adicionado id_livro e id_cliente

    if (!qtde || !valor || !desconto || !data_compra || !id_livro || !id_cliente) {
        return res.json({ message: "Preencha todos os campos" });
    }

    const [findValor] = await comprarModel.getCompraByValor(valor);

    if (findValor?.valor === valor) {
        return res.json({ message: "O valor já existe" });
    }

    const createCompra = await comprarModel.createCompras(req.body);

    if (createCompra.affectedRows === 0) {
        return res.json({ message: "Não foi possível realizar o cadastro" });
    }

    return res.json({ message: "Cadastro bem sucedido" });
}








// Atualizar compra
async updateCompraById(req, res) {
    const { id } = req.params;
    const { qtde, valor, desconto, data_compra, id_livro, id_cliente } = req.body;  // ✅ "desconto" sem s

    if (!qtde || !valor || !desconto || !data_compra || !id_livro || !id_cliente) {
        return res.json({ message: "Preencha todos os campos" });
    }

    const [findValor] = await comprarModel.getCompraByValor(valor);

    if (findValor?.valor === valor) {
        return res.json({ message: "Valor já cadastrado!" });
    }

    const updateCompras = await comprarModel.updateCompras(id, req.body);

    if (updateCompras.affectedRows === 0) {
        return res.json({ message: "Não foi possível atualizar" });
    }

    return res.json({ message: "Atualização completa" });
}











    // Deletar compra
    async removeCompra(req, res) {
        const id = Number(req.params.id);

        const deleteCompras = await comprarModel.deleteCompras(id);

        if (deleteCompras.affectedRows === 0) {
            return res.json({ message: "Não foi possível deletar" });
        }

        return res.json({ message: "Dados deletados" });
    }
}

export default new comprasController();