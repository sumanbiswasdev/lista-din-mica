function adicionarItem(){
    const itemInput = document.getElementById('itemInput')
    const itemInputValue = itemInput.value.trim()
    
    if(itemInputValue !== ''){
        const listaItens = document.getElementById('listaItens')
        const li = document.createElement('li')
        li.innerText = `${itemInputValue}`
        li.style.color = "yellow"
        listaItens.appendChild(li)

        itemInput.value = ""
    }
    else{
        alert ("Colocar seu trabalho")
    }
}

function limparLista(){

    const listaItens = document.getElementById('listaItens')
    listaItens.innerHTML = ""
    
}