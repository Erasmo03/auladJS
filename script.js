

    let tarefas = [];

function adicionarTarefa(){
    
    //criando uma variavel para o input
    let inputTarefa = document.getElementById("inputTarefa");
    
    //pega o valor do input e coloca em uma variavel
    let tarefa = inputTarefa.value.trim();
    
    //crinado uma condição para executar a função
    if (tarefa == ""){

      let mensagemErro = "digite uma tarefa para adiciona-la!";
      document.getElementById("mensagem").textContent = mensagemErro;
    
    
    } else {

      //aparece ao adicionar a tarefa
      let mensagemSucesso = "tarefa adicionada com sucesso";
      document.getElementById("mensagem").textContent = mensagemSucesso;
      tarefas.push(tarefa);
      renderizarTarefas();

    }
    
    //retorna vazio o input
    inputTarefa.value = "";

    
   console.log(tarefas);
}



function renderizarTarefas () {


  //declarando e criando a lista
  const listaTarefas = document.getElementById("listaTarefas");
  listaTarefas.innerHTML = ""


  
  for (let i = 0; i < tarefas.length; i++){
    
    //criando o elemento(li)
    let novaTarefa = document.createElement("li");
    
    //adicionando o valor do input à lista
    novaTarefa.textContent = tarefas[i];
    

    //criando o botao de remover e chamando sua function
    let botaoRemover = document.createElement("button")
    botaoRemover.className = "btn-remover"
    botaoRemover.textContent = "X"
    botaoRemover.onclick = () => removerTarefa(i)

    //criando o botao de editar e chamando sua function
    let botaoEditar = document.createElement("button")
    botaoEditar.className = "btn-editar"
    botaoEditar.textContent = "*"
    botaoEditar.onclick = () => editarTarefa(i)

    //declaranddo onde criar o elemento(li)
    listaTarefas.appendChild(novaTarefa);
    novaTarefa.appendChild(botaoRemover);
    novaTarefa.appendChild(botaoEditar);
  }
   
}

function removerTarefa(i) {
  tarefas.splice(i, 1)
  renderizarTarefas()

  
  let mensagemRemover = "tarefa removida! digite uma nova tarefa.";
  document.getElementById("mensagem").textContent = mensagemRemover;
    
}

function editarTarefa(i) {
  let tarefaEditada = prompt("edite sua tarefa:")
  if (tarefaEditada.trim() !== "") {
    tarefas[i] = tarefaEditada
    renderizarTarefas()
     
  }
}

function limparLista() {
  tarefas.length = 0
  renderizarTarefas()

  let mensagemLimpar = "lista excluida com sucesso!";
  document.getElementById("mensagem").textContent = mensagemLimpar;
    
}