// --------------- CATEGORIA CONTROLLER --------------------// colocar tudo na pasta do backend

// Exportar o Model
import editoraModels from "../models/editoraModels.js";



// Buscar livros atravez do banco
class editoraController {
    async getAllEditoras(req, res) {
    const AllEditoras = await editoraModels.showEditoras();

    if (!AllEditoras || AllEditoras.length === 0) {
        return res.json({ message: "Nenhum dado encontrado" });
    }

    return res.json(AllEditoras);
}




    //Trazer o resultado atravez do banco
    async editoraByEmail (req, res){
        const {email} = req.params

        const [findEmail] = await editoraModels.getEditoraByEmail(email);

        if (!findEmail){
            return res.json({ message: "Editora não encontrada" }); // ✅ retorna mensagem se não encontrar
        }

        //Retorna todos os dados da editora encontrada 
        return res.json(findEmail); // ✅ era "{ email: email }"
    }

    //Verifica se o email ja esta cadastrado
    async storeEditoras (req, res){
        const { nome, email, telefone, data_cadastro } = req.body; // ✅ campos faltando

        if(
            nome === "" ||
            !email ||
            !telefone ||
            !data_cadastro 
        ){ // ✅ era "if(...);" com ; cancelando o bloco
            return res.json({ message: "Preencha todos os campos" });
        }

        const [findEmail] = await editoraModels.getEditoraByEmail (email);

        if (findEmail?.email === email){
            return res.json({
                message: "Email ja cadastrado"
        });
        }

        // Cadastra a editora e avisa se deu certo
        const createEditora = await editoraModels.createEditoras(req.body); // ✅ era "createCategoria"

        if(createEditora.affectedRows === 0){
            return res.json({
                message: "Não foi possivel realizar o cadastro"
            });
        }

        return res.json({
            message: "Cadastro realizado com sucesso"
        });
    }


    // Verifica se os campos estão prenchidos
    async updateEditoraById (req, res){
        const { id } = req.params; // ✅ id faltando
        const {nome, email, telefone, data_cadastro} = req.body;

        if (
            nome === "" ||
            !email ||
            !telefone ||
            !data_cadastro 
        ) {
            return res.json({message: "todos os campos são OBRIGATORIOS"})
        }


        const [findEmail] = await editoraModels.getEditoraByEmail (email);

        if (findEmail?.email === email){
            return res.json({
                message: "Email ja cadastrado"
            });
        }


        // Atualiza os dados
        const updateEditora = await editoraModels.updateEditora(id, req.body)
        if (updateEditora.affectedRows === 0){
            return res.json({
                message: "Não foi possivel realizar a atualização"
            });
        }

        return res.json({
            message: "Editora atualizada"
        });
    }


    //Deletar os dados
    async removeEditora (req, res){
        const id = Number (req.params.id);

        const deleteEditora = await editoraModels.deleteEditora(id);


        if (deleteEditora.affectedRows === 0){
            return res.json({
                message: "Não foi possivel deletar",
            });
        }

        return res.json({
            message: "Editora deletada"
        })
    }
}

export default new editoraController();