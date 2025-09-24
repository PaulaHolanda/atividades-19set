//1
function contagemRegressiva(n) {
  for (let i = n; i >= 0; i--) {
    console.log(i);
  }
}
contagemRegressiva(10)

//2

function celsiusParaFahrenheit(celsius) {
   return celsius * 1.8 + 32;
}
console.log(celsiusParaFahrenheit(25))

//3


// function mostrarCores (cores) {
//     cores.forEach(function(cor)  {
//         console.log(`Cor disponível: ${cor});
//         }
// }
        
// let listaDeCores = ["vermelho", "amarelo", "azul"];
// mostrarCores(listaDeCores)]



function mostrarCores(cores) {
  cores.forEach(cor => {
    console.log("Cor disponível: " + cor);
  });
}

let coresFavoritas = ["azul", "roxo", "amarelo"];
mostrarCores(coresFavoritas);

function filmes (listaDefilmes) {
    listaDefilmes.forEach(filme => {
        console.log("Filmes disponíveis: " + filme);
        
    });
}
let exibirfilmes = ["a", "b", "c"];
filmes(exibirfilmes);


//5

function aprovadoOuNao(nota1, nota2, frequencia) {
    if ((nota1+nota2)/2 >=6 && frequencia >=75) {
        console.log("Aprovado")
    } else {
        console.log("Reprovado")
    }
    
}

aprovadoOuNao(10, 5, 75)

//6

function potencia (base, expoente) {
    let resultado = 1
    for (let i = 0; i < expoente; i++) {
        resultado *= base;
        
    }
return resultado;
}
console.log(potencia(3,3));

//7

let calculadora =  {
    somar: function (a, b) {
    return a + b;
    },

    subtrair: function (a, b) {
    return a - b;
    },
    multiplicar:  function (a, b) {
    return a * b;
    },
    dividir: function (a, b) {
        if (b!==0) {
            return a/b;
        } else { 
            return "Erro: divisão por zero";
        }

    },
    operacao: function (operador, a, b) {
        if(operador === "somar") {
            return this.somar (a, b);
        }
        else if (operador === "subtrair") {
            return this.subtrair (a, b);
        }
        else if(operador === "multiplicar") {
            return this.multiplicar (a, b);
        } else {
            return this.dividir(a,b)
        } 
        
    

}
}
console.log(calculadora.operacao("somar", 5, 3));       
console.log(calculadora.operacao("subtrair", 10, 4));   
console.log(calculadora.operacao("multiplicar", 2, 3));  
console.log(calculadora.operacao("dividir", 8, 2));      
console.log(calculadora.operacao("dividir", 5, 0));     
console.log(calculadora.operacao("modulo", 5, 2)); 