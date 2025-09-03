'use script'

import funcionarios from './funcionarios.json' with {type:'json'}



function mostrarFuncionarios (funcionario){

    const main = document.getElementById('main')
    const container = document.createElement('div')
    const img = document.createElement('img')
    const nome = document.createElement('h3')
    const cargo = document.createElement('p')
    const pathImg = './img/'

    img.src = pathImg + funcionario.imagem
    nome.textContent = funcionario.nome
    cargo.textContent = funcionario.cargo

    container.appendChild(img)
    container.appendChild(nome)
    container.appendChild(cargo)
    main.appendChild(container)
    
}
funcionarios.forEach(mostrarFuncionarios)

console.log(funcionarios)