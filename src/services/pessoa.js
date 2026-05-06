const RepositorioExercicio= require("../repositories/pessoa.js")

const repositorio = new RepositorioExercicio()
class ServicoExercicio {

    async PegarUm(id){
      if(!id || isNaN(id)) {
        throw new Error("Favor corretamente o id.")
      }
      return repositorio.PegarUm(id)
    }

    async PegarTodos(){
      return repositorio.PegarTodos()
    }

    async Adicionar(pessoa){
      if(!pessoa) {
        throw new Error("Favor preencher o pessoa.")
      } else if(!pessoa.nome) {
        throw new Error("Favor preencher o nome.")
      } else if(!pessoa.email) {
        throw new Error("Favor preencher o email.")
      } else if(!pessoa.senha) {
        throw new Error("Favor preencher o senha.")
      }

      return repositorio.Adicionar(pessoa)
    }

    async Alterar(id, pessoa){
      if(!id || isNaN(id)) {
        throw new Error("Favor corretamente o id.")
      }

      return repositorio.Alterar(id, pessoa)
    }

// Ajustado validações do DELETE: (JP)
// - valida ID inválido
// - impede ID menor ou igual a zero
// - verifica se o registro existe antes de retornar sucesso

async Deletar(id){

    if(!id || isNaN(id)){
        throw new Error("ID inválido.")
    }

    if(Number(id) <= 0){
        throw new Error("ID deve ser maior que zero.")
    }

    const resultado = await repositorio.Deletar(id)

    if(resultado === 0){
        throw new Error("Usuário não encontrado.")
    }

    return resultado
  }
}
module.exports = ServicoExercicio