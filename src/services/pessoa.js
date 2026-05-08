const RepositorioExercicio = require("../repositories/pessoa.js")

function throwError(message, status){
  const error = new Error(message);
  error.statusCode = Number(status)
  throw error;
}

const repositorio = new RepositorioExercicio()
class ServicoExercicio {

    async PegarUm(id){

      if(isNaN(id)){
        throwError("O Id informado deve ser um número maior ou igual a 1", 400);
      }

      if(id.length > 12){
        throwError("A Pessoa não pode ser encontrada!", 400);
      }

      if(id <= 0){
        throwError("O Id informado deve ser maior ou igual a 1!", 400);
      }

      const result = await repositorio.PegarUm(id) 

      if(result === null){
        throwError("A Pessoa não pode ser encontrada!", 404);
      }

      return result;
    }

    async PegarTodos(){
      const result = await repositorio.PegarTodos()

      if(result === null){
        throwError("Não existem pessoas cadastradas!", 404);
      }

      return result;
    }

    async Adicionar(pessoa){

      if(!pessoa){
        throwError("Informe os dados da pessoa!", 400);
      }

      const {nome, email, senha} = pessoa;

      if(typeof nome !== "string" || !nome.trim() || typeof email !== "string" || !email.trim() || typeof senha !== "string" || !senha.trim()){
        throwError("Preencha todos os campos para cadastrar a pessoa!", 400);
      }

      if((email !== email.trim()) || !email.includes("@") || (!email.endsWith(".com") && !email.endsWith(".com.br"))){
        throwError("Email em formato inválido!", 400);
      }

      if(email !== email.toLowerCase()){
        pessoa.email = email.toLowerCase();
      }
      
      if(email !== email.trim()) {
        throwError("Email em formato inválido!");
      }
      
      if(senha.length < 6 || senha.length > 100){
        throwError("A Senha precisa de ao menos 6 caracteres e no máximo 100 caracteres!", 400);
      }

      if (!/[a-zA-Z]/.test(senha) || !/\d/.test(senha) || !/[!@#$%^&*(),.?":{}|<>]/.test(senha)) {
          throwError("A senha precisa conter ao menos uma letra, número e caractere especial!", 400)  
      }

      if (/\d/.test(nome) || /[!@#$%^&*(),.?":{}|<>]/.test(nome) || nome.length > 100){
        throwError("O nome está fora do padrão válido! Seu nome não pode conter números, caracteres especiais! ou passar de 100 caracteres!", 400);
      }

      return repositorio.Adicionar(pessoa)
    }

    async Alterar(id, pessoa){

      const {nome, email, senha} = pessoa;

      if(nome === ""){
        console.log("Nome Vazio, desconsiderando...");
        delete pessoa.nome;
        console.log(pessoa);
      }

      if(email === ""){
        console.log("Email Vazio, desconsiderando...");
        delete pessoa.email;
        console.log(pessoa);
      }

      if(senha === ""){
        console.log("Senha Vazia, desconsiderando...");
        delete pessoa.senha;
        console.log(pessoa);
      }

      if(!id || isNaN(id)) {
        throwError("Favor preencher um id numérico e maior ou igual a 1!", 400);
      }

      if (Number(id) <= 1) {
        throwError("O id deve ser maior ou igual a 1", 400)
      }

      if(nome){
        if (nome.trim() === "") {
          throwError("O nome não pode ser vazio", 400)
        }

        if (/\d/.test(nome) || /[!@#$%^&*(),.?":{}|<>]/.test(nome)) {
          throwError("O nome não pode conter números ou caracteres especiais!", 400)
        }
      }

      if(email){
        if (email.trim() === "") {
          throwError("O email não pode ser vazio", 400)
        }

        if (!/[@]/.test(email)){
          throwError("O email está em um formato inválido!", 400)
        }
      }

      if(senha){
        if(senha.trim() === ""){
          throwError("A senha não pode ser vazia!", 400)
        }

        if(senha.length < 6){
          throwError("A Senha precisa de ao menos 6 caracteres!", 400);
        }

        if (!/[!@#$%^&*(),.?":{}|<>]/.test(senha)) {
          throwError("A senha precisa conter ao menos um caractere especial (!@#$...)!", 400)
        }

        if (!/[a-zA-Z]/.test(senha)) {
          throwError("A senha precisa conter ao menos uma letra!", 400)  
        }

        if(!/\d/.test(senha)){
          throwError("A senha precisa conter ao menos um número!", 400)
        }
      }
      
      const usuario = await repositorio.PegarUm(id);
      if (!usuario) {
        throwError("Usuário não encontrado!", 404)  
      }

      return repositorio.Alterar(id, pessoa)
    }

// Ajustado validações do DELETE: (JP)
// - valida ID inválido
// - impede ID menor ou igual a zero
// - verifica se o registro existe antes de retornar sucesso

async Deletar(id){

    if(!id || isNaN(id)){
        throwError("ID inválido.", 400);
    }

    if(Number(id) <= 0){
        throwError("ID deve ser maior que zero.", 400);
    }

    const resultado = await repositorio.Deletar(id)

    if(resultado === 0){
        throwError("Usuário não encontrado.", 400);
    }

    return resultado
  }
}
module.exports = ServicoExercicio
