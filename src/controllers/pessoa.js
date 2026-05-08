const { json } = require("sequelize");
const ServicoExercicio = require("../services/pessoa.js");

const servico = new ServicoExercicio()
class ControllerExercicio {

    async PegarUm(req, res){
      try {
        const id = req.params.id

        const result = await servico.PegarUm(id)
        
        return res.status(200).json(result);
      } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message || error.message}); 
      }
    }

    async PegarTodos(_, res){
      try {
        const result = await servico.PegarTodos()

        return res.status(200).json(result); 
      } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message || error.message});
      }
    }

    async Adicionar(req, res){
      try {
        const { pessoa } = req.body

        await servico.Adicionar(pessoa)
        res.status(201).json({ message: "Adicionado com sucesso!"});

      } catch (error) {
        console.log(error);
        if(error.parent?.code === 'ER_DUP_ENTRY'){
          return res.status(400).json({message: "Não foi possível realizar o cadastro!"})
        }
        return res.status(error.statusCode || 500).json({ message: error.message || error.message});
      }
    }

    async Alterar(req, res){
      try {
        const id = req.params.id
        const { pessoa } = req.body

        await servico.Alterar(id, pessoa)        
        res.status(200).json({ message: "Alterado com sucesso!"});
        
      } catch (error) {
        if(error.parent?.code === 'ER_DUP_ENTRY'){
          return res.status(400).json({message: "Não foi possível realizar a alteração!"})
        }
        res.status(error.statusCode || 500).json({ message: error.message || error.message});
      }
    }

// Ajustado tratamento do endpoint DELETE: (JP)
// - retorno 400 para validações
// - retorno 404 para usuário não encontrado
// - retorno 500 para erros internos

async Deletar(req, res){
  try {

    const id = req.params.id

    await servico.Deletar(id)

    res.status(200).json({
      message: "Deletado com sucesso!"
    })

  } catch (error) {
    res.status(error.statusCode || 500).json({message: error.message || error.message});
  }
}

}

module.exports = ControllerExercicio
