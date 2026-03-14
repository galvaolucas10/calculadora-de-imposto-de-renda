const valorRenda = document.getElementById("valorRenda")
const resultado = document.getElementById("resultado")

const button = document.getElementById("button")

function calcularImposto(){
    const salario = Number(valorRenda.value)

    let percentual
    let calcularImposto

     if(salario <= 2000){
        percentual = 0
        imposto = 0
    }else if(salario <= 3500){
        percentual = 7.5
        imposto = salario * 0.075
    }else if(salario <= 5000){
        percentual = 15
        imposto = salario * 0.15
    }else{
        percentual = 22.5
        imposto = salario * 0.225
    }
       
    resultado.innerHTML =
    "Salario: R$" + salario +
    "<br>percentual: " + percentual + "%" +
    "<br>Imposto: R$" + imposto.toFixed(2)
        
}

button.addEventListener("click", calcularImposto)