function contarLetras(palavra,quantidade){
palavra = String(prompt("Escreva uma palavra: "))

quantidade = palavra.length

return quantidade

}
console.log("A palavra possui", contarLetras(), "letras")