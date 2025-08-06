let todo = []

function inserir(){
    const tarefa = document.getElementById("tarefa").value
    const lista = document.getElementById("lista")

    todo.push(tarefa)

    todo.forEach(function (pegaTarefa){
        const novaTarefa = document.createElement('p')
        novaTarefa.innerText = pegaTarefa

        lista.append(novaTarefa)
        
    })
}