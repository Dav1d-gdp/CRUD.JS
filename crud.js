let itens = [];
let opcao = "";

while (opcao != "5") {
    opcao = prompt(
        "Menu:\n" +
        "1 - Adicionar item\n" +
        "2 - Mostrar item(s)\n" +
        "3 - Atualizar item\n" +
        "4 - Remover item\n" +
        "5 - Sair\n"
    );

    // i. Adicionar item
    if (opcao == "1") {
        let novoItem = prompt("Digite o item:");
        let tipoAdd = prompt("1 - Final\n2 - Inicio\n");

        if (tipoAdd == "1") {
            itens.push(novoItem);
        } else if (tipoAdd == "2") {
            itens.unshift(novoItem);
        }
    }

    // ii. Mostrar item(s)
    else if (opcao == "2") {
        let tipoMostrar = prompt("1 - Todos os itens\n2 - Um item especifico\n");

        if (tipoMostrar == "1") {
            alert(itens.join(", "));
        } else if (tipoMostrar == "2") {
            let indice = prompt("Digite o indice (0 ate " + (itens.length - 1) + "):");
            alert(itens[indice]);
        }
    }

    // iii. Atualizacao item
    else if (opcao == "3") {
        let indice = prompt("Digite o indice do item para alterar:");
        let novoValor = prompt("Digite o novo valor:");
        itens[indice] = novoValor;
    }

    // iv. Remover item
    else if (opcao == "4") {
        let tipoRemover = prompt("1 - Primeiro\n2 - Ultimo\n3 - Especifico\n");

        if (tipoRemover == "1") {
            itens.shift();
        } else if (tipoRemover == "2") {
            itens.pop();
        } else if (tipoRemover == "3") {
            let indice = prompt("Digite o indice do item:");
            itens.splice(indice, 1);
        }
    }
}