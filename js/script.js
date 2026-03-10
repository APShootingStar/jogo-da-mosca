//Mapeamento dos componentes de tela
const mosca = document.querySelector("#mosca")
const tempo = document.querySelector("#tempo")
const acertos = document.querySelector("#acertos")
const root= document.documentElement

//Variáveis de início
var qtdAcertos = 0, velocidade = 100
var minutos = 0, segundos= 0
var max = 95, min = 5

//evento de click sobre a mosca

mosca.addEventListener("click",()=>{
qtdAcertos++
acertos.innerHTML =qtdAcertos
velocidade-=10 
root.style.setProperty("--velocidade", velocidade/1000 + "s")
})

//temporizador para movimentação da mosca
setInterval(() => {
    let vertical = Math.floor(Math.random() * (max-min + 1) )
    let horizontal = Math.floor(Math.random() * (max-min + 1) )
     

     root.style.setProperty("--vertical", vertical + "%")
     root.style.setProperty("--horizontal", horizontal + "%")

console.log("Y =" + vertical) 
console.log("X =" + horizontal) 
console.log("Velocidade =" + velocidade)
}, velocidade);