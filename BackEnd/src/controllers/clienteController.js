// --------------- CATEGORIA CONTROLLER --------------------//

// Exportar o Model
import clientesModels from "../models/clientesModels.js"; // biblioteca para criar um servidor WEB



//---------------------- 03 BUSCAR/LER DADOS DO BANCO E RETORNA ------------------------------//

// Busca os clientes no banco e retorna a lista

class ClientesControler {
    async getAllClientes(req, res){ // esse get é do MODELS
        const allClientes = await clientesModels.showClientes(); //pega o MODELS para trazer do branco
        
        if (allClientes.length === 0){
            return res.json({ message: "Não foi possivel encontrar os dados do cliente" })
        }
        return res.json(allClientes)
    }


    //Trazer o resultado atravez do banco de dados
    async clienteByEmail(req, res) {
        const { email } = req.params;

        const [findEmail] = await clientesModels.getClienteByEmail(email);

        if (!findEmail) {
            return res.json({ message: "Cliente não encontrado" });
        }

        return res.json(findEmail);
    }


    //Trazer o cliente pelo ID
    async clienteById (req, res){
        const id = Number(req.params.id)

        const [findId] = await clientesModels.getClienteById(id);

        if (!findId){
            return res.json({ message: "Cliente não encontrado" });
        }

        //Retorna todos os dados do cliente
        return res.json(findId);
    }


    // Verifica se o email e telefone ja estao cadastrados
    async storeCliente (req, res){
        const {nome, email, telefone, cidade, estado} = req.body; //pega todos os campos e analisa

        if(
            nome == "" ||
            !email ||
            !telefone ||
            !cidade ||
            !estado
        ) {  // ✅ era "if(...);" com ; cancelando o bloco
            return res.json({ message: "Preencha todos os campos" });
        }

        const [findEmail] = await clientesModels.getClienteByEmail(email);

        if (findEmail?.email === email) {
            return res.json({ message: "Email ja cadastrado" });
        }

        // Verifica se o telefone ja esta cadastrado
        const [findTelefone] = await clientesModels.getClienteByTelefone(telefone);

        if (findTelefone?.telefone === telefone) {
            return res.json({ message: "Telefone ja cadastrado" });
        }

        // Avisa se foi criado ou não
        const createCliente = await clientesModels.createCliente(req.body);

        if (createCliente.affectedRows === 0) {  // ✅ era "affectedrows" (minúsculo)
            return res.json({ message: "Não foi possivel realizar o cadastro, tente novamente" });
        }

        return res.json({ message: "Cadastro realizado com sucesso!" })
    }


    //Verifica se os campos estão preenchidos
    async updateClienteById (req, res){
        const { id } = req.params;  // ✅ id faltando
        const {nome, email, telefone, cidade, estado} = req.body;

        if (
            nome === "" ||
            !email ||
            !telefone ||
            !cidade ||
            !estado
        ) {
            return res.json({message: "Preencha todos os campos"});
        }

        const [findEmail] = await clientesModels.getClienteByEmail(email);

        if (findEmail?.email === email) {
            return res.json({ message: "Email ja cadastrado!" });
        }

        //Atualizar dados do cliente
        const updateCliente = await clientesModels.updateCliente(id, req.body)  // ✅ era "IdleDeadline, res.body"
        if (updateCliente.affectedRows === 0) {  // ✅ era "affectedrows"
            return res.json({ message: "Não foi possivel realizar a atualização" });
        }

        return res.json({ message: "Cliente atualizado!" });
    }


    //Deleta dados
    async removeCliente (req, res){
        const id = Number(req.params.id);

        const deleteCliente = await clientesModels.deleteCliente(id);

        if (deleteCliente.affectedRows === 0) {  // ✅ era "affectedrows"
            return res.json({ message: "Não foi possivel deletar os dados" });
        }

        return res.json({ message: "Cliente deletado" });
    }
}


export default new ClientesControler();